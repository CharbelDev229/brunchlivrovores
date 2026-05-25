// Module Tickets — Regroupe controller, service et dépendances de la billetterie
import { Module } from '@nestjs/common';
import { TicketsController } from './tickets.controller';
import { TicketsService } from './tickets.service';
import { KkiapayWebhookController } from '../kkiapay/kkiapay-webhook.controller';
import { MailModule } from '../mail/mail.module';

@Module({
  imports: [MailModule],
  controllers: [TicketsController, KkiapayWebhookController],
  providers: [TicketsService],
  exports: [TicketsService],
})
export class TicketsModule {}
