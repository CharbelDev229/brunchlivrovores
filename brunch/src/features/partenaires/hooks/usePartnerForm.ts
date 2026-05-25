import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";
import { partnerSchema, PartnerFormValues } from "../types";
import { partnersApi } from "../lib/api";

export const usePartnerForm = (formRef: React.RefObject<HTMLDivElement>) => {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<PartnerFormValues>({
    resolver: zodResolver(partnerSchema),
    defaultValues: {
      packName: "",
    },
  });

  const handlePackSelection = (packName: string) => {
    form.setValue("packName", packName);
    toast.success(`Pack ${packName.replace("PARTENAIRE ", "")} sélectionné !`);
    setTimeout(() => {
      formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 100);
  };

  const onSubmit = async (data: PartnerFormValues) => {
    setIsSubmitting(true);
    try {
      await partnersApi.submitRequest(data);
      toast.success("Demande envoyée avec succès ! 🎉");
      form.reset();
    } catch (error) {
      toast.error("Une erreur est survenue lors de l'envoi.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    ...form,
    isSubmitting,
    onSubmit: form.handleSubmit(onSubmit),
    handlePackSelection,
  };
};
