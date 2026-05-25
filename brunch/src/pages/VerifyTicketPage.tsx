"use client";

import React, { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { ticketService } from "@/services/ticket.service";
import { themes, shortName } from "@/features/billetterie/constants";
import type { TicketRecord } from "@/types/billetterie";

export default function VerifyTicketPage() {
  const searchParams = useSearchParams();
  const id = searchParams.get("id");
  const [ticket, setTicket] = useState<TicketRecord | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (id) {
      ticketService.verifyTicket(id)
        .then((data) => {
          setTicket(data);
          setLoading(false);
        })
        .catch((err) => {
          setError(err.message);
          setLoading(false);
        });
    } else {
      setLoading(false);
      setError("ID de ticket manquant");
    }
  }, [id]);

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-[#f9f7f4]">
      <div className="flex flex-col items-center gap-4">
        <div className="w-12 h-12 border-4 border-[#17A34A]/20 border-t-[#17A34A] rounded-full animate-spin"></div>
        <div className="text-[#17A34A] font-bold uppercase tracking-widest text-xs font-['Montserrat']">Vérification sécurisée...</div>
      </div>
    </div>
  );

  if (error || !ticket) return (
    <div className="min-h-screen flex items-center justify-center bg-[#f9f7f4] px-6">
      <div className="bg-white p-10 rounded-[40px] shadow-[0_30px_60px_-15px_rgba(0,0,0,0.1)] border border-red-50 text-center max-w-md w-full animate-slide-up">
        <div className="w-20 h-20 bg-red-50 text-red-500 rounded-full flex items-center justify-center mx-auto mb-8 text-3xl">✕</div>
        <h1 className="text-[28px] font-bold text-[#1a1a1a] mb-3 font-['Petrov_Sans'] uppercase">Ticket Invalide</h1>
        <p className="text-[#666] mb-10 font-['Montserrat'] leading-relaxed">Désolé, ce ticket n'existe pas dans notre base de données ou la référence est erronée.</p>
        <Link href="/billetterie" className="inline-block w-full bg-[#1a1a1a] text-white py-4 rounded-2xl font-bold uppercase tracking-widest text-sm hover:bg-red-500 transition-colors font-['Petrov_Sans']">
          Retour à la billetterie
        </Link>
      </div>
    </div>
  );

  const theme = themes[ticket.ticket_type as keyof typeof themes] || themes.green;

  return (
    <div className="min-h-screen bg-[#f9f7f4] py-32 px-6">
      <div className="max-w-md mx-auto animate-slide-up">
        <div className="bg-white rounded-[40px] shadow-[0_40px_80px_-20px_rgba(0,0,0,0.12)] overflow-hidden border border-[#e8e4de]">
          {/* Header Dynamique */}
          <div 
            className="p-10 text-white text-center relative overflow-hidden"
            style={{ background: theme.accent }}
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full translate-x-1/2 -translate-y-1/2"></div>
            <div className="w-20 h-20 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center mx-auto mb-6 text-4xl shadow-inner">✓</div>
            <h1 className="text-[32px] font-bold uppercase tracking-widest font-['Petrov_Sans'] leading-none">Ticket Valide</h1>
            <p className="opacity-70 text-[12px] font-bold uppercase tracking-[0.2em] mt-3 font-['Montserrat']">Brunch des Livrovores 2026</p>
          </div>

          {/* Corps du Ticket */}
          <div className="p-10 space-y-8 bg-white relative">
            <div className="space-y-1">
              <label className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#9a9a9a] block">Participant</label>
              <p className="text-[24px] font-bold text-[#1a1a1a] font-['Petrov_Sans'] uppercase leading-tight">
                {ticket.firstName} {ticket.lastName}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-8 py-6 border-y border-dashed border-[#e8e4de]">
              <div>
                <label className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#9a9a9a] block mb-2">Formule</label>
                <span 
                  className="px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-widest border"
                  style={{ color: theme.accent, borderColor: theme.accent + '40', background: theme.accent + '10' }}
                >
                  {shortName[ticket.ticket_type] || ticket.ticket_type}
                </span>
              </div>
              <div>
                <label className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#9a9a9a] block mb-2">Position</label>
                <p className="text-[16px] font-bold text-[#1a1a1a] font-['Petrov_Sans']">
                  TICKET {ticket.ticketNumber || "OFFICIEL"}
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#f9f7f4] flex items-center justify-center text-[#1a1a1a]">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                </div>
                <div>
                  <label className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#9a9a9a] block">Email</label>
                  <p className="text-[13px] font-medium text-[#444] font-['Montserrat']">{ticket.email}</p>
                </div>
              </div>
              
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#f9f7f4] flex items-center justify-center text-[#1a1a1a]">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                </div>
                <div>
                  <label className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#9a9a9a] block">Téléphone</label>
                  <p className="text-[13px] font-medium text-[#444] font-['Montserrat']">{ticket.phone}</p>
                </div>
              </div>
            </div>

            <div className="pt-8 flex flex-col items-center border-t border-[#f0f0ec]">
              <div className="text-[9px] text-[#ccc] font-mono tracking-tighter uppercase mb-2">ID: {ticket.id}</div>
              <div className="px-4 py-1.5 rounded-lg bg-[#f9f7f4] text-[10px] font-bold text-[#aaa] uppercase tracking-[0.2em] font-['Montserrat']">
                Scanné le {new Date().toLocaleDateString('fr-FR')}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 text-center animate-pulse">
          <p className="text-[#9a9a9a] text-[11px] font-bold uppercase tracking-[0.3em] font-['Montserrat']">SƆ́ XÁ MÌ · Association Culturelle</p>
        </div>
      </div>
    </div>
  );
}
