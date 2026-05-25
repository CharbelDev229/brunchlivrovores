// Service des types de tickets — CRUD avec calcul des stocks vendus en temps réel
import {
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { SupabaseService } from '../supabase/supabase.service';
import { CreateTicketTypeDto, UpdateTicketTypeDto } from '../tickets/dto/ticket.dto';

// ─── Type de retour enrichi ──────────────────────────────────────────────────

export interface TicketTypePublic {
  id: string;
  name: string;
  price: number;
  description: string | null;
  theme: string | null;
  max_qty: number;
  sold_qty: number;
  available_qty: number;
  is_sold_out: boolean;
  is_active: boolean;
}

export interface TicketTypeAdmin extends TicketTypePublic {
  created_at: string;
}

@Injectable()
export class TicketTypesService {
  constructor(private readonly supabase: SupabaseService) {}

  // ── Section 1 : Utilitaires privés ──────────────────────────────────────────

  /**
   * Calcule sold_qty par type de ticket (somme des quantités des commandes payées).
   * Retourne un map { ticket_type_id → sold_qty }.
   */
  private async computeSoldQty(): Promise<Record<string, number>> {
    const db = this.supabase.getClient();
    const { data, error } = await db
      .from('orders')
      .select('ticket_type_id, quantity')
      .eq('status', 'paid');

    if (error) {
      throw new InternalServerErrorException(`[TicketTypesService.computeSoldQty] ${error.message}`);
    }

    return (data ?? []).reduce<Record<string, number>>((acc, row) => {
      acc[row.ticket_type_id] = (acc[row.ticket_type_id] ?? 0) + (row.quantity ?? 0);
      return acc;
    }, {});
  }

  /**
   * Fusionne une ligne DB avec les stats de vente calculées.
   */
  private enrichRow(row: any, soldMap: Record<string, number>): TicketTypePublic {
    const soldQty      = soldMap[row.id] ?? 0;
    const availableQty = Math.max(0, (row.max_qty ?? 0) - soldQty);
    return {
      id:            row.id,
      name:          row.name,
      price:         row.price,
      description:   row.description ?? null,
      theme:         row.theme ?? null,
      max_qty:       row.max_qty ?? 0,
      sold_qty:      soldQty,
      available_qty: availableQty,
      // Un ticket est sold_out si plus de stock OU si l'admin l'a forcé manuellement
      is_sold_out:   availableQty === 0 || row.is_sold_out === true,
      is_active:     row.is_active,
      ...(row.created_at ? { created_at: row.created_at } : {}),
    };
  }

  // ── Section 2 : Endpoints publics ───────────────────────────────────────────

  /**
   * GET /ticket-types
   * [PUBLIC] Retourne les types actifs avec stock disponible en temps réel.
   */
  async findAllActive(): Promise<TicketTypePublic[]> {
    const db = this.supabase.getClient();

    const [{ data, error }, soldMap] = await Promise.all([
      db
        .from('ticket_types')
        .select('id, name, price, description, theme, max_qty, is_active, is_sold_out')
        .eq('is_active', true)
        .order('price', { ascending: true }),
      this.computeSoldQty(),
    ]);

    if (error) {
      throw new InternalServerErrorException(`[TicketTypesService.findAllActive] ${error.message}`);
    }

    return (data ?? []).map((row) => this.enrichRow(row, soldMap));
  }

  // ── Section 3 : Endpoints admin ─────────────────────────────────────────────

  /**
   * GET /admin/ticket-types
   * [🔒 ADMIN] Retourne TOUS les types (actifs et inactifs) avec statistiques complètes.
   */
  async findAllForAdmin(): Promise<TicketTypeAdmin[]> {
    const db = this.supabase.getClient();

    const [{ data, error }, soldMap] = await Promise.all([
      db
        .from('ticket_types')
        .select('id, name, price, description, theme, max_qty, is_active, is_sold_out, created_at')
        .order('created_at', { ascending: false }),
      this.computeSoldQty(),
    ]);

    if (error) {
      throw new InternalServerErrorException(`[TicketTypesService.findAllForAdmin] ${error.message}`);
    }

    return (data ?? []).map((row) => this.enrichRow(row, soldMap) as TicketTypeAdmin);
  }

  /**
   * POST /admin/ticket-types
   * [🔒 ADMIN] Crée un nouveau type de ticket.
   */
  async create(dto: CreateTicketTypeDto): Promise<TicketTypeAdmin> {
    const db = this.supabase.getClient();

    // Générer un slug si l'ID n'est pas fourni
    const id = dto.id || dto.name
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)+/g, '');

    const { data, error } = await db
      .from('ticket_types')
      .insert({
        id,
        name:        dto.name,
        price:       dto.price,
        description: dto.description ?? null,
        theme:       dto.theme ?? null,
        max_qty:     dto.max_qty,
        is_active:   dto.is_active ?? true,
        is_sold_out: dto.is_sold_out ?? false,
      })
      .select()
      .single();

    if (error || !data) {
      throw new InternalServerErrorException(`[TicketTypesService.create] ${error?.message}`);
    }

    return this.enrichRow(data, {}) as TicketTypeAdmin;
  }

  /**
   * PATCH /admin/ticket-types/:id
   * [🔒 ADMIN] Modifie un type de ticket (quota, activation, nom, prix…).
   */
  async update(id: string, dto: UpdateTicketTypeDto): Promise<TicketTypeAdmin> {
    const db = this.supabase.getClient();

    // Vérifier que le type existe
    const { data: existing, error: findError } = await db
      .from('ticket_types')
      .select('id')
      .eq('id', id)
      .single();

    if (findError || !existing) {
      throw new NotFoundException(`Type de ticket "${id}" introuvable`);
    }

    // Construire l'objet de mise à jour (uniquement les champs fournis)
    const updates: Record<string, unknown> = { updated_at: new Date().toISOString() };
    if (dto.name        !== undefined) updates.name        = dto.name;
    if (dto.price       !== undefined) updates.price       = dto.price;
    if (dto.description !== undefined) updates.description = dto.description;
    if (dto.theme       !== undefined) updates.theme       = dto.theme;
    if (dto.is_active   !== undefined) updates.is_active   = dto.is_active;
    if (dto.is_sold_out !== undefined) updates.is_sold_out = dto.is_sold_out;
    if (dto.max_qty     !== undefined) updates.max_qty     = dto.max_qty;

    const { data, error } = await db
      .from('ticket_types')
      .update(updates)
      .eq('id', id)
      .select()
      .single();

    if (error || !data) {
      throw new InternalServerErrorException(`[TicketTypesService.update] ${error?.message}`);
    }

    const soldMap = await this.computeSoldQty();
    return this.enrichRow(data, soldMap) as TicketTypeAdmin;
  }

  /**
   * DELETE /admin/ticket-types/:id
   * [🔒 ADMIN] Supprime un type de ticket (uniquement si aucune commande payée ne le référence).
   */
  async remove(id: string): Promise<{ success: true }> {
    const db = this.supabase.getClient();

    // Sécurité : bloquer la suppression si des commandes payées existent
    const { count } = await db
      .from('orders')
      .select('id', { count: 'exact', head: true })
      .eq('ticket_type_id', id)
      .eq('status', 'paid');

    if (count && count > 0) {
      throw new InternalServerErrorException(
        `Impossible de supprimer : ${count} commande(s) payée(s) référencent ce type.`,
      );
    }

    const { error } = await db.from('ticket_types').delete().eq('id', id);
    if (error) {
      throw new InternalServerErrorException(`[TicketTypesService.remove] ${error.message}`);
    }
    return { success: true };
  }
}
