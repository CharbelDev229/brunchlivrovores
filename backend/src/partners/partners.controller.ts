// Contrôleur des partenaires — Endpoints publics et admin
import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { PartnersService } from './partners.service';
import { CreatePartnerDto } from './dto/create-partner.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { AdminGuard } from '../auth/admin.guard';

@Controller('partners')
export class PartnersController {
  constructor(private readonly partnersService: PartnersService) {}

  /**
   * POST /partners
   * [PUBLIC] Soumission d'une demande de partenariat.
   */
  @Post()
  create(@Body() dto: CreatePartnerDto) {
    return this.partnersService.create(dto);
  }

  /**
   * GET /partners
   * [🔒 ADMIN] Liste des demandes pour le backoffice.
   */
  @Get()
  @UseGuards(JwtAuthGuard, AdminGuard)
  findAll() {
    return this.partnersService.findAll();
  }
}
