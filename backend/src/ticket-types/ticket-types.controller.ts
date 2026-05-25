// Contrôleur des types de tickets — Endpoints publics et admin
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
  UseGuards,
} from '@nestjs/common';
import { TicketTypesService } from './ticket-types.service';
import { CreateTicketTypeDto, UpdateTicketTypeDto } from '../tickets/dto/ticket.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { AdminGuard } from '../auth/admin.guard';

@Controller('ticket-types')
export class TicketTypesController {
  constructor(private readonly ticketTypesService: TicketTypesService) {}

  /**
   * GET /ticket-types
   * [PUBLIC] Liste les types actifs avec stock disponible calculé en temps réel.
   */
  @Get()
  @HttpCode(HttpStatus.OK)
  findAll() {
    return this.ticketTypesService.findAllActive();
  }

  /**
   * PATCH /ticket-types/:id
   * [🔒 ADMIN] Modifie is_active, max_qty, prix, nom, etc.
   */
  @Patch(':id')
  @HttpCode(HttpStatus.OK)
  @UseGuards(JwtAuthGuard, AdminGuard)
  update(@Param('id') id: string, @Body() dto: UpdateTicketTypeDto) {
    return this.ticketTypesService.update(id, dto);
  }
}
