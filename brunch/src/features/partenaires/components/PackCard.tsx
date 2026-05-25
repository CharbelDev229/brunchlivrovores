import React from "react";
import { Pack } from "../../../types";

interface PackCardProps {
  pack: Pack;
  onSelect: (name: string) => void;
}

export const PackCard = ({ pack, onSelect }: PackCardProps) => {
  return (
    <div className="hidden xl:block absolute right-[-40px] top-[10px] w-[420px] z-[40] animate-in slide-in-from-right-8 fade-in duration-500">
      <div className="bg-white rounded-[40px] p-10 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.25)] text-[#1a1a1a] border border-[#eee] relative overflow-hidden">
        <div
          className="absolute top-0 right-0 px-8 py-4 rounded-bl-[30px] text-white font-bold font-['Petrov_Sans'] text-sm"
          style={{ background: pack.color }}
        >
          <span className="uppercase text-[18px] font-['Montserrat']">{pack.price}</span>
        </div>

        <div className="flex items-center gap-4 mb-2 mt-4">
          <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-white text-2xl font-bold rotate-3" style={{ background: pack.color }}>
            {pack.id}
          </div>
          <div>
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#9a9a9a] block mb-1 font-['Montserrat']">Pack Détails</span>
            <h4 className="text-[15px] font-bold uppercase font-['Petrov_Sans'] leading-tight">{pack.name}</h4>
          </div>
        </div>
        <ul className="space-y-4 my-8">
          {pack.benefits.slice(0, 7).map((benefit, i) => (
            <li key={i} className="flex items-start gap-3 text-[13px] leading-relaxed font-['Montserrat'] font-medium text-[#444]">
              <span className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0" style={{ background: pack.color }}></span>
              {benefit}
            </li>
          ))}
        </ul>
        <button
          onClick={(e) => { e.stopPropagation(); onSelect(pack.name); }}
          className="w-full py-5 rounded-2xl text-white text-[12px] font-bold uppercase tracking-widest transition-all hover:scale-105 shadow-lg font-['Petrov_Sans']"
          style={{ background: pack.color }}
        >
          Sélectionner ce pack
        </button>
      </div>
    </div>
  );
};
