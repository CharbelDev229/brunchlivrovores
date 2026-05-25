import React from "react";
import { Toaster } from "react-hot-toast";
import { ContactForm } from "./ContactForm";
import { Mail, MapPin, Clock } from "lucide-react";


export const ContactPage = () => {
  return (
<div 
      className="min-h-screen bg-brunch-cream pt-40 pb-24 font-sans antialiased bg-cover bg-center bg-no-repeat relative"
    >
      <Toaster position="top-center" />
      
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 relative z-10">
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-[14px] font-bold tracking-[0.2em] text-[#9a9a9a] uppercase mb-4 font-['Montserrat']">
            Contact 
          </h2>
          <h1 className="text-[44px] md:text-[64px] font-bold leading-[1.05] text-[#1a1a1a] font-['Petrov_Sans'] uppercase tracking-tight mb-6">
            Entrer en <span className="text-brunch-green"> contact </span>
          </h1>
          <p className="text-[16px] text-gray-600 font-['Montserrat'] font-medium leading-relaxed">
            Une question sur l&apos;événement, envie de devenir partenaire, ou simple suggestion ? N&apos;hésitez pas à nous écrire ou à utiliser nos coordonnées.
          </p>
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Info cards - 5 cols */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            
            {/* Card 1: Adresse */}
            <div className="bg-white/90 backdrop-blur-sm rounded-3xl border border-[#e5e7eb] p-8 shadow-sm flex items-start gap-5 transition-transform hover:translate-y-[-2px]">
              <div className="w-12 h-12 rounded-2xl bg-brunch-green/10 flex items-center justify-center text-brunch-green shrink-0">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-['Petrov_Sans'] font-bold text-[18px] text-brunch-dark mb-2 uppercase">Adresse physique</h3>
                <p className="font-['Montserrat'] text-[14px] text-gray-600 leading-relaxed">
                  Association SƆ́ XÁ MÌ
                  <br />
                  Cotonou, Bénin
                </p>
              </div>
            </div>

            {/* Card 2: Email */}
            <div className="bg-white/90 backdrop-blur-sm rounded-3xl border border-[#e5e7eb] p-8 shadow-sm flex items-start gap-5 transition-transform hover:translate-y-[-2px]">
              <div className="w-12 h-12 rounded-2xl bg-brunch-green/10 flex items-center justify-center text-brunch-green shrink-0">
                <Mail className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-['Petrov_Sans'] font-bold text-[18px] text-brunch-dark mb-2 uppercase">Email de contact</h3>
                <a 
                  href="mailto:contact@soxami.org" 
                  className="font-['Montserrat'] text-[14px] text-brunch-green hover:underline font-semibold"
                >
                  contact@soxami.org
                </a>
              </div>
            </div>

            {/* Card 3: Horaires */}
            <div className="bg-white/90 backdrop-blur-sm rounded-3xl border border-[#e5e7eb] p-8 shadow-sm flex items-start gap-5 transition-transform hover:translate-y-[-2px]">
              <div className="w-12 h-12 rounded-2xl bg-brunch-green/10 flex items-center justify-center text-brunch-green shrink-0">
                <Clock className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-['Petrov_Sans'] font-bold text-[18px] text-brunch-dark mb-2 uppercase">Heures de service</h3>
                <p className="font-['Montserrat'] text-[14px] text-gray-600 leading-relaxed">
                  Lundi au Vendredi : 9h00 — 18h00
                  <br />
                  Samedi : 9h00 — 13h00
                </p>
              </div>
            </div>

          </div>

          {/* Contact form - 7 cols */}
          <div className="lg:col-span-7 bg-white/40 backdrop-blur-xs rounded-3xl p-2">
            <ContactForm />
          </div>

        </div>
      </div>
    </div>
  );
};