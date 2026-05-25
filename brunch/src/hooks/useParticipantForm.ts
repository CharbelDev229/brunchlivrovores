import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";

export const participantSchema = z.object({
  firstName: z.string().min(2, "Le prénom doit contenir au moins 2 caractères"),
  lastName: z.string().min(2, "Le nom doit contenir au moins 2 caractères"),
  email: z.string().email("Veuillez entrer une adresse email valide"),
  phone: z.string({ error: "Le numero de téléphone est requis" }).min(8, "Numéro de téléphone invalide"),
});

export type ParticipantData = z.infer<typeof participantSchema>;

export const useParticipantForm = () => {
  return useForm<ParticipantData>({
    resolver: zodResolver(participantSchema),
    mode: "all", // Valide à chaque frappe ET au blur pour maintenir isValid synchronisé
  });
};
