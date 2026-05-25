// Service des partenaires — Gestion des demandes de partenariat via Supabase
import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { SupabaseService } from '../supabase/supabase.service';
import { CreatePartnerDto } from './dto/create-partner.dto';
import { MailService } from '../mail/mail.service';

@Injectable()
export class PartnersService {
  constructor(
    private readonly supabase: SupabaseService,
    private readonly mailService: MailService
  ) {}

  /**
   * POST /partners
   * [PUBLIC] Enregistre une nouvelle demande de partenariat.
   */
  async create(dto: CreatePartnerDto) {
    const db = this.supabase.getClient();

    const { data, error } = await db
      .from('partners')
      .insert({
        company_name: dto.structureName, // Mapping frontend -> backend column
        contact_name: dto.contactName,
        email: dto.email,
        phone: dto.phone,
        pack_name: dto.packName,
        message: dto.message,
      })
      .select()
      .single();

    if (error || !data) {
      throw new InternalServerErrorException(
        `[PartnersService.create] Erreur lors de l'enregistrement : ${error?.message}`,
      );
    }

    // Préparation des données pour l'email
    const mailData = {
      structureName: dto.structureName,
      contactName: dto.contactName,
      email: dto.email,
      phone: dto.phone,
      packName: dto.packName,
      message: dto.message,
    };

    // Envoi en parallèle
    try {
      await Promise.all([
        this.mailService.sendPartnerConfirmation(mailData),
        this.mailService.sendOwnerNotification(mailData),
      ]);
    } catch (mailError) {
      // On loggue l'erreur mais on ne bloque pas la requête car les données sont sauvegardées en DB
      console.error('[PartnersService.create] Erreur d\'envoi d\'email:', mailError);
    }

    return { success: true, message: 'Demande enregistrée, emails envoyés.', data };
  }

  /**
   * GET /partners
   * [🔒 ADMIN] Liste toutes les demandes de partenariat.
   */
  async findAll() {
    const db = this.supabase.getClient();

    const { data, error } = await db
      .from('partners')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      throw new InternalServerErrorException(
        `[PartnersService.findAll] Erreur lors de la récupération : ${error.message}`,
      );
    }

    return data ?? [];
  }
}
