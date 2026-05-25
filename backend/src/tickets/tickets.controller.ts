// Contrôleur des tickets — Expose les endpoints publics et protégés de la billetterie
import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Post,
  Request,
  UseGuards,
} from '@nestjs/common';
import { TicketsService } from './tickets.service';
import { CreateTicketDto, MarkDownloadedDto, RecoverTicketDto, ScanTicketDto } from './dto/ticket.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('tickets')
export class TicketsController {
  constructor(private readonly ticketsService: TicketsService) {}

  /**
   * POST /tickets
   * [PUBLIC] Crée une commande et génère les billets après vérification Kkiapay.
   * Idempotent sur transactionId.
   */
  @Post()
  @HttpCode(HttpStatus.CREATED)
  createOrder(@Body() dto: CreateTicketDto) {
    return this.ticketsService.createOrder(dto);
  }

  /**
   * POST /tickets/recover
   * [PUBLIC] Récupère les billets d'un acheteur via email ou référence de paiement.
   */
  @Post('recover')
  @HttpCode(HttpStatus.OK)
  recoverTickets(@Body() dto: RecoverTicketDto) {
    return this.ticketsService.recoverTickets(dto.search);
  }

  /**
   * POST /tickets/mark-downloaded
   * [PUBLIC] Marque un billet comme téléchargé et incrémente le compteur.
   */
  @Post('mark-downloaded')
  @HttpCode(HttpStatus.OK)
  markDownloaded(@Body() dto: MarkDownloadedDto) {
    return this.ticketsService.markTicketDownloaded(dto.ticketNumber);
  }

  /**
   * POST /tickets/scan
   * [🔒 AGENT/ADMIN] Scanne un QR Code à l'entrée et invalide le billet.
   */
  @Post('scan')
  @UseGuards(JwtAuthGuard)
  @HttpCode(HttpStatus.OK)
  scanTicket(@Body() dto: ScanTicketDto, @Request() req: any) {
    const agentId = req.user?.agentId ?? 'TEST-AGENT';
    return this.ticketsService.scanTicket(dto, agentId);
  }

  @Get('settings')
  @HttpCode(HttpStatus.OK)
  getPublicSettings() {
    return this.ticketsService.getPublicSettings();
  }

  @Get('content')
  @HttpCode(HttpStatus.OK)
  getPublicContent() {
    return this.ticketsService.getPublicContent();
  }
}
