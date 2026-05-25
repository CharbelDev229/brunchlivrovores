import React from "react";
import { fmt } from "@/features/billetterie/constants";
import Kkiapay from "@/assets/images/kkiapay.jpeg";
import Image from "next/image";

interface OrderSummaryProps {
  currentTicketName: string;
  unitPrice: number;
  quantity: number;
  totalAmount: number;
  onOrder?: () => void;
  isOrdered: boolean;
  isLoading?: boolean;
  isFormReady?: boolean;
}

export default function OrderSummary({
  currentTicketName,
  unitPrice,
  quantity,
  totalAmount,
  onOrder,
  isOrdered,
  isLoading,
  isFormReady = false,
}: OrderSummaryProps) {
  return (
    <div
      className="lg:sticky lg:top-24 h-fit animate-slide-up"
      style={{ animationDelay: "0.1s" }}
    >
      <div className="bg-white rounded-[24px] border border-[#e8e4de] p-8 shadow-[0_10px_40px_rgba(0,0,0,0.03)] overflow-hidden relative">
        <h2 className="text-[14px] font-bold uppercase tracking-widest text-[#1a1a1a] mb-8 font-['Petrov_Sans']">
          Récapitulatif
        </h2>

        <div className="space-y-4 mb-8">
          {[
            { label: "Formule", value: currentTicketName },
            { label: "Unité", value: `${fmt(unitPrice)} FCFA` },
            { label: "Nombre", value: String(quantity) },
          ].map(({ label, value }) => (
            <div key={label} className="flex justify-between items-center">
              <span className="text-[14px] text-[#9a9a9a] font-['Montserrat']">
                {label}
              </span>
              <span className="text-[14px] font-medium text-[#1a1a1a] font-['Montserrat']">
                {value}
              </span>
            </div>
          ))}
        </div>

        <div className="pt-6 border-t border-dashed border-[#e8e4de] mb-8">
          <div className="flex justify-between items-end">
            <span className="text-[14px] font-bold tracking-[.15em] uppercase text-[#b8892a]">
              Total
            </span>
            <span className="text-[32px] font-semibold text-[#1a1a1a] font-['Petrov_Sans'] leading-none">
              {fmt(totalAmount)}{" "}
              <span className="text-[12px] font-semibold text-[#aaa]">CFA</span>
            </span>
          </div>
        </div>

        {/* Indicateur de paiement Kkiapay */}
        <div className="bg-[#f0f7f3] border border-[#d4ede0] rounded-[16px] p-4 mb-6 flex items-center gap-3">
          <div className="w-10 h-10 bg-white flex items-center justify-center flex-shrink-0 overflow-hidden">
          <Image src={Kkiapay} alt=""/>
          </div>
          <div>
            <div className="text-[12px] font-bold text-[#17A34A] font-['Montserrat']">
              Paiement sécurisé via Kkiapay
            </div>
            <div className="text-[12px] text-black font-['Montserrat']">
              MTN · Moov · Carte bancaire
            </div>
          </div>
        </div>

        <button
          type="submit"
          form="billetterie-form"
          onClick={onOrder}
          disabled={isOrdered || isLoading || !isFormReady}
          title={!isFormReady ? "Veuillez remplir tous les champs requis" : undefined}
          className={`w-full transition-all duration-300 text-white rounded-[16px] py-4 text-[14px] font-bold uppercase tracking-widest flex items-center justify-center gap-3 shadow-xl shadow-black/5 active:scale-95 font-['Petrov_Sans'] ${
            isOrdered
              ? "bg-[#17A34A]"
              : !isFormReady || isLoading
              ? "bg-[#ccc] cursor-not-allowed opacity-70"
              : "bg-[#1a1a1a] hover:bg-[#17A34A] cursor-pointer"
          }`}
        >
          {isLoading ? (
            <>
              <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              Traitement...
            </>
          ) : isOrdered ? (
            "Ticket Validé ✓"
          ) : (
            <>
              Payer maintenant
            </>
          )}
        </button>

        <div className="flex items-center justify-center gap-3 mt-6 pt-5 border-t border-[#f0f0ec]">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#aaa" strokeWidth="2">
            <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
            <path d="M7 11V7a5 5 0 0 1 10 0v4" />
          </svg>
          <span className="text-[10px] font-bold uppercase tracking-widest text-[#ccc]">
            Paiement 100% sécurisé — Kkiapay
          </span>
        </div>
      </div>
    </div>
  );
}
