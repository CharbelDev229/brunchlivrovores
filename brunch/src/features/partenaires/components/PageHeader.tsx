import React from "react";

export const PageHeader = () => {
  return (
    <div className="flex flex-col md:flex-row md:items-start justify-between gap-8 mb-24 animate-in fade-in slide-in-from-top-4 duration-700">
      <div className="max-w-2xl">
        <h2 className="text-[14px] font-bold tracking-[0.2em] text-[#9a9a9a] uppercase mb-4 font-['Montserrat']">
          Partenariats
        </h2>
        <h1 className="text-[44px] md:text-[64px] font-bold leading-[1.05] text-[#1a1a1a] font-['Petrov_Sans'] uppercase tracking-tight">
          Signez un pacte avec la <span className="text-brunch-green">postérité</span>
        </h1>
      </div>
      <div className="max-w-sm pt-12">
        <p className="text-[16px] text-black font-['Montserrat'] font-medium leading-relaxed">
          Offrez à la jeunesse l’épanouissement qu'elle mérite. Prêtez-nous votre signature pour signer cette histoire qui se veut immortelle.
        </p>
      </div>
    </div>
  );
};
