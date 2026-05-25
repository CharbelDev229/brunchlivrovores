"use client";

import React, { useEffect, useState } from "react";
import { FormProvider } from "react-hook-form";
import { themes } from "@/features/billetterie/constants";
import { useParticipantForm } from "@/hooks/useParticipantForm";
import { ticketService } from "@/services/ticket.service";
import type { TicketType } from "@/types/billetterie";
import { useKkiapayOrder } from "@/features/billetterie/hooks/useKkiapayOrder";
import { useTicketCatalog } from "@/features/billetterie/hooks/useTicketCatalog";

import BilletterieHero from "@/features/billetterie/BilletterieHero";
import TicketSelection from "@/features/billetterie/TicketSelection";
import ParticipantForm from "@/features/billetterie/ParticipantForm";
import QuantitySelector from "@/features/billetterie/QuantitySelector";
import OrderSummary from "@/features/billetterie/OrderSummary";
import TicketRecovery from "@/features/billetterie/TicketRecovery";
import TicketPreview from "@/features/billetterie/TicketPreview";
import useSiteContent from "@/hooks/useSiteContent";

export default function BilletteriePage() {
  const { catalog: ticketTypes, loading, error } = useTicketCatalog();
  const [selectedId, setSelectedId] = useState<string>("");
  const [quantity, setQuantity] = useState(1);

  // Auto-sélectionner le premier ticket disponible
  useEffect(() => {
    if (ticketTypes.length > 0 && !selectedId) {
      const firstAvailable = ticketTypes.find((t: any) => !t.is_sold_out);
      if (firstAvailable) setSelectedId(firstAvailable.id);
    }
  }, [ticketTypes, selectedId]);

  const methods = useParticipantForm();
  const { formState: { isValid, isSubmitting } } = methods;

  const currentTicket = ticketTypes.find((t: any) => t.id === selectedId);
  const totalAmount = currentTicket ? currentTicket.price * quantity : 0;

  const { handleKkiapayOrder } = useKkiapayOrder();

  const onSubmit = (data: any) => {
    if (currentTicket) handleKkiapayOrder(data, currentTicket, quantity);
  };

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Chargement des tickets...</div>;
  }

  if (error) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-4 text-center">
        <h2 className="text-2xl font-bold text-red-600 mb-4">Impossible de charger la billetterie</h2>
        <p className="text-gray-600 mb-8">{error}</p>
        <button 
          onClick={() => window.location.reload()} 
          className="px-6 py-2 bg-brunch-primary text-white rounded-lg hover:bg-opacity-90"
        >
          Réessayer
        </button>
      </div>
    );
  }

  return (
    <FormProvider {...methods}>
      <div className="min-h-screen bg-white">
        <BilletterieHero />

        <main className="max-w-7xl mx-auto px-9 py-12 grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-12">
          <form 
            id="billetterie-form" 
            onSubmit={methods.handleSubmit(onSubmit)} 
            className="space-y-12 animate-slide-up"
          >
            <TicketSelection 
              tickets={ticketTypes}
              selectedId={selectedId} 
              onSelect={setSelectedId} 
            />

            {currentTicket && (
              <section className="grid grid-cols-1 md:grid-cols-[1fr_220px] gap-6">
                <ParticipantForm />
                <QuantitySelector
                  quantity={quantity}
                  onIncrease={() => setQuantity((q) => Math.min(currentTicket.available_qty, q + 1))}
                  onDecrease={() => setQuantity((q) => Math.max(1, q - 1))}
                />
              </section>
            )}

            <div className="pt-8 border-t border-[#e8e4de] flex justify-center">
              <TicketRecovery/>
            </div>
          </form>

          {currentTicket && (
            <OrderSummary
              currentTicketName={currentTicket.name}
              unitPrice={currentTicket.price}
              quantity={quantity}
              totalAmount={totalAmount}
              isOrdered={false}
              isLoading={isSubmitting}
              isFormReady={isValid}
            />
          )}
        </main>

        {currentTicket && (
          <div className="space-y-16 pb-24 opacity-40 pointer-events-none grayscale">
            <div className="animate-slide-up">
              <TicketPreview
                ticketRef={() => { }}
                theme={themes[currentTicket.theme as keyof typeof themes] || themes.green}
                currentTicketName={currentTicket.name}
                unitPrice={currentTicket.price}
                selectedId={selectedId}
                qrValue="demo-qr-code"
                ticketNumber="TKT-XXXXX"
              />
            </div>
          </div>
        )}
      </div>
    </FormProvider>
  );
}