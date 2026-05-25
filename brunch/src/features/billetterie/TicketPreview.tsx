import React from "react";
import Link from "next/link";
import { QRCodeCanvas } from "qrcode.react";
import Barcode from "react-barcode";
import { shortName, fmt } from "@/features/billetterie/constants";
import type { ThemeConfig } from "@/types/billetterie";
import LogoBrunch from "@/assets/Brunch_Reduit.png";

// ── Types ──────────────────────────────────────────────────
interface TicketPreviewProps {
  ticketRef:         (el: HTMLDivElement | null) => void;
  theme:             ThemeConfig;
  currentTicketName: string;
  unitPrice:         number;
  selectedId:        string;
  qrValue:           string;
  ticketNumber?:     string;
}

// ── Séparateur dentelé — trous SVG réels ──────────────────
/**
 * Recréation fidèle d'une perforation de billet :
 * demi-cercles découpés en haut et en bas + ligne pointillée centrale.
 * Les demi-cercles sont rendus en SVG pour un antialiasing parfait
 * et une compatibilité totale avec html-to-image.
 */
const TicketSeparator = ({ bgColor = "#f9f7f4" }: { bgColor?: string }) => (
  <div
    className="relative flex flex-col items-center justify-between"
    style={{ width: 24, flexShrink: 0 }}
  >
    {/* Demi-cercle haut */}
    <svg width="24" height="12" viewBox="0 0 24 12" style={{ display: "block", flexShrink: 0 }}>
      <path d="M0,0 A12,12 0 0,0 24,0" fill={bgColor} />
    </svg>

    {/* Ligne pointillée centrale */}
    <div
      className="absolute top-0 bottom-0"
      style={{
        left: "50%",
        width: 0,
        borderLeft: "2px dashed rgba(0,0,0,0.12)",
        transform: "translateX(-50%)",
      }}
    />

    {/* Demi-cercle bas */}
    <svg width="24" height="12" viewBox="0 0 24 12" style={{ display: "block", flexShrink: 0 }}>
      <path d="M0,12 A12,12 0 0,1 24,12" fill={bgColor} />
    </svg>
  </div>
);

// ── Composant principal ───────────────────────────────────
export default function TicketPreview({
  ticketRef,
  theme,
  currentTicketName,
  unitPrice,
  selectedId,
  qrValue,
  ticketNumber,
}: TicketPreviewProps) {
  // Valeur du barcode : numéro de ticket ou fallback lisible
  const barcodeValue = ticketNumber ?? "SXM-2026";

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-9 pb-12">
      {/* En-tête section */}
      <div className="flex items-center justify-between mb-8">
        <p className="text-[14px] font-bold tracking-[.15em] uppercase text-[#aaa]">
          Aperçu de votre ticket
        </p>
        <div className="h-px flex-1 bg-[#e8e4de] ml-6" />
      </div>

      {/* Conteneur responsive — scale sur petits écrans */}
      <div className="flex justify-center w-full">
        <div className="relative w-full max-w-[640px] flex justify-center h-[99px] sm:h-[176px] md:h-[220px]">
          <div className="absolute top-0 origin-top scale-[0.45] sm:scale-[0.8] md:scale-100 transition-transform duration-300">

            {/* ── Billet complet ──────────────────────── */}
            <div
              ref={ticketRef}
              className="flex rounded-[24px] overflow-hidden bg-white"
              style={{ width: 640, height: 220, position: "relative" }}
            >

              {/* ── Corps principal ─────────────────────── */}
              <div
                className="flex-1 rounded-l-[24px] flex flex-col justify-between relative overflow-hidden"
                style={{ background: theme.main }}
              >
                {/* Barre d'accent gauche */}
                <div
                  className="absolute left-0 top-0 bottom-0 w-3 rounded-l-[24px]"
                  style={{ background: theme.accent }}
                />

                <div className="p-8 pl-10 flex flex-col justify-between h-full">
                  {/* Ligne du haut */}
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="text-[10px] font-bold tracking-[.25em] uppercase opacity-40 mb-[6px] text-[#1a1a1a]">
                        Association SƆ́ XÁ MÌ présente
                      </div>
                      {/*
                       * eslint-disable-next-line @next/next/no-img-element
                       * <img> natif OBLIGATOIRE : html-to-image ne peut pas sérialiser
                       * les URLs /_next/image → logo blanc dans le PNG téléchargé.
                       */}
                      <Link href="/" className="flex items-center relative z-50 group">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={LogoBrunch.src}
                          alt="Brunch des Livrovores"
                          className="w-32 md:w-52 h-auto object-contain transition-transform duration-500 group-hover:scale-105"
                        />
                      </Link>
                      <div className="text-[11px] font-medium tracking-tight opacity-50 mt-[4px] text-[#1a1a1a]">
                        3ème Édition — Cotonou, Bénin
                      </div>
                    </div>

                    {/* Prix */}
                    <div className="text-right">
                      <div
                        className="text-[10px] font-bold tracking-[.2em] uppercase mb-[6px]"
                        style={{ color: theme.priceLabel }}
                      >
                        Tarif
                      </div>
                      <div className="text-[24px] font-bold text-[#1a1a1a] font-mono">
                        {fmt(unitPrice)}
                      </div>
                      <div className="text-[11px] font-bold text-[#1a1a1a] opacity-30">
                        FCFA
                      </div>
                    </div>
                  </div>

                  {/* Ligne du bas */}
                  <div className="flex justify-between items-end">
                    <div className="flex gap-8">
                      {[
                        { key: "Date",   val: "26 Juil. 2026" },
                        { key: "Heure",  val: "10:00"         },
                        { key: "Ticket", val: currentTicketName || shortName[selectedId] || selectedId },
                      ].map(({ key, val }) => (
                        <div key={key}>
                          <div className="text-[9px] font-bold tracking-[.2em] uppercase opacity-30 text-[#1a1a1a] mb-[4px]">
                            {key}
                          </div>
                          <div className="text-[13px] font-bold text-[#1a1a1a]">{val}</div>
                        </div>
                      ))}
                    </div>
                    <div className="text-[10px] opacity-25 tracking-[.1em] text-[#1a1a1a] font-mono">
                      {ticketNumber ? `TICKET ${ticketNumber}` : "REF: SXM-260726-ORD"}
                    </div>
                  </div>
                </div>
              </div>

              {/* ── Séparateur dentelé SVG ──────────────── */}
              <TicketSeparator bgColor="#f9f7f4" />

              {/* ── Stub (souche) ────────────────────────── */}
              <div
                className="rounded-r-[24px] relative overflow-hidden"
                style={{
                  width: 140,
                  background: theme.stub,
                  padding: "20px 16px",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "flex-end",
                  justifyContent: "space-between",
                }}
              >
                {/* Texte vertical */}
                <div
                  className="absolute text-[9px] font-bold tracking-[.3em] uppercase opacity-25 text-[#1a1a1a] whitespace-nowrap"
                  style={{
                    writingMode: "vertical-rl",
                    left: 3,
                  }}
                >
                  LES LIVROVORES 2026
                </div>

                {/* QR Code */}
                <div className="bg-white p-1.5 rounded-lg shadow-sm">
                  <QRCodeCanvas
                    value={qrValue || "placeholder"}
                    size={60}
                    level="H"
                    includeMargin={false}
                    fgColor="#1a1a1a"
                  />
                </div>

                {/* ── Barcode react-barcode ─────────────── */}
                <div style={{ transform: "rotate(90deg)", transformOrigin: "start", marginRight: 15 }}>
                  <Barcode
                    value={barcodeValue}
                    format="CODE128"
                    width={1}
                    height={28}
                    displayValue={false}
                    background="transparent"
                    lineColor="#000"
                    margin={0}
                  />
                </div>

                {/* Type de ticket */}
                <div className="text-[11px] font-bold text-right opacity-60 text-[#1a1a1a] uppercase tracking-widest">
                  {currentTicketName || shortName[selectedId] || selectedId}
                </div>

                <div className="text-[10px] opacity-30 text-right text-[#1a1a1a] font-mono">
                  SXM · 26.07.26
                  <br />
                  COTONOU
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
