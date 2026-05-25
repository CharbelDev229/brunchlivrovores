// Service Supabase — Client singleton avec service_role_key pour les opérations backend
import { Injectable, OnModuleInit } from '@nestjs/common';
import { createClient, SupabaseClient } from '@supabase/supabase-js';
import ws from 'ws';

@Injectable()
export class SupabaseService implements OnModuleInit {
  private client: SupabaseClient;

  onModuleInit() {
    const supabaseUrl = process.env.SUPABASE_URL;
    const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

    if (!supabaseUrl || !supabaseKey) {
      throw new Error(
        '[SupabaseService] SUPABASE_URL et SUPABASE_SERVICE_ROLE_KEY sont requis',
      );
    }

    // On utilise la service_role_key côté backend pour contourner les RLS
    this.client = createClient(supabaseUrl, supabaseKey, {
      auth: { persistSession: false },
      realtime: { transport: ws },
    });
  }

  /**
   * Retourne le client Supabase initialisé.
   * Utiliser dans les services pour accéder aux tables.
   */
  getClient(): SupabaseClient {
    return this.client;
  }
}
