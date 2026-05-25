// Service admin — Statistiques du dashboard en temps réel depuis Supabase
import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { SupabaseService } from '../supabase/supabase.service';

@Injectable()
export class AdminService {
  constructor(private readonly supabase: SupabaseService) {}

  /**
   * GET /admin/dashboard
   * [🔒 ADMIN] Agrège les statistiques globales de vente et de scan.
   */
  async getDashboard() {
    const db = this.supabase.getClient();

    // Requêtes parallèles pour limiter la latence
    const [ordersResult, ticketsResult, revenueResult, typeStatsResult] =
      await Promise.all([
        // Nombre de commandes par statut
        db.from('orders').select('status'),

        // Nombre de billets par statut
        db.from('tickets').select('status'),

        // Revenus totaux (commandes payées uniquement)
        db.from('orders').select('total_amount').eq('status', 'paid'),

        // Ventes par type de ticket
        db
          .from('orders')
          .select('ticket_type_id, quantity, total_amount')
          .eq('status', 'paid'),
      ]);

    if (ordersResult.error)    throw new InternalServerErrorException(ordersResult.error.message);
    if (ticketsResult.error)   throw new InternalServerErrorException(ticketsResult.error.message);
    if (revenueResult.error)   throw new InternalServerErrorException(revenueResult.error.message);
    if (typeStatsResult.error) throw new InternalServerErrorException(typeStatsResult.error.message);

    // Calcul des agrégats en mémoire (données limitées pour un événement)
    const orders  = ordersResult.data  ?? [];
    const tickets = ticketsResult.data ?? [];
    const revenue = revenueResult.data ?? [];
    const typeStats = typeStatsResult.data ?? [];

    const totalRevenue = revenue.reduce((sum, o) => sum + (o.total_amount ?? 0), 0);

    const ordersByStatus = orders.reduce<Record<string, number>>((acc, o) => {
      acc[o.status] = (acc[o.status] ?? 0) + 1;
      return acc;
    }, {});

    const ticketsByStatus = tickets.reduce<Record<string, number>>((acc, t) => {
      acc[t.status] = (acc[t.status] ?? 0) + 1;
      return acc;
    }, {});

    // Agrégation par type de ticket et calcul du total vendu
    let ticketsSoldTotal = 0;
    const byType = typeStats.reduce<Record<string, { quantity: number; revenue: number }>>(
      (acc, o) => {
        const key = o.ticket_type_id;
        if (!acc[key]) acc[key] = { quantity: 0, revenue: 0 };
        const qty = o.quantity ?? 0;
        acc[key].quantity += qty;
        acc[key].revenue  += o.total_amount ?? 0;
        ticketsSoldTotal  += qty;
        return acc;
      },
      {},
    );

    const ticketsUsed = ticketsByStatus['used'] ?? 0;

    return {
      summary: {
        totalOrders:   orders.length,
        totalTickets:  ticketsSoldTotal, // Utilise le total des quantités vendues
        totalRevenue,
        ticketsSold:   ticketsSoldTotal,
        ticketsUsed:   ticketsUsed,
        ticketsCancelled: ticketsByStatus['cancelled'] ?? 0,
        scanRate: ticketsSoldTotal > 0
          ? Math.round((ticketsUsed / ticketsSoldTotal) * 100)
          : 0,
      },
      ordersByStatus,
      ticketsByStatus,
      salesByType: byType,
      generatedAt: new Date().toISOString(),
    };
  }

  /**
   * GET /admin/orders
   * [🔒 ADMIN] Liste des paiements avec filtres et recherche.
   */
  async getOrders(query?: { search?: string; ticketTypeId?: string }) {
    const db = this.supabase.getClient();
    let q = db
      .from('orders')
      .select(`
        id,
        payment_ref,
        total_amount,
        quantity,
        status,
        created_at,
        participants!inner(first_name, last_name, email, phone),
        ticket_types!inner(name)
      `)
      .order('created_at', { ascending: false });

    if (query?.ticketTypeId) {
      q = q.eq('ticket_type_id', query.ticketTypeId);
    }

    if (query?.search) {
      const search = query.search.trim();
      
      // PostgREST ne supporte pas le .or() sur des tables jointes.
      // Étape 1 : On cherche les IDs des participants correspondants.
      const { data: participants } = await db
        .from('participants')
        .select('id')
        .or(`first_name.ilike.%${search}%,last_name.ilike.%${search}%,email.ilike.%${search}%`);
      
      const pIds = participants?.map(p => p.id) || [];
      
      if (pIds.length > 0) {
        // Étape 2 : On filtre les commandes par payment_ref OU par IDs de participants trouvés.
        q = q.or(`payment_ref.ilike.%${search}%,participant_id.in.(${pIds.join(',')})`);
      } else {
        // Aucun participant ne match, on cherche uniquement sur la référence de paiement.
        q = q.ilike('payment_ref', `%${search}%`);
      }
    }

    const { data, error } = await q;

    if (error) {
      throw new InternalServerErrorException(`[AdminService.getOrders] ${error.message}`);
    }

    return data;
  }

  /**
   * GET /admin/settings
   * [🔒 ADMIN] Récupère la configuration globale.
   */
  async getSettings() {
    const db = this.supabase.getClient();
    const { data, error } = await db
      .from('settings')
      .select('*')
      .eq('id', 1)
      .single();

    if (error) {
      throw new InternalServerErrorException(`[AdminService.getSettings] ${error.message}`);
    }

    return data;
  }

  /**
   * PATCH /admin/settings
   * [🔒 ADMIN] Met à jour la configuration globale.
   */
  async updateSettings(dto: any) {
    const db = this.supabase.getClient();
    
    // On force l'id à 1 et on met à jour le timestamp
    const updates = { 
      ...dto, 
      id: 1, 
      updated_at: new Date().toISOString() 
    };

    const { data, error } = await db
      .from('settings')
      .update(updates)
      .eq('id', 1)
      .select()
      .single();

    if (error) {
      throw new InternalServerErrorException(`[AdminService.updateSettings] ${error.message}`);
    }

    return data;
  }

  /**
   * GET /admin/site-content
   * [🔒 ADMIN] Récupère tous les contenus dynamiques du site.
   */
  async getAllSiteContent() {
    const db = this.supabase.getClient();
    const { data, error } = await db
      .from('site_contents')
      .select('*');

    if (error) {
      throw new InternalServerErrorException(`[AdminService.getAllSiteContent] ${error.message}`);
    }

    return data;
  }

  /**
   * PATCH /admin/site-content/:key
   * [🔒 ADMIN] Met à jour un bloc de contenu du site.
   */
  async updateSiteContent(key: string, content: any) {
    const db = this.supabase.getClient();
    const { data, error } = await db
      .from('site_contents')
      .update({ content, updated_at: new Date().toISOString() })
      .eq('key', key)
      .select()
      .single();

    if (error) {
      throw new InternalServerErrorException(`[AdminService.updateSiteContent] ${error.message}`);
    }

    return data;
  }

  /**
   * GET /admin/reviews
   * [🔒 ADMIN] Récupère tous les avis ordonnés par date.
   */
  async getReviews() {
    const db = this.supabase.getClient();
    const { data, error } = await db
      .from('reviews')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      throw new InternalServerErrorException(`[AdminService.getReviews] ${error.message}`);
    }

    return data;
  }

  /**
   * PATCH /admin/reviews/:id/approve
   * [🔒 ADMIN] Valide ou invalide un avis.
   */
  async approveReview(id: string, isApproved: boolean) {
    const db = this.supabase.getClient();
    const { data, error } = await db
      .from('reviews')
      .update({ is_approved: isApproved })
      .eq('id', id)
      .select()
      .single();

    if (error) {
      throw new InternalServerErrorException(`[AdminService.approveReview] ${error.message}`);
    }

    return data;
  }

  /**
   * DELETE /admin/reviews/:id
   * [🔒 ADMIN] Supprime définitivement un avis.
   */
  async deleteReview(id: string) {
    const db = this.supabase.getClient();
    const { error } = await db
      .from('reviews')
      .delete()
      .eq('id', id);

    if (error) {
      throw new InternalServerErrorException(`[AdminService.deleteReview] ${error.message}`);
    }

    return { success: true };
  }

  // ── Gestion des contacts ────────────────────────────────────────────────────

  /**
   * GET /admin/contacts
   * [🔒 ADMIN] Récupère tous les messages de contact, du plus récent au plus ancien.
   */
  async getContacts(status?: string) {
    const db = this.supabase.getClient();

    let q = db
      .from('contacts')
      .select('*')
      .order('created_at', { ascending: false });

    if (status && status !== 'all') {
      q = q.eq('status', status);
    }

    const { data, error } = await q;

    if (error) {
      throw new InternalServerErrorException(`[AdminService.getContacts] ${error.message}`);
    }

    return data;
  }

  /**
   * PATCH /admin/contacts/:id/status
   * [🔒 ADMIN] Met à jour le statut d'un message (unread → read → resolved).
   */
  async updateContactStatus(id: string, status: 'unread' | 'read' | 'resolved') {
    const db = this.supabase.getClient();
    const { data, error } = await db
      .from('contacts')
      .update({ status })
      .eq('id', id)
      .select()
      .single();

    if (error) {
      throw new InternalServerErrorException(`[AdminService.updateContactStatus] ${error.message}`);
    }

    return data;
  }

  /**
   * DELETE /admin/contacts/:id
   * [🔒 ADMIN] Supprime définitivement un message de contact.
   */
  async deleteContact(id: string) {
    const db = this.supabase.getClient();
    const { error } = await db
      .from('contacts')
      .delete()
      .eq('id', id);

    if (error) {
      throw new InternalServerErrorException(`[AdminService.deleteContact] ${error.message}`);
    }

    return { success: true };
  }

}

