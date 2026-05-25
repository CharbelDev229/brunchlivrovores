import React from "react";
import Image from "next/image";
import { UseFormReturn, Controller } from "react-hook-form";
import type { PartnerFormValues, Pack } from "../types";
import PhoneInput from 'react-phone-number-input';
import 'react-phone-number-input/style.css';
import partenaireSvg from '@/assets/partenaire.svg';

interface PartnerFormProps {
  form: UseFormReturn<PartnerFormValues>;
  onSubmit: (e?: React.BaseSyntheticEvent) => Promise<void>;
  isSubmitting: boolean;
  packs: Pack[];
}

// ─── Illustration supprimée (importée depuis les assets) ─────────

// ─── Field wrapper ─────────────────────────────────────────────────────────
const Field = ({
  label,
  error,
  children,
  full = false,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
  full?: boolean;
}) => (
  <div className={`flex flex-col gap-1.5 ${full ? "md:col-span-2" : ""}`}>
    <label className="text-[10.5px] font-medium uppercase tracking-[0.1em] text-[#9ca3af] pl-0.5 font-['Montserrat']">
      {label}
    </label>
    {children}
    {error && <p className="text-red-500 text-xs pl-0.5 font-['Montserrat']">{error}</p>}
  </div>
);

const inputClass =
  "w-full px-3.5 py-[11px] rounded-xl border border-[#e5e7eb] bg-[#f9fafb] text-[14px] text-[#111827] font-semibold placeholder-[#9ca3af] outline-none transition-all duration-200 font-['Montserrat'] focus:border-[#17a34a] focus:bg-white focus:ring-2 focus:ring-[#17a34a]/10";

// ─── Main component ────────────────────────────────────────────────────────
export const PartnerForm = ({ form, onSubmit, isSubmitting, packs }: PartnerFormProps) => {
  const {
    register,
    formState: { errors },
  } = form;

  return (
    <section
      className="grid grid-cols-1 md:grid-cols-2 rounded-3xl overflow-hidden border border-[#e5e7eb]"
      style={{ minHeight: 620 }}
    >
      {/* ── LEFT: Visual panel ── */}
      <div
        className="relative flex flex-col justify-end p-10 overflow-hidden"
        style={{ background: "#0f1c13" }}
      >
        {/* Ambient glow */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse at 60% 30%, #17a34a18 0%, transparent 65%)",
          }}
        />

        {/* Live badge */}
        <div className="absolute top-8 left-10 flex items-center gap-2 z-10">
          <span
            className="w-2 h-2 rounded-full bg-[#17a34a]"
            style={{ boxShadow: "0 0 0 4px #17a34a30" }}
          />
          <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#17a34a] font-['Montserrat']">
            Partenariat
          </span>
        </div>

        {/* Illustration — centered and pushed up */}
        <div className="absolute inset-0 flex items-center justify-center z-0 pointer-events-none opacity-80 mix-blend-screen mix-blend-plus-lighter pb-20">
          <Image 
            src={partenaireSvg} 
            alt="Illustration Partenariat" 
            className="w-[90%] max-w-[340px] h-auto object-contain transform -translate-y-10 filter saturate-150"
          />
        </div>

        {/* Bottom copy */}
        <div className="relative z-10">
          <h2
            className="text-[28px] md:text-[32px] font-bold text-white leading-snug mb-3"
            style={{ fontFamily: "'Petrov Sans', sans-serif" }}
          >
            Bâtissons une humanité
            <br />
            <em className="not-italic text-[#4ade80]">épanouie</em>
          </h2>
          <p className="text-[13px] text-[#9ca3af] leading-relaxed mb-7 max-w-[260px] font-['Montserrat'] font-light">
            Un partenariat fondé sur la confiance mutuelle, la croissance
            partagée et des ambitions communes.
          </p>

          {/* Stats */}
          <div className="flex items-center gap-5 font-['Petrov Sans', sans-serif]">
            {[
              { n: "50+", l: "Partenaires" },
              { n: "100%", l: "Satisfaction" },
              { n: "5 ans", l: "d'expérience" },
            ].map((s, i) => (
              <React.Fragment key={s.l}>
                {i > 0 && <div className="w-px self-stretch bg-[#374151]" />}
                <div className="flex flex-col gap-0.5">
                  <span
                    className="text-[20px] font-bold text-white"
                    style={{ fontFamily: "'Petrov Sans', sans-serif" }}
                  >
                    {s.n}
                  </span>
                  <span className="text-[10px] uppercase tracking-[0.08em] text-[#6b7280] font-['Montserat']">
                    {s.l}
                  </span>
                </div>
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>

      {/* ── RIGHT: Form panel ── */}
      <div className="flex flex-col justify-center px-10 py-12 bg-white">
        <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#17a34a] mb-2 font-['Montserrat']">
          Rejoignez-nous
        </p>
        <h3
          className="text-[26px] font-bold text-[#111827] leading-tight mb-1.5 font-['Petrov_Sans']"

        >
          Devenez partenaire
        </h3>
        <p className="text-[13px] text-[#6b7280] leading-relaxed mb-8 font-['Montserrat']">
          Notre équipe vous contactera sous 48h pour finaliser votre engagement.
        </p>

        <form onSubmit={onSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Field label="Nom de la structure" error={errors.structureName?.message}>
            <input
              {...register("structureName")}
              className={inputClass}
              placeholder="Entreprise X"
            />
          </Field>

          <Field label="Personne à contacter" error={errors.contactName?.message}>
            <input
              {...register("contactName")}
              className={inputClass}
              placeholder="Nom complet"
            />
          </Field>

          <Field label="Email professionnel" error={errors.email?.message}>
            <input
              {...register("email")}
              type="email"
              className={inputClass}
              placeholder="contact@domaine.com"
            />
          </Field>

          <Field label="Téléphone (WhatsApp)" error={errors.phone?.message}>
            <Controller
              name="phone"
              control={form.control}
              render={({ field }) => (
                <PhoneInput
                  {...field}
                  placeholder="+229 ..."
                  defaultCountry="BJ"
                  international
                  withCountryCallingCode
                  className="custom-phone-input"
                />
              )}
            />
          </Field>

          <Field label="Pack de partenariat" error={errors.packName?.message} full>
            <select
              {...register("packName")}
              className={`${inputClass} appearance-none cursor-pointer`}
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' fill='none'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%236b7280' stroke-width='1.5' stroke-linecap='round'/%3E%3C/svg%3E")`,
                backgroundRepeat: "no-repeat",
                backgroundPosition: "right 14px center",
                paddingRight: 40,
              }}
            >
              <option value="">Sélectionnez une formule...</option>
              {packs.map((p) => (
                <option key={p.id} value={p.name}>
                  {p.name}
                </option>
              ))}
              <option value="AUTRE">Autre proposition</option>
            </select>
          </Field>

          <Field label="Message (optionnel)" full>
            <textarea
              {...register("message")}
              rows={3}
              className={`${inputClass} resize-none leading-relaxed`}
              placeholder="Partagez vos attentes ou questions..."
            />
          </Field>

          {/* Submit */}
          <div className="md:col-span-2 flex flex-col gap-3 pt-1">
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-[13px] rounded-xl bg-[#111827] text-white text-[13px] font-medium uppercase tracking-[0.12em] border-none cursor-pointer transition-all duration-200 font-['DM_Sans'] hover:bg-[#17a34a] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? "Envoi en cours…" : "Envoyer ma demande →"}
            </button>

            <p className="text-center text-[12px] text-black font-['Montserrat']">
            Données confidentielles — Réponse garantie sous 48h
            </p>
          </div>
        </form>
      </div>
      <style jsx global>{`
        .custom-phone-input {
          display: flex;
          align-items: center;
          width: 100%;
          padding: 1px 13px;
          border-radius: 0.75rem;
          border: 1px solid #e5e7eb;
          background-color: #f9fafb;
          transition: all 0.2s;
        }
        .custom-phone-input:focus-within {
          border-color: #17a34a;
          background-color: white;
          box-shadow: 0 0 0 2px rgba(23, 163, 74, 0.1);
        }
        .custom-phone-input .PhoneInputInput {
          width: 100%;
          padding: 10px 0;
          border: none;
          background: transparent;
          font-size: 14px;
          color: #111827;
          outline: none;
          font-family: 'DM Sans', sans-serif;
        }
        .custom-phone-input .PhoneInputCountry {
          margin-right: 12px;
          display: flex;
          align-items: center;
        }
        .custom-phone-input .PhoneInputCountrySelectArrow {
          margin-left: 6px;
          opacity: 0.5;
        }
      `}</style>
    </section>
  );
};