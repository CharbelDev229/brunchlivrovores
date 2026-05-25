"use client";

import React, { useState, useRef, useEffect } from "react";
import { themes } from "@/features/billetterie/constants";
import { useTicketCatalog } from "@/features/billetterie/hooks/useTicketCatalog";
import { FormProvider } from "react-hook-form";
import { useParticipantForm } from "@/hooks/useParticipantForm";
import { useOrder } from "@/features/billetterie/hooks/useOrder";

// Components
import BilletterieHero from "@/features/billetterie/BilletterieHero";
import TicketSelection from "@/features/billetterie/TicketSelection";
import ParticipantForm from "@/features/billetterie/ParticipantForm";
import QuantitySelector from "@/features/billetterie/QuantitySelector";
import OrderSummary from "@/features/billetterie/OrderSummary";
import TicketPreview from "@/features/billetterie/TicketPreview";
import { Toaster } from "react-hot-toast";

export default function BilletteriePage() {
  const [selectedId, setSelectedId] = useState("classique");
  const [quantity, setQuantity] = useState(1);
  const { isOrdered, isLoading, ticketId, handleOrder, downloadTicket } = useOrder();
  const ticketRef = useRef<HTMLDivElement | null>(null);

  const methods = useParticipantForm();
  
  const { catalog: ticketTypes, loading: catalogLoading, error: catalogError } = useTicketCatalog();

  // Set default selectedId when catalog loads
  useEffect(() => {
    if (ticketTypes.length > 0 && !ticketTypes.find((t: any) => t.id === selectedId)) {
      setSelectedId(ticketTypes[0].id);
    }
  }, [ticketTypes, selectedId]);

  const currentTicket = ticketTypes.find((t: any) => t.id === selectedId);
  const theme = currentTicket ? themes[currentTicket.theme as keyof typeof themes] || themes.green : themes.green;
  const totalAmount = currentTicket ? currentTicket.price * quantity : 0;

  const onOrder = () => handleOrder(methods.getValues(), selectedId, quantity);
  const onDownload = () => downloadTicket(ticketRef);

  const qrValue = ticketId 
    ? `VERIFY:${ticketId}` 
    : `SXM-DEMO`;

  return (
    <FormProvider {...methods}>
      <div className="min-h-screen bg-[#f9f7f4]">
        <Toaster position="top-center" reverseOrder={false} />
        <BilletterieHero />

        <main className="max-w-7xl mx-auto px-9 py-12 grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-12">
          <div className="space-y-12 animate-slide-up">
            {catalogLoading ? (
              <div className="p-8 text-center text-gray-500 animate-pulse">Chargement des billets...</div>
            ) : catalogError ? (
              <div className="p-8 text-center text-red-500 bg-red-50 rounded-xl">{catalogError}</div>
            ) : (
              <TicketSelection 
                tickets={ticketTypes}
                selectedId={selectedId} 
                onSelect={setSelectedId} 
              />
            )}

            <section className="grid grid-cols-1 md:grid-cols-[1fr_220px] gap-6">
              <ParticipantForm />
              <QuantitySelector 
                quantity={quantity} 
                onIncrease={() => setQuantity(q => q + 1)} 
                onDecrease={() => setQuantity(q => Math.max(1, q - 1))} 
              />
            </section>
          </div>

          <OrderSummary 
            currentTicketName={currentTicket.name}
            unitPrice={currentTicket.price}
            quantity={quantity}
            totalAmount={totalAmount}
            onOrder={onOrder}
            isOrdered={isOrdered}
            isLoading={isLoading}
          />
        </main>

        {isOrdered && (
          <>
            <TicketPreview 
              ticketRef={(el) => { ticketRef.current = el; }}
              theme={theme}
              currentTicketName={currentTicket.name}
              unitPrice={currentTicket.price}
              selectedId={selectedId}
              qrValue={qrValue}
            />

            <div className="flex justify-center pb-24 -mt-12">
              <button
                onClick={onDownload}
                className="group flex items-center gap-3 bg-[#1a1a1a] hover:bg-[#17A34A] text-white px-10 py-4 rounded-full text-[14px] font-bold uppercase tracking-widest transition-all hover:shadow-[0_10px_30px_rgba(23,163,74,0.2)] active:scale-95 font-['Petrov_Sans']"
              >
                <span className="text-[18px] group-hover:translate-y-0.5 transition-transform">
                  ↓
                </span>{" "}
                Télécharger mon ticket
              </button>
            </div>
          </>
        )}
      </div>
    </FormProvider>
  );
}
