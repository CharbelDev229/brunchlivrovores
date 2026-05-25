// Webhook Kkiapay — Reçoit les notifications asynchrones de paiement
import {
  BadRequestException,
  Body,
  Controller,
  Headers,
  HttpCode,
  HttpStatus,
  Inject,
  Post,
} from '@nestjs/common';
import { TicketsService } from '../tickets/tickets.service';

@Controller('webhooks/kkiapay')
export class KkiapayWebhookController {
  constructor(private readonly ticketsService: TicketsService) {}

  /**
   * POST /api/v1/webhooks/kkiapay
   * Reçoit les notifications transaction.success et transaction.failed.
   */
  @Post()
  @HttpCode(HttpStatus.OK)
  async handleWebhook(
    @Headers('x-kkiapay-secret') signature: string,
    @Body() payload: any,
  ) {
    const secret = process.env.KKIAPAY_WEBHOOK_SECRET;

    // 1. Vérification de la signature (RÈGLE D'OR DE SÉCURITÉ)
    if (!signature || signature !== secret) {
      console.warn('[KkiapayWebhook] Signature invalide ou manquante');
      throw new BadRequestException('Signature invalide');
    }

    const { transactionId, isPaymentSucces, event } = payload;
    console.log(`[KkiapayWebhook] Événement reçu : ${event} (TX: ${transactionId})`);

    // 2. Traitement selon le succès ou l'échec
    // Note: Kkiapay peut parfois envoyer "isPaymentSucces" (faute de frappe officielle)
    const isSuccess = isPaymentSucces === true || payload.isPaymentSuccess === true;

    if (event === 'transaction.success' && isSuccess) {
      // Le webhook est le garant ultime de la création de billets
      // On délègue la logique de création/confirmation au service (idempotent)
      await this.ticketsService.confirmOrderViaWebhook(transactionId, payload.amount);
    } else if (event === 'transaction.failed') {
      await this.ticketsService.failOrderViaWebhook(transactionId);
    }

    // 3. Toujours renvoyer 200 OK rapidement
    return { received: true };
  }
}
