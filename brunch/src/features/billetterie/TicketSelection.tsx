import React from "react";
import { themes, cardBorderClass, barBgClass, fmt } from "@/features/billetterie/constants";
import type { TicketType } from "@/types/billetterie";

interface TicketSelectionProps {
  tickets: TicketType[];
  selectedId: string;
  onSelect: (id: string) => void;
}

export default function TicketSelection({ tickets, selectedId, onSelect }: TicketSelectionProps) {
  if (tickets.length === 0) {
    return <p className="text-gray-500">Aucun ticket n'est disponible pour le moment.</p>;
  }

  return (
    <section>
      <div className="flex items-center justify-between mb-6">
        <p className="text-[14px] font-bold tracking-[.15em] uppercase text-[#aaa]">
          Sélectionnez votre ticket
        </p>
        <div className="h-px flex-1 bg-[#e8e4de] ml-6"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {tickets.map((ticket) => {
          const isSelected = selectedId === ticket.id;
          const theme = ticket.theme || "green";
          const isSoldOut = ticket.is_sold_out;

          return (
            <div
              key={ticket.id}
              onClick={() => !isSoldOut && onSelect(ticket.id)}
              className={`
                  group relative p-6 rounded-[20px] border-[1.5px] bg-white transition-all duration-300
                  ${isSoldOut ? "opacity-60 cursor-not-allowed border-gray-200 grayscale" : "cursor-pointer"}
                  ${!isSoldOut && isSelected ? `${cardBorderClass[theme]} shadow-[0_20px_40px_rgba(0,0,0,0.05)] scale-[1.02]` : ""}
                  ${!isSoldOut && !isSelected ? "border-[#e8e4de] hover:border-[#c8c0b4] hover:translate-y-[-2px]" : ""}
              `}
            >
              {isSoldOut ? (
                <div className="absolute -top-[11px] left-6 bg-red-600 text-white text-[12px] font-['Petrov_Sans'] font-bold tracking-[.15em] uppercase px-3 py-1 rounded-full shadow-lg">
                  SOLD OUT
                </div>
              ) : (
                <div className="absolute -top-[11px] left-6 bg-brunch-green text-white-600 text-[12px] font-['Petrov_Sans'] font-bold tracking-[.15em] uppercase px-3 py-1 rounded-full shadow-sm border border-gray-200">
                  Il en reste {ticket.available_qty}
                </div>
              )}

              <h3 className={`text-[14px] font-bold font-['Petrov_Sans'] mb-2 uppercase tracking-tight ${isSoldOut ? 'text-gray-400' : 'text-[#1a1a1a]'}`}>
                {ticket.name}
              </h3>
              <div className={`text-[28px] mb-4 font-['Montserrat'] ${isSoldOut ? 'text-gray-400' : 'text-[#1a1a1a]'}`}>
                {fmt(ticket.price)}{" "}
                <span className="text-[14px] font-['Montserrat'] text-[#aaa]">
                  FCFA
                </span>
              </div>
              
              <ul className="space-y-2 mb-4">
                {(ticket.description ? ticket.description.split('\n') : ['Billet standard']).map((b, i) => (
                  <li
                    key={i}
                    className="flex gap-2 text-[14px] font-['Montserrat'] text-[#6b6b6b] leading-snug"
                  >
                    <span
                      style={{
                        color: isSoldOut ? '#aaa' : themes[theme].checkColor,
                        flexShrink: 0,
                      }}
                    >
                      ✓
                    </span>
                    {b}
                  </li>
                ))}
              </ul>
              <div
                className={`mt-2 h-[3px] rounded-full transition-all duration-500 ${isSelected ? "w-full opacity-40" : "w-4 opacity-10"} ${isSoldOut ? 'bg-gray-400' : barBgClass[theme]}`}
              />
            </div>
          );
        })}
      </div>
    </section>
  );
}
