// Contrôleur admin — Dashboard + gestion complète des types de tickets
import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Patch,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { AdminService } from './admin.service';
import { TicketTypesService } from '../ticket-types/ticket-types.service';
import { CreateTicketTypeDto, UpdateTicketTypeDto } from '../tickets/dto/ticket.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { AdminGuard } from '../auth/admin.guard';

@Controller('admin')
@UseGuards(JwtAuthGuard, AdminGuard)
export class AdminController {
  constructor(
    private readonly adminService: AdminService,
    private readonly ticketTypesService: TicketTypesService,
  ) {}

  // ── Dashboard ──────────────────────────────────────────────────────────────

  /**
   * GET /admin/dashboard
   * [🔒 ADMIN] Statistiques globales : billets vendus, scannés, revenus par type.
   */
  @Get('dashboard')
  @HttpCode(HttpStatus.OK)
  getDashboard() {
    return this.adminService.getDashboard();
  }

  /**
   * GET /admin/orders
   * [🔒 ADMIN] Liste des paiements.
   */
  @Get('orders')
  @HttpCode(HttpStatus.OK)
  getOrders(
    @Query('search') search?: string,
    @Query('ticketTypeId') ticketTypeId?: string,
  ) {
    return this.adminService.getOrders({ search, ticketTypeId });
  }

  // ── Gestion des types de tickets ──────────────────────────────────────────

  /**
   * GET /admin/ticket-types
   * [🔒 ADMIN] Tous les types (actifs + inactifs) avec statistiques de vente.
   */
  @Get('ticket-types')
  @HttpCode(HttpStatus.OK)
  getTicketTypes() {
    return this.ticketTypesService.findAllForAdmin();
  }

  /**
   * POST /admin/ticket-types
   * [🔒 ADMIN] Crée un nouveau type de ticket.
   */
  @Post('ticket-types')
  @HttpCode(HttpStatus.CREATED)
  createTicketType(@Body() dto: CreateTicketTypeDto) {
    return this.ticketTypesService.create(dto);
  }

  /**
   * PATCH /admin/ticket-types/:id
   * [🔒 ADMIN] Met à jour un type de ticket (quota, activation, nom, prix…).
   */
  @Patch('ticket-types/:id')
  @HttpCode(HttpStatus.OK)
  updateTicketType(@Param('id') id: string, @Body() dto: UpdateTicketTypeDto) {
    return this.ticketTypesService.update(id, dto);
  }

  /**
   * DELETE /admin/ticket-types/:id
   * [🔒 ADMIN] Supprime un type de ticket (bloqué si commandes payées).
   */
  @Delete('ticket-types/:id')
  @HttpCode(HttpStatus.OK)
  deleteTicketType(@Param('id') id: string) {
    return this.ticketTypesService.remove(id);
  }

  // ── Paramètres globaux ─────────────────────────────────────────────────────

  @Get('settings')
  @HttpCode(HttpStatus.OK)
  getSettings() {
    return this.adminService.getSettings();
  }

  @Patch('settings')
  @HttpCode(HttpStatus.OK)
  updateSettings(@Body() dto: any) {
    return this.adminService.updateSettings(dto);
  }

  // ── Contenu du site ────────────────────────────────────────────────────────

  @Get('site-content')
  @HttpCode(HttpStatus.OK)
  getSiteContent() {
    return this.adminService.getAllSiteContent();
  }

  @Patch('site-content/:key')
  @HttpCode(HttpStatus.OK)
  updateSiteContent(@Param('key') key: string, @Body() content: any) {
    return this.adminService.updateSiteContent(key, content);
  }

  // ── Gestion des avis ────────────────────────────────────────────────────────

  /**
   * GET /admin/reviews
   * [🔒 ADMIN] Récupère tous les avis (approuvés et en attente).
   */
  @Get('reviews')
  @HttpCode(HttpStatus.OK)
  getReviews() {
    return this.adminService.getReviews();
  }

  /**
   * PATCH /admin/reviews/:id/approve
   * [🔒 ADMIN] Valide ou invalide un avis.
   */
  @Patch('reviews/:id/approve')
  @HttpCode(HttpStatus.OK)
  approveReview(@Param('id') id: string, @Body() body: { isApproved: boolean }) {
    return this.adminService.approveReview(id, body.isApproved);
  }

  /**
   * DELETE /admin/reviews/:id
   * [🔒 ADMIN] Supprime définitivement un avis.
   */
  @Delete('reviews/:id')
  @HttpCode(HttpStatus.OK)
  deleteReview(@Param('id') id: string) {
    return this.adminService.deleteReview(id);
  }

  // ── Gestion des contacts ────────────────────────────────────────────────────

  /**
   * GET /admin/contacts
   * [🔒 ADMIN] Liste tous les messages de contact (filtre optionnel par statut).
   */
  @Get('contacts')
  @HttpCode(HttpStatus.OK)
  getContacts(@Query('status') status?: string) {
    return this.adminService.getContacts(status);
  }

  /**
   * PATCH /admin/contacts/:id/status
   * [🔒 ADMIN] Met à jour le statut d'un message (unread | read | resolved).
   */
  @Patch('contacts/:id/status')
  @HttpCode(HttpStatus.OK)
  updateContactStatus(
    @Param('id') id: string,
    @Body() body: { status: 'unread' | 'read' | 'resolved' },
  ) {
    return this.adminService.updateContactStatus(id, body.status);
  }

  /**
   * DELETE /admin/contacts/:id
   * [🔒 ADMIN] Supprime définitivement un message de contact.
   */
  @Delete('contacts/:id')
  @HttpCode(HttpStatus.OK)
  deleteContact(@Param('id') id: string) {
    return this.adminService.deleteContact(id);
  }

}

