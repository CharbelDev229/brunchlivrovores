import React from "react";
import Image from "next/image";
import bgPattern from "@/assets/66813836_flat_seamless_arabic_geometric_ornament_outline_pattern.svg";
import heroImage from "@/assets/images/TicketHero.jpg";
import Envol from "@/assets/icons/envol.svg"

export default function BilletterieHero() {
  return (
    <section className="bg-white border-b border-[#e8e4de] px-9 pt-32 pb-24 relative overflow-hidden min-h-[60vh] flex items-center">
      {/* Background Pattern */}
      <div
        className="absolute inset-0 z-0 opacity-[0.08] pointer-events-none"
        style={{
          backgroundImage: `url(${bgPattern.src})`,
          backgroundSize: "600px",
          backgroundRepeat: "repeat",
        }}
      ></div>


      <div className="max-w-7xl mx-auto w-full flex flex-col lg:flex-row items-center justify-between gap-16 relative z-10">
        <div className="w-full lg:w-1/2">
          <div className="relative inline-block">
          <Image 
            src={Envol} 
            alt="Envol icon" 
            className="absolute top-0 right-0 w-16 md:w-24 h-auto object-contain"
          />
          <h1 className="text-3xl md:text-7xl leading-[1.05] font-normal mb-8 font-['Petrov_Sans'] text-brunch-dark">
            Réservez votre place pour
<br />
            <span className="text-brunch-green">
              L&apos;Expérience Brunch
            </span>
          </h1>
        </div>


          <p className="text-[18px] font-normal text-[#666] leading-relaxed max-w-[520px] mb-12 font-['Montserrat']">
            Un voyage entre saveurs locales, découvertes d&apos;auteurs et
            leadership transformationnel. Rejoignez-nous pour une expérience
            sensorielle et intellectuelle unique.
          </p>

          {/* Image Mobile - Affichée uniquement sur mobile */}
          <div className="block md:hidden w-full h-[300px] relative mb-12">
            <div 
              className="absolute inset-0 overflow-hidden" 
              style={{ 
                borderTopLeftRadius: '30%', 
                borderTopRightRadius: '70%', 
                borderBottomLeftRadius: '80%', 
                borderBottomRightRadius: '40%',
                transform: 'rotate(-2deg)' 
              }}
            >
              <Image
                src={heroImage}
                alt="Expérience Brunch"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>

          <div className="flex gap-10 animate-fade-in">
            {[
              { label: "Date", value: "26 Juillet" },
              { label: "Lieu", value: "Cotonou" },
              { label: "Format", value: "Brunch" },
            ].map(({ label, value }) => (
              <div key={label} className="group">
                <span className="block text-[13px] font-bold tracking-[.2em] uppercase text-[#ccc] group-hover:text-[#17A34A] transition-colors mb-1 font-['Montserrat']">
                  {label}
                </span>
                <span className="text-[20px] font-bold text-[#1a1a1a] font-['Petrov_Sans']">
                  {value}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Right side Image / Organic Shape */}
        <div className="w-full lg:w-1/2 relative h-[500px] hidden md:block">
           <div 
             className="absolute inset-0 overflow-hidden" 
             style={{ 
               borderTopLeftRadius: '30%', 
               borderTopRightRadius: '70%', 
               borderBottomLeftRadius: '80%', 
               borderBottomRightRadius: '40%',
               transform: 'rotate(-2deg)' 
             }}
           >
            <Image
              src={heroImage}
              alt="Expérience Brunch"
              fill
              className="object-cover transition-transform duration-700 hover:scale-110"
              priority
            />
          </div>
          
          {/* Floating badge */}
          {/* <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-white rounded-full shadow-2xl flex items-center justify-center z-20 border border-brunch-green/10 animate-float">
            <div className="text-center">
              <span className="block text-3xl font-black text-brunch-green font-['Petrov_Sans']">3è</span>
              <span className="block text-[10px] font-bold text-brunch-dark uppercase tracking-widest">Édition</span>
            </div>
          </div> */}
        </div>
      </div>
    </section>
  );
}
