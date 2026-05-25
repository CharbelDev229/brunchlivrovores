import * as z from "zod";

export const partnerSchema = z.object({
  structureName: z.string().min(2, "Le nom de la structure est trop court"),
  contactName: z.string().min(2, "Le nom du contact est trop court"),
  email: z.string().email("Email invalide"),
  phone: z.string().min(8, "Numéro de téléphone invalide"),
  packName: z.string().min(1, "Veuillez choisir un pack"),
  message: z.string().optional(),
});

export type PartnerFormValues = z.infer<typeof partnerSchema>;

export interface Pack {
  id: string;
  name: string;
  price: string;
  quote: string;
  color: string;
  benefits: string[];
}
