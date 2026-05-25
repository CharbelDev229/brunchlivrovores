"use client";

import React from "react";
import { Controller } from "react-hook-form";
import PhoneInput from "react-phone-number-input";
import "react-phone-number-input/style.css";
import { useContactForm } from "./useContactForm";

interface FieldProps {
  label: string;
  error?: string;
  children: React.ReactNode;
  full?: boolean;
}

const Field = ({ label, error, children, full = false }: FieldProps) => (
  <div className={`flex flex-col gap-1.5 ${full ? "md:col-span-2" : ""}`}>
    <label className="text-[10.5px] font-medium uppercase tracking-[0.15em] text-[#9ca3af] pl-0.5 font-['Montserrat']">
      {label}
    </label>
    {children}
    {error && <p className="text-red-500 text-xs pl-0.5 font-['Montserrat']">{error}</p>}
  </div>
);

const inputClass =
  "w-full px-3.5 py-[11px] rounded-xl border border-[#e5e7eb] bg-[#f9fafb] text-[14px] text-[#111827] font-semibold placeholder-[#9ca3af] outline-none transition-all duration-200 font-['Montserrat'] focus:border-[#17a34a] focus:bg-white focus:ring-2 focus:ring-[#17a34a]/10";

export const ContactForm = () => {
  const { form, isSubmitting, onSubmit } = useContactForm();
  const {
    register,
    formState: { errors },
  } = form;

  return (
    <div className="bg-white rounded-3xl border border-[#e5e7eb] p-8 md:p-12 shadow-sm">
      <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#17a34a] mb-2 font-['Montserrat']">
        Écrivez-nous
      </p>
      <h3 className="text-[26px] font-bold text-[#111827] leading-tight mb-1.5 font-['Petrov_Sans']">
        Envoyer un message
      </h3>
      <p className="text-[13px] text-[#6b7280] leading-relaxed mb-8 font-['Montserrat']">
        Une question ou une suggestion ? Remplissez ce formulaire et notre équipe vous répondra sous peu.
      </p>

      <form onSubmit={onSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <Field label="Nom complet" error={errors.name?.message}>
          <input
            {...register("name")}
            className={inputClass}
            placeholder="Jean Dupont"
          />
        </Field>

        <Field label="Adresse email" error={errors.email?.message}>
          <input
            {...register("email")}
            type="email"
            className={inputClass}
            placeholder="jean.dupont@exemple.com"
          />
        </Field>

        <Field label="Téléphone (Optionnel)" error={errors.phone?.message}>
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

        <Field label="Sujet" error={errors.subject?.message}>
          <input
            {...register("subject")}
            className={inputClass}
            placeholder="Demande de renseignements..."
          />
        </Field>

        <Field label="Votre message" error={errors.message?.message} full>
          <textarea
            {...register("message")}
            rows={5}
            className={`${inputClass} resize-none leading-relaxed`}
            placeholder="Expliquez en quelques lignes l'objet de votre message..."
          />
        </Field>

        <div className="md:col-span-2 flex flex-col gap-3 pt-2">
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-[13px] rounded-xl bg-[#111827] text-white text-[13px] font-medium uppercase tracking-[0.12em] border-none cursor-pointer transition-all duration-200 font-['Petrov_Sans',_sans-serif] hover:bg-[#17a34a] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? "Envoi en cours…" : "Envoyer le message →"}
          </button>
          
          <p className="text-center text-[12px] text-gray-400 font-['Montserrat']">
            Les informations soumises servent uniquement à répondre à votre demande.
          </p>
        </div>
      </form>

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
          font-family: 'Montserrat', sans-serif;
          font-weight: 600;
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
    </div>
  );
};
