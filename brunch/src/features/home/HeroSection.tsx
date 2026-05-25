"use client";

import Image from "next/image";
import Link from "next/link";
import CountdownTimer from "@/components/CountdownTimer";
import { TicketIcon } from "@/utils/svg";
import bgPattern from "@/assets/66813836_flat_seamless_arabic_geometric_ornament_outline_pattern.svg";
import heroBg from "@/assets/images/hero-brunch.jpg";

import useSiteContent from "@/hooks/useSiteContent";

export default function HeroSection() {
  const { content, loading } = useSiteContent();
  const hero = content?.hero;

  return (
    <section className="relative min-h-screen bg-brunch-cream overflow-hidden flex items-center">
      {/* Background Pattern SVG */}
      <div
        className="absolute inset-0 z-0 opacity-[0.15] pointer-events-none"
        style={{
          backgroundImage: `url(${bgPattern.src})`,
          backgroundSize: '600px',
          backgroundRepeat: 'repeat'
        }}
      ></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex flex-col lg:flex-row relative z-10">
        {/* Left Content */}
        <div className="w-full lg:w-1/2 pt-20 pb-16 lg:py-24 pr-0 lg:pr-12 relative z-20">
          <h1 className="font-['Petrov_Sans'] text-5xl md:text-6xl font-regular lg:text-7xl text-brunch-green mb-6 leading-[1.1] animate-slide-up" style={{ animationDelay: '0.1s' }}>
            {hero?.title || "Écrire l'avenir"}
          </h1>

          <p className="text-lg font-['Montserrat'] text-brunch-dark max-w-lg mb-8 leading-relaxed animate-slide-up" style={{ animationDelay: '0.2s' }}>
            {hero?.description || "Osez une expérience culturelle où la littérature devient le levier de votre bien-être, de votre épanouissement et du changement social."}
          </p>

          {/* Image Mobile - visible uniquement sur petits écrans */}
          <div className="lg:hidden w-full h-[350px] relative mb-10 overflow-hidden animate-slide-up" style={{ animationDelay: '0.25s', borderRadius: '80% 40% 100% 60%' }}>
            <Image
              src={heroBg}
              alt="Background Culturel"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
              priority
            />
          </div>

          <div className="mb-10 animate-slide-up" style={{ animationDelay: '0.3s' }}>
            <div className="[&_.glass-dark]:bg-white [&_.glass-dark]:border-brunch-green/20 [&_.glass-dark]:shadow-card [&_.text-brunch-gold]:text-brunch-green [&_.text-brunch-cream\/60]:text-brunch-muted">
              <CountdownTimer />
            </div>
          </div>

          <div className="flex flex-wrap gap-4 justify-center lg:justify-start animate-slide-up" style={{ animationDelay: '0.4s' }}>
            <Link
              href="/billetterie"
              className="group relative inline-flex items-center justify-center px-8 py-4 rounded-2xl bg-brunch-green font-['Petrov_Sans'] text-white font-regular text-lg tracking-wider uppercase transition-all duration-300 hover:scale-105 hover:shadow-[0_15px_30px_rgba(23,163,74,0.3)] overflow-hidden"
            >
              <span className="relative z-10 flex items-center justify-center gap-4">
                <span>Réserver</span>
                <TicketIcon
                  className="w-5 h-5 flex items-center scale-[180%] fill-current"
                />
              </span>
            </Link>

            <Link href="/contact" className="btn-outline font-['Petrov_Sans'] font-regular text-lg px-8 py-4 bg-white rounded-2xl inline-flex items-center justify-center tracking-wider uppercase hover:bg-brunch-yellow hover:border-brunch-yellow hover:text-brunch-dark">
              Nous contacter
            </Link>
          </div>
        </div>
      </div>

      {/* Right Content / Organic Blob Shape */}
      <div className="absolute top-0 right-0 w-[55%] h-full hidden lg:block z-0 overflow-hidden">
        <div className="absolute inset-0 overflow-hidden" style={{ borderTopLeftRadius: '100%', borderBottomLeftRadius: '60%', transform: 'scale(1.2) translateX(10%)' }}>
          <Image
            src={heroBg}
            alt="Background Culturel"
            fill
            sizes="55vw"
            className="object-cover"
            priority
          />
        </div>

        <div className="absolute top-1/2 right-[15%] -translate-y-1/2 w-[400px] h-[400px]">
          <div className="absolute -top-10 -left-10 w-32 h-32 bg-white rounded-full flex flex-col items-center justify-center animate-float z-20 shadow-xl border border-brunch-green/10">
            <div className="text-center leading-tight">
              <span className="block text-3xl font-black text-brunch-green">{hero?.edition || "3ème"}</span>
              <span className="block text-[10px] font-bold text-brunch-dark uppercase tracking-[0.2em] mb-1">Édition</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
