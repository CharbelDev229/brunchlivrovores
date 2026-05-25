// DTOs de la billetterie — Validation des corps de requête avec class-validator
import {
  IsEmail,
  IsIn,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUUID,
  Max,
  Min,
  ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';

// ─── Participant imbriqué dans CreateTicketDto ────────────────────────────────
export class ParticipantDto {
  @IsString()
  @IsNotEmpty()
  firstName: string;

  @IsString()
  @IsNotEmpty()
  lastName: string;

  @IsEmail()
  email: string;

  @IsOptional()
  @IsString()
  phone?: string;
}

// ─── POST /tickets ────────────────────────────────────────────────────────────
export class CreateTicketDto {
  /** Transaction ID renvoyé par le widget Kkiapay côté frontend */
  @IsString()
  @IsNotEmpty()
  transactionId: string;

  /** ID du type de ticket (classique | duo | soutien) */
  @IsString()
  @IsNotEmpty()
  ticketTypeId: string;

  /** Nombre de billets — validé contre max_qty du type en service */
  @IsInt()
  @Min(1)
  @Max(10)
  quantity: number;

  @ValidateNested()
  @Type(() => ParticipantDto)
  participant: ParticipantDto;
}

// ─── POST /tickets/recover ────────────────────────────────────────────────────
export class RecoverTicketDto {
  /** Email ou numéro de commande de l'acheteur */
  @IsString()
  @IsNotEmpty()
  search: string;
}

// ─── POST /tickets/scan ───────────────────────────────────────────────────────
export class ScanTicketDto {
  /** Valeur HMAC lue depuis le QR Code */
  @IsString()
  @IsNotEmpty()
  qr_value: string;
}

// ─── POST /ticket-types [ADMIN] ───────────────────────────────────────────────
export class CreateTicketTypeDto {
  @IsOptional()
  @IsString()
  id?: string;

  @IsString()
  @IsNotEmpty()
  name: string;

  @IsInt()
  @Min(0)
  price: number;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsString()
  theme?: string;

  @IsInt()
  @Min(0)
  max_qty: number;

  @IsOptional()
  is_active?: boolean;

  @IsOptional()
  is_sold_out?: boolean;
}

// ─── PATCH /ticket-types/:id [ADMIN] ─────────────────────────────────────────
export class UpdateTicketTypeDto {
  @IsOptional()
  @IsString()
  id?: string;

  @IsOptional()
  @IsString()
  name?: string;

  @IsOptional()
  @IsInt()
  @Min(0)
  price?: number;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsString()
  theme?: string;

  @IsOptional()
  is_active?: boolean;

  @IsOptional()
  is_sold_out?: boolean;

  @IsOptional()
  @IsInt()
  @Min(0)
  max_qty?: number;
}

// ─── POST /tickets/mark-downloaded ───────────────────────────────────────────
export class MarkDownloadedDto {
  /** Numéro du billet téléchargé (ex: TKT-A1B2C3D) */
  @IsString()
  @IsNotEmpty()
  ticketNumber: string;
}
