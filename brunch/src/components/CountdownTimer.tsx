"use client";

import { useState, useEffect } from "react";

const TARGET = new Date("2026-07-26T10:00:00");

function pad(n: number) {
  return String(n).padStart(2, "0");
}

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function getTimeLeft(): TimeLeft {
  const diff = TARGET.getTime() - Date.now();
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  return {
    days: Math.floor(diff / 86_400_000),
    hours: Math.floor((diff % 86_400_000) / 3_600_000),
    minutes: Math.floor((diff % 3_600_000) / 60_000),
    seconds: Math.floor((diff % 60_000) / 1_000),
  };
}

export default function CountdownTimer() {
  const [time, setTime] = useState<TimeLeft>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setTime(getTimeLeft());
    const id = setInterval(() => setTime(getTimeLeft()), 1_000);
    return () => clearInterval(id);
  }, []);

  const units = [
    { value: time.days, label: "Jours" },
    { value: time.hours, label: "Heures" },
    { value: time.minutes, label: "Min" },
    { value: time.seconds, label: "Sec" },
  ];

  if (!mounted) {
    // Placeholder pour éviter l'hydration mismatch
    return (
      <div className="flex gap-2 sm:gap-5 items-start justify-center lg:justify-start">
        {["Jours", "Heures", "Min", "Sec"].map((label, i) => (
          <div key={label} className="flex items-start gap-2 sm:gap-5">
            <div className="text-center">
              <div className="glass-dark rounded-2xl px-3 py-2 sm:px-6 sm:py-4 min-w-[58px] sm:min-w-[80px]">
                <span className="font-['Montserrat'] text-3xl sm:text-4xl font-bold block">
                  --
                </span>
              </div>
              <span className="text-[10px] sm:text-xs text-brunch-cream/60 mt-2 block uppercase tracking-[0.15em]">
                {label}
              </span>
            </div>
            {i < 3 && (
              <span className="text-brunch-gold font-bold text-xl sm:text-2xl pb-6 animate-pulse-slow">
                :
              </span>
            )}
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="flex gap-2 sm:gap-5 items-start justify-center lg:justify-start">
      {units.map(({ value, label }, i) => (
        <div key={label} className="flex items-center gap-2 sm:gap-5">
          <div className="text-center">
            <div
              className="glass-dark rounded-2xl px-3 py-2 sm:px-6 sm:py-4 min-w-[58px] sm:min-w-[80px]
                         "
            >
              <span
                key={value} // re-render animation on change
                className="font-['Montserrat'] text-2xl sm:text-3xl font-bold block tabular-nums animate-fade-in"
              >
                {pad(value)}
              </span>
            </div>
            <span className="text-[10px] sm:text-xs text-brunch-cream/60 mt-2 block uppercase tracking-[0.15em]">
              {label}
            </span>
          </div>
          {i < 3 && (
            <span className=" font-bold text-xl sm:text-2xl pb-6 animate-pulse-slow">
              :
            </span>
          )}
        </div>
      ))}
    </div>
  );
}
