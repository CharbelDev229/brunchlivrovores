"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import LogoBrunch from "@/assets/Brunch_Reduit.png";
import { TicketIcon } from "../utils/svg";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  return (
    <>
      <header className={`fixed left-0 right-0 z-50 flex justify-center transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] ${scrolled ? 'top-4 px-4' : 'top-0 px-0'}`}>

        {/* CONTAINER IMPOSANT */}
        <div className={`
          w-full 
          transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)]
          bg-white/95 backdrop-blur-2xl
          ${scrolled ? 'max-w-[1400px] rounded-[2.5rem] shadow-[0_20px_60px_-15px_rgba(0,0,0,0.1)] border border-black/5 py-4 px-6 md:px-10' : 'max-w-full rounded-none border-b border-black/5 shadow-sm py-6 px-6 lg:px-16'}
        `}>

          <div className="flex items-center justify-between">

            {/* LOGO */}
            <Link href="/" className="flex items-center relative z-50 group">
              <Image
                src={LogoBrunch}
                alt="Brunch des Livrovores"
                className="w-32 md:w-52 h-auto object-contain transition-transform duration-500 group-hover:scale-105"
                priority
              />
            </Link>

            {/* NAV LINKS DESKTOP */}
            <nav className="hidden lg:flex items-center gap-8">
              {[
                { href: "/", label: "Accueil" },
                { href: "/editions", label: "Éditions" },
                { href: "/jy-serai", label: "J'y serai" },
                { href: "/avis", label: "Avis" },
                { href: "/partenaires", label: "Partenaires" },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`
                    font-['Petrov_Sans',_sans-serif] text-[14px] font-bold tracking-wider uppercase
                    transition-all duration-300 hover:-translate-y-1 relative group
                    ${pathname === link.href ? 'text-brunch-green' : 'text-brunch-dark/70 hover:text-brunch-green'}
                  `}
                >
                  {link.label}
                  <span className={`absolute -bottom-2 left-1/2 -translate-x-1/2 h-1 bg-brunch-green rounded-full transition-all duration-300 ${pathname === link.href ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
                </Link>
              ))}
            </nav>

            {/* ACTIONS */}
            <div className="hidden lg:flex items-center gap-4">

              {/* BOUTON SECONDAIRE */}
              <Link
                href="/contact"
                className="
                  px-6 py-3.5
                  rounded-2xl
                  border-2 border-brunch-dark
                  text-brunch-dark
                  font-['Petrov_Sans',_sans-serif] font-bold text-sm tracking-wider uppercase
                  hover:bg-brunch-dark hover:text-white
                  transition-all duration-300 hover:shadow-lg
                "
              >
                Contactez-nous
              </Link>

              {/* CTA PRINCIPAL */}
              <Link
                href="/billetterie"
                className="
                  group relative inline-flex items-center justify-center
                  px-8 py-4
                  rounded-2xl
                  bg-brunch-green
                  text-white
                  font-['Petrov_Sans',_sans-serif] font-bold text-sm tracking-wider uppercase
                  transition-all duration-300
                  hover:scale-105 hover:shadow-[0_15px_30px_rgba(23,163,74,0.3)]
                  overflow-hidden
                "
              >
                <span className="relative z-10 flex items-center gap-4">
                  <span>Réserver</span>
                  <TicketIcon className="w-5 h-5 flex items-center justify-center scale-[180%] fill-current" />
                </span>
              </Link>

            </div>

            {/* MOBILE MENU ICON */}
            <div className="lg:hidden relative z-50">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="flex flex-col justify-center items-center gap-1.5 w-12 h-12 bg-brunch-warm/50 rounded-xl hover:bg-brunch-warm transition-colors"
                aria-label="Menu"
              >
                <span className={`w-6 h-0.5 bg-brunch-dark rounded-full transition-transform duration-300 ${isOpen ? "rotate-45 translate-y-2" : ""}`}></span>
                <span className={`w-6 h-0.5 bg-brunch-dark rounded-full transition-opacity duration-300 ${isOpen ? "opacity-0" : "opacity-100"}`}></span>
                <span className={`w-6 h-0.5 bg-brunch-dark rounded-full transition-transform duration-300 ${isOpen ? "-rotate-45 -translate-y-2" : ""}`}></span>
              </button>
            </div>

          </div>
        </div>
      </header>

      {/* MOBILE MENU FULLSCREEN OVERLAY */}
      <div className={`
        fixed inset-0 z-40 bg-white/98 backdrop-blur-3xl
        transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)]
        flex flex-col justify-center items-center lg:hidden
        ${isOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}
      `}>
        <nav className="flex flex-col items-center gap-8 w-full px-6">
          {[
            { href: "/", label: "Accueil" },
            { href: "/editions", label: "Éditions" },
            { href: "/jy-serai", label: "J'y serai" },
            { href: "/avis", label: "Avis" },
            { href: "/partenaires", label: "Partenaires" },
            { href: "/contact", label: "Contact" }
          ].map((link, index) => (
            <Link
              key={link.href}
              href={link.href}
              className={`
                font-['Petrov_Sans',_sans-serif] text-[14px] sm:text-5xl font-black uppercase tracking-wider
                transition-all duration-500
                ${pathname === link.href ? 'text-brunch-green' : 'text-brunch-dark hover:text-brunch-green'}
              `}
              style={{
                transitionDelay: isOpen ? `${index * 50}ms` : '0ms',
                transform: isOpen ? 'translateY(0)' : 'translateY(40px)',
                opacity: isOpen ? 1 : 0
              }}
            >
              {link.label}
            </Link>
          ))}

          <div
            className="w-full max-w-sm mt-8 flex flex-col gap-4"
            style={{
              transitionDelay: isOpen ? '300ms' : '0ms',
              transform: isOpen ? 'translateY(0)' : 'translateY(40px)',
              opacity: isOpen ? 1 : 0,
              transition: 'all 500ms cubic-bezier(0.23, 1, 0.32, 1)'
            }}
          >
            <Link
              href="/billetterie"
              className="w-full py-5 rounded-2xl bg-brunch-green text-white font-['Petrov_Sans',_sans-serif] font-bold text-xl uppercase tracking-wider text-center shadow-[0_15px_30px_rgba(23,163,74,0.3)] active:scale-95 transition-transform"
            >
              Réserver ma place
            </Link>
          </div>
        </nav>
      </div>
    </>
  );
}