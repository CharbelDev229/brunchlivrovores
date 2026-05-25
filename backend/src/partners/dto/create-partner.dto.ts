// DTO des partenaires — Validation de la demande de partenariat
import { IsEmail, IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreatePartnerDto {
  /** Nom de la structure (Entreprise) */
  @IsString()
  @IsNotEmpty()
  structureName: string;

  /** Personne à contacter */
  @IsString()
  @IsNotEmpty()
  contactName: string;

  /** Email professionnel */
  @IsEmail()
  email: string;

  /** Numéro de téléphone */
  @IsString()
  @IsNotEmpty()
  phone: string;

  /** Nom du pack de partenariat choisi */
  @IsString()
  @IsNotEmpty()
  packName: string;

  /** Message optionnel */
  @IsString()
  @IsOptional()
  message?: string;
}
