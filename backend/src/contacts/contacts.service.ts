import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { SupabaseService } from '../supabase/supabase.service';
import { CreateContactDto } from './dto/create-contact.dto';

@Injectable()
export class ContactsService {
  constructor(private readonly supabase: SupabaseService) {}

  /**
   * POST /contacts
   * [PUBLIC] Soumet un message de contact depuis le site vitrine.
   */
  async create(dto: CreateContactDto) {
    const db = this.supabase.getClient();
    const { data, error } = await db
      .from('contacts')
      .insert({
        name:    dto.name,
        email:   dto.email,
        phone:   dto.phone ?? null,
        message: dto.message,
        status:  'unread',
      })
      .select()
      .single();

    if (error) {
      throw new InternalServerErrorException(`[ContactsService.create] ${error.message}`);
    }

    return data;
  }
}
