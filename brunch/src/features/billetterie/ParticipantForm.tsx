"use client";

import React from "react";
import { useFormContext, Controller } from "react-hook-form";
import PhoneInput from "react-phone-number-input";
import "react-phone-number-input/style.css";
import { ParticipantData } from "@/hooks/useParticipantForm";

export default function ParticipantForm() {
  const {
    register,
    control,
    formState: { errors },
  } = useFormContext<ParticipantData>();

  const fields = [
    {
      name: "firstName",
      label: "Prénom",
      placeholder: "Ex : Jean",
      type: "text",
    },
    {
      name: "lastName",
      label: "Nom",
      placeholder: "Ex : DOE",
      type: "text",
    },
    {
      name: "email",
      label: "Email",
      placeholder: "Jonh.Doe@example.com",
      type: "email",
    },
  ] as const;

  return (
    <div className="bg-white rounded-[24px] border border-[#e8e4de] p-8 shadow-sm">
      <div className="flex items-center gap-3 text-[15px] font-bold mb-8 font-['Montserrat']">
        <span className="w-6 h-6 rounded-full bg-[#1a1a1a] text-white text-[14px] font-['Montserrat'] flex items-center justify-center flex-shrink-0">
          1
        </span>
        Vos informations
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {fields.map(({ name, label, placeholder, type }) => (
          <div key={name}>
            <label className="text-[14px] font-medium text-gray-500 mb-2 font-['Montserrat'] block"
              htmlFor={name}
            >
              {label}
              <span className="text-red-500 ml-0.5">*</span>
            </label>
            <input
              type={type}
              id={name}
              placeholder={placeholder}
              {...register(name)}
              className={`w-full px-4 py-3 rounded-[12px] border ${
                errors[name] ? "border-red-500 focus:border-red-500 focus:ring-red-500/10" : "border-[#e2ddd7] focus:border-[#17A34A] focus:ring-[#17A34A]/5"
              } text-[14px] text-[#1a1a1a] outline-none focus:ring-4 transition-all placeholder:text-[#ccc]`}
            />
            {errors[name] && (
              <p className="text-red-500 text-[11px] mt-1.5 font-medium">{errors[name]?.message as string}</p>
            )}
          </div>
        ))}

        {/* Phone Field */}
        <div>
          <label
            className="text-[14px] font-medium text-gray-500 mb-2 font-['Montserrat'] block"
            htmlFor="phone"
          >
            Téléphone
            <span className="text-red-500 ml-0.5">*</span>
          </label>
          <Controller
            name="phone"
            control={control}
            render={({ field }) => (
              <PhoneInput
                id="phone"
                international
                defaultCountry="BJ"
                placeholder="Ex: 01 23 45 67"
                value={field.value}
                onChange={field.onChange}
                className={`w-full px-4 py-3 rounded-[12px] border ${
                  errors.phone ? "border-red-500 focus-within:border-red-500 focus-within:ring-red-500/10" : "border-[#e2ddd7] focus-within:border-[#17A34A] focus-within:ring-[#17A34A]/5"
                } text-[14px] outline-none focus-within:ring-4 transition-all bg-white phone-input-custom`}
              />
            )}
          />
          {errors.phone && (
            <p className="text-red-500 text-[11px] mt-1.5 font-medium">{errors.phone.message}</p>
          )}
        </div>
      </div>
    </div>
  );
}
