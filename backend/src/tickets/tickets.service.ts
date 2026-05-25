// Service de billetterie — Logique métier : Kkiapay (SDK), Supabase, QR Codes HMAC
import crypto from 'crypto';
import {
  BadRequestException,
  ConflictException,
  HttpException,
  HttpStatus,
  Inject,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { SupabaseService } from '../supabase/supabase.service';
import { CreateTicketDto, ScanTicketDto } from './dto/ticket.dto';
import { KKIAPAY_CLIENT } from '../kkiapay/kkiapay.module';
import { MailService } from '../mail/mail.service';

// ─── Types internes ────────────────────────────────────────────────────────────

interface TicketRow {
  id: string;
  order_id: string;
  ticket_number: string;
  ticket_type_id: string;
  ticket_index: number;
  qr_value: string;
  status: string;
  scanned_at: string | null;
  scanned_by: string | null;
  created_at: string;
}

const TICKET_NUMBER_PREFIX = 'TKT-';

@Injectable()
export class TicketsService {
  constructor(
    private readonly supabase: SupabaseService,
    @Inject(KKIAPAY_CLIENT) private readonly kkiapay: any,
    private readonly mailService: MailService,
  ) {}

  // ── Section 1 : Utilitaires privés ──────────────────────────────────────────

  private generateQrValue(ticketId: string): string {
    const secretKey = process.env.QR_SECRET_KEY;
    if (!secretKey) {
      throw new InternalServerErrorException('QR_SECRET_KEY non configurée');
    }
    const nonce = crypto.randomUUID();
    const payload = `${ticketId}:${nonce}`;
    const hmac = crypto.createHmac('sha256', secretKey).update(payload).digest('hex');
    return `${nonce}.${hmac}`;
  }

  private generateRandomSuffix(length: number = 6): string {
    return Math.random().toString(36).substring(2, 2 + length).toUpperCase();
  }

  private async generateUniqueTicketNumber(): Promise<string> {
    const suffix = this.generateRandomSuffix(6);
    return `${TICKET_NUMBER_PREFIX}${suffix}`;
  }

  // ── Section 2 : VÉRIFICATION KKIAPAY (SDK OFFICIEL) ─────────────────────────

  /**
   * Vérifie une transaction via le SDK Node.js officiel.
   */
  private async verifyKkiapaySDK(transactionId: string, expectedAmount: number): Promise<void> {
    let kkiapayData: any;
    try {
      kkiapayData = await this.kkiapay.verify(transactionId);
      console.log(`[KkiapaySDK] TX=${transactionId} | status=${kkiapayData.status} | amount=${kkiapayData.amount} (${typeof kkiapayData.amount}) | expected=${expectedAmount}`);
    } catch (err) {
      console.error(`[KkiapaySDK] Erreur vérification TX=${transactionId}:`, err);
      throw new HttpException(
        `Vérification Kkiapay échouée : ${err.message || 'Erreur inconnue'}`,
        HttpStatus.PAYMENT_REQUIRED,
      );
    }

    if (kkiapayData.status !== 'SUCCESS') {
      throw new HttpException(
        `Paiement non confirmé — statut: ${kkiapayData.status}`,
        HttpStatus.PAYMENT_REQUIRED,
      );
    }

    if (Math.abs(Number(kkiapayData.amount) - expectedAmount) > 1) {
      throw new HttpException(
        `Montant invalide — attendu ${expectedAmount} FCFA, reçu ${kkiapayData.amount} FCFA`,
        HttpStatus.BAD_REQUEST,
      );
    }
  }

  // ── Section 3 : Opérations Supabase ─────────────────────────────────────────

  private async upsertParticipant(participant: CreateTicketDto['participant']): Promise<string> {
    const db = this.supabase.getClient();
    const { data, error } = await db
      .from('participants')
      .upsert(
        {
          first_name: participant.firstName,
          last_name: participant.lastName,
          email: participant.email.toLowerCase(),
          phone: participant.phone ?? null,
          updated_at: new Date().toISOString(),
        },
        { onConflict: 'email' },
      )
      .select('id')
      .single();

    if (error || !data) {
      throw new InternalServerErrorException(`[UpsertParticipant] ${error?.message}`);
    }
    return data.id as string;
  }

  // ── Section 4 : Flux Création Commande (Idempotent) ─────────────────────────

  async createOrder(dto: CreateTicketDto) {
    const db = this.supabase.getClient();

    // 1. Charger le type de ticket
    const { data: ticketType, error: ttError } = await db
      .from('ticket_types')
      .select('*')
      .eq('id', dto.ticketTypeId)
      .eq('is_active', true)
      .single();

    if (ttError || !ticketType) {
      throw new NotFoundException(`Type de ticket "${dto.ticketTypeId}" introuvable`);
    }

    const expectedAmount = ticketType.price * dto.quantity;

    // 2. IDEMPOTENCE — Vérifier si déjà traité (le Webhook a pu arriver avant)
    const { data: existingOrder } = await db
      .from('orders')
      .select('id, status, tickets(*)')
      .eq('payment_ref', dto.transactionId)
      .maybeSingle();

    // Si payé ET billets présents -> On renvoie direct
    if (existingOrder && existingOrder.status === 'paid' && existingOrder.tickets?.length > 0) {
      return this.formatOrderResponse(existingOrder, ticketType.name);
    }

    // Si payé MAIS pas de billets -> On les génère maintenant
    if (existingOrder && existingOrder.status === 'paid' && (!existingOrder.tickets || existingOrder.tickets.length === 0)) {
      return this.generateAndInsertTickets(existingOrder.id, dto.ticketTypeId, dto.quantity, ticketType.name);
    }

    // 3. VÉRIFICATION KKIAPAY (SDK)
    await this.verifyKkiapaySDK(dto.transactionId, expectedAmount);

    // 4. UPSERT PARTICIPANT
    const participantId = await this.upsertParticipant(dto.participant);

    // 5. CRÉATION OU MISE À JOUR COMMANDE
    let { data: order, error: oError } = await db
      .from('orders')
      .upsert({
        id: existingOrder?.id || crypto.randomUUID(),
        participant_id: participantId,
        ticket_type_id: dto.ticketTypeId,
        payment_ref: dto.transactionId,
        total_amount: expectedAmount,
        quantity: dto.quantity,
        status: 'paid',
        updated_at: new Date().toISOString(),
      })
      .select('id, tickets(*)')
      .single();

    // Gestion de la concurrence (si un autre processus a inséré entre temps)
    if (oError?.code === '23505') {
      const { data: retryOrder } = await db
        .from('orders')
        .select('id, tickets(*)')
        .eq('payment_ref', dto.transactionId)
        .single();
      order = retryOrder;
      oError = null;
    }

    if (oError || !order) {
      throw new InternalServerErrorException(`[CreateOrder] ${oError?.message}`);
    }

    // 6. GÉNÉRATION DES BILLETS (si pas déjà créés)
    let generatedTickets;
    if (!existingOrder || existingOrder.tickets?.length === 0) {
      generatedTickets = await this.generateAndInsertTickets(order.id, dto.ticketTypeId, dto.quantity, ticketType.name);
    } else {
      generatedTickets = this.formatOrderResponse({ ...order, tickets: existingOrder.tickets }, ticketType.name);
    }

    // 7. ENVOI DU MAIL AVEC LE PDF
    // Ne l'envoyer que s'il n'avait pas déjà été envoyé dans une session précédente
    if (!existingOrder || existingOrder.status !== 'paid') {
      const ticketsToSend = generatedTickets?.tickets;
      if (!ticketsToSend || ticketsToSend.length === 0) {
        console.error('[TicketsService] Abandon envoi mail : aucun billet généré dans generatedTickets', generatedTickets);
      } else {
        try {
          console.log(`[TicketsService] Envoi mail (en tâche asynchrone) à ${dto.participant.email} avec ${ticketsToSend.length} billet(s)...`);
          // Ne pas bloquer la réponse HTTP : lancer l'envoi en tâche de fond
          this.mailService.sendTicketEmail({
            orderId: dto.transactionId,
            email: dto.participant.email,
            firstName: dto.participant.firstName,
            lastName: dto.participant.lastName,
            tickets: ticketsToSend,
          })
          .then(() => console.log(`[TicketsService] ✅ Mail envoyé à ${dto.participant.email}`))
          .catch((err) => console.error('[TicketsService] Erreur envoi mail billet (async):', err));
        } catch (err) {
          console.error('[TicketsService] Erreur lancement envoi mail billet:', err);
        }
      }
    }

    return generatedTickets;
  }

  // ── Section 5 : WEBHOOK METHODS ─────────────────────────────────────────────

  /**
   * Appelé par le Webhook Controller en cas de succès.
   * C'est le garant ultime si le callback frontend échoue.
   */
  async confirmOrderViaWebhook(transactionId: string, amount: number) {
    const db = this.supabase.getClient();

    // Trouver la commande (si elle existe déjà via le callback frontend)
    const { data: order } = await db
      .from('orders')
      .select('id, status, quantity, ticket_type_id, tickets(id)')
      .eq('payment_ref', transactionId)
      .maybeSingle();

    if (!order) {
      console.log(`[Webhook] Commande non trouvée pour TX ${transactionId}. Le callback s'en chargera.`);
      return;
    }

    if (order.status === 'paid') {
      console.log(`[Webhook] Commande ${order.id} déjà marquée payée.`);
      return;
    }

    // Mise à jour en PAID et génération des billets si besoin
    await db.from('orders').update({ status: 'paid' }).eq('id', order.id);

    if (!order.tickets || order.tickets.length === 0) {
      // Récupérer le nom du type pour le formatage
      const { data: tt } = await db.from('ticket_types').select('name').eq('id', order.ticket_type_id).single();
      await this.generateAndInsertTickets(order.id, order.ticket_type_id, order.quantity, tt?.name || 'N/A');
    }
  }

  async failOrderViaWebhook(transactionId: string) {
    const db = this.supabase.getClient();
    await db.from('orders').update({ status: 'failed' }).eq('payment_ref', transactionId);
  }

  // ── Section 6 : Génération BDD ──────────────────────────────────────────────

  private async generateAndInsertTickets(orderId: string, ttId: string, qty: number, ttName: string) {
    const db = this.supabase.getClient();

    // 1. VÉRIFIER SI LES BILLETS EXISTENT DÉJÀ (Sécurité supplémentaire)
    const { data: existing } = await db
      .from('tickets')
      .select('*')
      .eq('order_id', orderId);

    if (existing && existing.length > 0) {
      return {
        orderId,
        tickets: existing.map(t => ({
          ticketNumber: t.ticket_number,
          ticketIndex: t.ticket_index,
          ticketType: ttName,
          status: t.status,
          qrValue: t.qr_value,
        })),
      };
    }

    // 2. TENTER L'INSERTION
    const ticketsData = Array.from({ length: qty }).map((_, i) => {
      const ticketId = crypto.randomUUID();
      return {
        id: ticketId,
        order_id: orderId,
        ticket_type_id: ttId,
        ticket_number: `${TICKET_NUMBER_PREFIX}${this.generateRandomSuffix(7)}`, // 7 car. pour quasi-zéro collision
        ticket_index: i + 1,
        qr_value: this.generateQrValue(ticketId),
        status: 'valid',
      };
    });

    const { data: tickets, error: tError } = await db
      .from('tickets')
      .insert(ticketsData)
      .select();

    if (tError) {
      // Si conflit de numéro (23505), on récupère ce qui a été inséré par l'autre processus
      if (tError.code === '23505' || tError.message.includes('duplicate key')) {
        const { data: reloaded } = await db
          .from('tickets')
          .select('*')
          .eq('order_id', orderId);
        
        if (reloaded && reloaded.length > 0) {
          return {
            orderId,
            tickets: reloaded.map(t => ({
              ticketNumber: t.ticket_number,
              ticketIndex: t.ticket_index,
              ticketType: ttName,
              status: t.status,
              qrValue: t.qr_value,
            })),
          };
        }
      }
      throw new InternalServerErrorException(`[GenerateTickets] ${tError.message}`);
    }

    return {
      orderId,
      tickets: tickets.map(t => ({
        ticketNumber: t.ticket_number,
        ticketIndex: t.ticket_index,
        ticketType: ttName,
        status: t.status,
        qrValue: t.qr_value,
      })),
    };
  }

  // ── Section 7 : Récupération & Scan ──────────────────────────────────────────

  /**
   * POST /tickets/mark-downloaded
   * Marque un billet comme téléchargé et incrémente le compteur.
   * Idempotent : peut être appelé plusieurs fois sans effet de bord négatif.
   */
  async markTicketDownloaded(ticketNumber: string) {
    const db = this.supabase.getClient();

    // Récupérer le billet pour connaître le compteur actuel
    const { data: ticket, error: fetchErr } = await db
      .from('tickets')
      .select('id, ticket_number, downloaded_cnt, downloaded_at')
      .eq('ticket_number', ticketNumber)
      .maybeSingle();

    if (fetchErr || !ticket) {
      throw new NotFoundException(`Billet introuvable : ${ticketNumber}`);
    }

    const now = new Date().toISOString();
    const { error: updateErr } = await db
      .from('tickets')
      .update({
        downloaded_at:  ticket.downloaded_at ?? now, // Ne remplace que si c'est le premier téléchargement
        downloaded_cnt: (ticket.downloaded_cnt ?? 0) + 1,
      })
      .eq('id', ticket.id);

    if (updateErr) {
      throw new BadRequestException(`Erreur de mise à jour : ${updateErr.message}`);
    }

    return {
      ticketNumber,
      downloadedAt:  ticket.downloaded_at ?? now,
      downloadedCnt: (ticket.downloaded_cnt ?? 0) + 1,
      isFirstDownload: !ticket.downloaded_at,
    };
  }

  async recoverTickets(search: string) {
    const db              = this.supabase.getClient();
    const normalizedEmail = search.trim().toLowerCase();
    const rawRef          = search.trim(); // payment_ref est sensible à la casse

    const select = `
      id, status, total_amount, quantity, created_at, payment_ref,
      participants!inner(first_name, last_name, email),
      ticket_types!inner(name, theme),
      tickets(ticket_number, ticket_index, qr_value, status, scanned_at, downloaded_at, downloaded_cnt)
    `;

    // Recherche 1 : par payment_ref (transactionId Kkiapay — sensible à la casse)
    const { data: byRef } = await db
      .from('orders')
      .select(select)
      .eq('payment_ref', rawRef)
      .eq('status', 'paid');

    if (byRef && byRef.length > 0) return byRef;

    // Recherche 2 : par email du participant (via la jointure)
    const { data: byEmail, error } = await db
      .from('orders')
      .select(select)
      .eq('participants.email', normalizedEmail)
      .eq('status', 'paid');

    if (error || !byEmail || byEmail.length === 0) {
      throw new NotFoundException('Aucun billet trouvé pour cet email ou cette référence.');
    }

    return byEmail;
  }

  async scanTicket(dto: ScanTicketDto, agentId: string) {
    const db = this.supabase.getClient();
    const { data: ticket, error } = await db
      .from('tickets')
      .select(`
        id, ticket_number, status, scanned_at,
        orders!inner(participant_id),
        ticket_types!inner(name)
      `)
      .eq('qr_value', dto.qr_value)
      .maybeSingle();

    if (error || !ticket) return { status: 'error', code: 'INVALID_QR' };
    if (ticket.status === 'cancelled') return { status: 'error', code: 'CANCELLED' };
    if (ticket.status === 'used') return { status: 'error', code: 'ALREADY_USED', scannedAt: ticket.scanned_at };

    const { data: p } = await db.from('participants').select('first_name, last_name').eq('id', (ticket.orders as any).participant_id).single();

    // Générer un UUID valide pour l'agent si celui fourni est invalide (ex: TEST-AGENT)
    const validAgentId = agentId.length === 36 ? agentId : crypto.randomUUID();

    await db.from('tickets').update({
      status: 'used',
      scanned_at: new Date().toISOString(),
      scanned_by: validAgentId,
    }).eq('id', ticket.id);

    return {
      status: 'ok',
      ticket: {
        ticketNumber: ticket.ticket_number,
        holderName: p ? `${p.first_name} ${p.last_name}` : 'Inconnu',
        ticketType: (ticket.ticket_types as any)?.name || 'N/A',
      },
    };
  }

  /**
   * Formate la réponse d'une commande avec ses billets.
   */
  private formatOrderResponse(order: any, typeName: string) {
    return {
      orderId: order.id,
      tickets: (order.tickets || []).map((t: any) => ({
        ticketNumber: t.ticket_number,
        qrValue: t.qr_value,
        status: t.status,
        typeName,
      })),
    };
  }

  // ── Section 8 : Paramètres Publics ──────────────────────────────────────────

  /**
   * Récupère les paramètres publics (sans clés secrètes).
   */
  async getPublicSettings() {
    const db = this.supabase.getClient();
    const { data, error } = await db
      .from('settings')
      .select('app_name, event_title, contact_email, contact_phone, maintenance_mode, kkiapay_public_key, kkiapay_is_sandbox')
      .eq('id', 1)
      .single();

    if (error) throw new InternalServerErrorException(`[TicketsService.getPublicSettings] ${error.message}`);
    return data;
  }

  /**
   * Récupère tous les blocs de contenu du site.
   */
  async getPublicContent() {
    const db = this.supabase.getClient();
    const { data, error } = await db.from('site_contents').select('*');
    if (error) throw new InternalServerErrorException(`[TicketsService.getPublicContent] ${error.message}`);

    // Transformer en map { key: content }
    return (data || []).reduce((acc, item) => {
      acc[item.key] = item.content;
      return acc;
    }, {});
  }
}
