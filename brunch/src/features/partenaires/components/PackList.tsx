import React from "react";
import { Pack } from "../../../types";
import { PackCard } from "./PackCard";

interface PackListProps {
  packs: Pack[];
  activePack: number | null;
  setActivePack: (index: number | null) => void;
  onSelect: (name: string) => void;
}

export const PackList = ({ packs, activePack, setActivePack, onSelect }: PackListProps) => {
  return (
    <div className="relative border-t border-[#eee]" onMouseLeave={() => setActivePack(null)}>
      {packs.map((pack, index) => (
        <div
          key={pack.id}
          onMouseEnter={() => setActivePack(index)}
          onClick={() => onSelect(pack.name)}
          className={`
            group relative flex flex-col md:flex-row items-center justify-between py-10 px-4 md:px-8 transition-all duration-500 cursor-pointer border-b border-[#eee]
            ${activePack === index ? 'bg-[#1a1a1a] text-white shadow-2xl z-[50]' : 'bg-transparent text-[#1a1a1a] hover:bg-[#f9f9f9]'}
          `}
        >
          <div className="flex items-center gap-12 flex-1">
            <span className={`text-[16px] font-bold ${activePack === index ? 'text-white/40' : 'text-[#9a9a9a]'}`}>
              {pack.id}
            </span>
            <div className="max-w-md">
              <h3 className="text-[20px] md:text-[24px] font-bold font-['Petrov_Sans'] uppercase leading-tight">
                PARTENAIRE <span style={{ color: activePack === index ? 'white' : pack.color }}>{pack.name.replace('PARTENAIRE ', '')}</span>
              </h3>
              {activePack === index && (
                <p className="mt-4 text-[14px] text-white/60 font-['Montserrat'] leading-relaxed animate-in fade-in slide-in-from-left-4 duration-500">
                  {pack.quote}
                </p>
              )}
            </div>
          </div>

          <div className="flex items-center gap-12 mt-6 md:mt-0 relative z-10">
            <div className={`text-[18px] font-bold font-['Petrov_Sans'] ${activePack === index ? 'text-white' : 'text-[#1a1a1a]'}`}>
              {pack.price}
            </div>
            <div className={`
              w-14 h-14 rounded-full flex items-center justify-center transition-all duration-500
              ${activePack === index ? 'bg-[#17A34A] text-white rotate-45 shadow-[0_0_20px_rgba(23,163,74,0.4)]' : 'bg-[#f0f0f0] text-[#1a1a1a]'}
            `}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="12" y1="5" x2="12" y2="19"></line>
                <line x1="5" y1="12" x2="19" y2="12"></line>
              </svg>
            </div>
          </div>

          {activePack === index && <PackCard pack={pack} onSelect={onSelect} />}
        </div>
      ))}
    </div>
  );
};
