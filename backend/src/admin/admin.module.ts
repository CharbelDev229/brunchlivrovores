// Module Admin — Dashboard et gestion des types de tickets
import { Module } from '@nestjs/common';
import { AdminController } from './admin.controller';
import { AdminService } from './admin.service';
import { TicketTypesService } from '../ticket-types/ticket-types.service';

@Module({
  controllers: [AdminController],
  providers: [AdminService, TicketTypesService],
})
export class AdminModule {}
