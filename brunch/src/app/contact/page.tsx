import React, { Suspense } from "react";
import { Metadata } from "next";
import { ContactPage } from "@/features/contact/ContactPage";

export const metadata: Metadata = {
  title: "Contact | Le Brunch des Livrovores 2026",
  description: "Contactez l'association SƆ́ XÁ MÌ pour toute question, suggestion ou demande de partenariat pour le Brunch des Livrovores 2026.",
};

const Page = () => {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center bg-brunch-cream">
        <div className="animate-pulse text-brunch-green font-['Petrov_Sans'] text-2xl uppercase tracking-wider">Chargement...</div>
      </div>
    }>
      <ContactPage />
    </Suspense>
  );
};

export default Page;
