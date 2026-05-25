import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { ThrottlerModule, ThrottlerGuard } from '@nestjs/throttler';
import { APP_GUARD } from '@nestjs/core';

import { SupabaseModule }    from './supabase/supabase.module';
import { AuthModule }        from './auth/auth.module';
import { TicketsModule }     from './tickets/tickets.module';
import { TicketTypesModule } from './ticket-types/ticket-types.module';
import { AdminModule }       from './admin/admin.module';
import { PartnersModule }    from './partners/partners.module';
import { KkiapayModule }     from './kkiapay/kkiapay.module';
import { ContactsModule }    from './contacts/contacts.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    // Rate limiting global — 10 req/min/IP sur POST /tickets (sécurité doc §5)
    ThrottlerModule.forRoot([
      {
        name:  'short',
        ttl:   60_000, // 1 minute en ms
        limit: 30,     // 30 req/min par défaut
      },
    ]),

    // Modules fonctionnels
    SupabaseModule,
    KkiapayModule,
    AuthModule,
    TicketsModule,
    TicketTypesModule,
    AdminModule,
    PartnersModule,
    ContactsModule,
  ],
  providers: [
    // Applique le rate limiting sur toutes les routes
    { provide: APP_GUARD, useClass: ThrottlerGuard },
  ],
})
export class AppModule {}
