// Service d'authentification — JWT + Supabase admins table + bcrypt
import { ConflictException, Injectable, InternalServerErrorException, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { SupabaseService } from '../supabase/supabase.service';

// ─── Types publics ────────────────────────────────────────────────────────────

export type AgentRole = 'agent' | 'admin';

export interface JwtPayload {
  sub: string;     // ID de l'admin (UUID)
  name: string;    // Nom affiché
  role: AgentRole;
}

export interface AdminPublic {
  id: string;
  username: string;
  name: string;
  role: AgentRole;
  is_active: boolean;
  created_at: string;
}

const BCRYPT_ROUNDS = 10;

@Injectable()
export class AuthService {
  constructor(
    private readonly jwtService: JwtService,
    private readonly supabase: SupabaseService,
  ) {}

  // ── Login ─────────────────────────────────────────────────────────────────

  /**
   * Authentifie un admin via la table Supabase et retourne un JWT.
   */
  async login(
    username: string,
    password: string,
  ): Promise<{ accessToken: string; agent: { id: string; name: string; role: AgentRole } }> {
    const db = this.supabase.getClient();

    const { data: admin, error } = await db
      .from('admins')
      .select('id, username, password_hash, name, role, is_active')
      .eq('username', username)
      .maybeSingle();

    if (error) {
      throw new InternalServerErrorException(`[AuthService.login] ${error.message}`);
    }

    if (!admin || !admin.is_active) {
      throw new UnauthorizedException('Identifiants invalides');
    }

    const passwordOk = await bcrypt.compare(password, admin.password_hash);
    if (!passwordOk) {
      throw new UnauthorizedException('Identifiants invalides');
    }

    const payload: JwtPayload = { sub: admin.id, name: admin.name, role: admin.role };

    return {
      accessToken: this.jwtService.sign(payload),
      agent: { id: admin.id, name: admin.name, role: admin.role },
    };
  }

  // ── Register ──────────────────────────────────────────────────────────────

  /**
   * Crée un nouveau compte admin (appelé par un admin existant).
   */
  async register(dto: {
    username: string;
    password: string;
    name: string;
    role: AgentRole;
  }): Promise<AdminPublic> {
    const db = this.supabase.getClient();

    // Vérifier que le username n'existe pas déjà
    const { data: existing } = await db
      .from('admins')
      .select('id')
      .eq('username', dto.username)
      .maybeSingle();

    if (existing) {
      throw new ConflictException(`L'identifiant "${dto.username}" est déjà utilisé`);
    }

    const password_hash = await bcrypt.hash(dto.password, BCRYPT_ROUNDS);

    const { data, error } = await db
      .from('admins')
      .insert({
        username:      dto.username,
        password_hash,
        name:          dto.name,
        role:          dto.role,
        is_active:     true,
      })
      .select('id, username, name, role, is_active, created_at')
      .single();

    if (error || !data) {
      throw new InternalServerErrorException(`[AuthService.register] ${error?.message}`);
    }

    return data as AdminPublic;
  }

  // ── Gestion des comptes ───────────────────────────────────────────────────

  /**
   * Liste tous les comptes admin (sans les mots de passe).
   */
  async listAdmins(): Promise<AdminPublic[]> {
    const db = this.supabase.getClient();
    const { data, error } = await db
      .from('admins')
      .select('id, username, name, role, is_active, created_at')
      .order('created_at', { ascending: false });

    if (error) {
      throw new InternalServerErrorException(`[AuthService.listAdmins] ${error.message}`);
    }
    return (data ?? []) as AdminPublic[];
  }

  /**
   * Active ou désactive un compte admin.
   */
  async toggleAdminStatus(id: string, is_active: boolean): Promise<AdminPublic> {
    const db = this.supabase.getClient();
    const { data, error } = await db
      .from('admins')
      .update({ is_active, updated_at: new Date().toISOString() })
      .eq('id', id)
      .select('id, username, name, role, is_active, created_at')
      .single();

    if (error || !data) {
      throw new InternalServerErrorException(`[AuthService.toggleAdminStatus] ${error?.message}`);
    }
    return data as AdminPublic;
  }

  // ── Token ─────────────────────────────────────────────────────────────────

  /**
   * Vérifie et décode un token JWT.
   */
  verifyToken(token: string): JwtPayload {
    try {
      return this.jwtService.verify<JwtPayload>(token);
    } catch {
      throw new UnauthorizedException('Token invalide ou expiré');
    }
  }
}
