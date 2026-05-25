import React from "react";

interface QuantitySelectorProps {
  quantity: number;
  onIncrease: () => void;
  onDecrease: () => void;
}

export default function QuantitySelector({ quantity, onIncrease, onDecrease }: QuantitySelectorProps) {
  return (
    <div className="bg-white rounded-[24px] border border-[#e8e4de] p-8 shadow-sm flex flex-col justify-between">
      <div className="flex items-center gap-3 text-[15px] font-bold mb-6">
        <span className="w-6 h-6 rounded-full bg-[#1a1a1a] text-white text-[10px] flex items-center justify-center flex-shrink-0">
          {quantity}
        </span>
        Quantité
      </div>
      <div className="flex flex-col items-center gap-4">
        <div className="flex items-center gap-4 bg-[#f9f7f4] p-2 rounded-2xl border border-[#e8e4de]">
          <button
            type="button"
            onClick={onDecrease}
            className="w-10 h-10 rounded-[12px] bg-white text-[18px] flex items-center justify-center hover:bg-[#1a1a1a] hover:text-white transition-all shadow-sm active:scale-90"
          >
            −
          </button>
          <span className="text-[24px] min-w-[30px] text-center font-serif">
            {quantity}
          </span>
          <button
            type="button"
            onClick={onIncrease}
            className="w-10 h-10 rounded-[12px] bg-white text-[18px] flex items-center justify-center hover:bg-[#1a1a1a] hover:text-white transition-all shadow-sm active:scale-90"
          >
            +
          </button>
        </div>
        <span className="text-[11px] font-bold uppercase tracking-widest text-[#aaa]">
          Place(s)
        </span>
      </div>
    </div>
  );
}
