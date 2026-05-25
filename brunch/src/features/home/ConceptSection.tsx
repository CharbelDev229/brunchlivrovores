"use client";

import Image from "next/image";
import Link from "next/link";
import dieseIcon from "@/assets/Diese.svg";
import collageBooks from "@/assets/images/EKOM1014.jpg";
import collageFood from "@/assets/images/EKOM1053.jpg";
import collagePeople from "@/assets/images/EKOM1097.jpg";
import collagePerf from "@/assets/images/EKOM1219.jpg";

import useSiteContent from "@/hooks/useSiteContent";

export default function ConceptSection() {
  const { content } = useSiteContent();
  const concept = content?.concept;

  return (
    <section id="concept" className="py-24 bg-brunch-cream relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            {/* Background Icon behind text */}
            <div
              className="absolute -left-10 -top-10 w-[400px] h-[400px] pointer-events-none z-0"
              style={{
                backgroundImage: `url(${dieseIcon.src})`,
                backgroundSize: 'contain',
                backgroundRepeat: 'no-repeat'
              }}
            ></div>
            <div className="relative z-10">
              <div className="gold-divider mb-6"></div>
              <h2 className="section-title text-brunch-bordeaux mb-6 font-['Petrov_Sans'] font-light">
                {concept?.title || "Plus qu'une simple rencontre ludique"}
              </h2>
              <p className="section-subtitle mb-6 font-['Montserrat'] font-medium">
                {concept?.p1 || "Le Brunch des Livrovores est un événement culturel, festif et accessible à tous, qu'on soit passionné de lecture ou non."}
              </p>
              <p className="section-subtitle mb-8 font-['Montserrat'] font-medium">
                {concept?.p2 || "Chaque participant repart avec au moins un livre d'un auteur béninois, offert par l'organisation."}
              </p>
              <ul className="space-y-4 mb-8">
                {(concept?.items || ['Brunch gourmand de mets locaux', 'Jeux interactifs et cadeaux', 'Performances artistiques']).map((item: string, i: number) => (
                  <li key={i} className="flex items-center gap-3">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-brunch-amber/20 text-brunch-amber flex items-center justify-center text-sm font-['Montserrat'] font-bold">✓</span>
                    <span className="font-medium text-brunch-dark/80 font-['Montserrat'] font-bold">{item}</span>
                  </li>
                ))}
              </ul>
              <Link
                href="/editions"
                className="group relative inline-flex items-center justify-center px-8 py-4 rounded-2xl bg-brunch-green font-['Petrov_Sans'] text-white font-regular text-lg tracking-wider uppercase transition-all duration-300 hover:scale-105 hover:shadow-[0_15px_30px_rgba(23,163,74,0.3)] overflow-hidden"
              >
                <span className="relative z-10 flex items-center justify-center gap-4">
                  <span>Voir les éditions précédentes</span>
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
                </span>
              </Link>
            </div>
          </div>

          <div className="relative">
            {/* Image collage */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4 pt-12">
                <div className="rounded-3xl bg-brunch-warm aspect-[4/5] shadow-card relative overflow-hidden">
                  <Image src={collageBooks} alt="Livres d'auteurs béninois" fill className="object-cover" unoptimized />
                </div>
                <div className="rounded-3xl bg-brunch-gold/30 aspect-square shadow-card relative overflow-hidden">
                  <Image src={collageFood} alt="Gastronomie locale" fill className="object-cover" unoptimized />
                </div>
              </div>
              <div className="space-y-4">
                <div className="rounded-3xl bg-brunch-amber/30 aspect-square shadow-card relative overflow-hidden">
                  <Image src={collagePeople} alt="Ambiance conviviale" fill className="object-cover" unoptimized />
                </div>
                <div className="rounded-3xl bg-brunch-bordeaux/20 aspect-[4/5] shadow-card relative overflow-hidden">
                  <Image src={collagePerf} alt="Performance artistique" fill className="object-cover" unoptimized />
                </div>
              </div>
            </div>
            {/* Decorative elements */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-white rounded-full shadow-gold-glow flex items-center justify-center z-10">
              <div className="text-center">
                <span className="block font-['Petrov_Sans'] text-3xl font-black text-brunch-bordeaux">{concept?.stats?.value || "+200"}</span>
                <span className="block text-xs font-bold text-brunch-muted uppercase tracking-wider">{concept?.stats?.label || "Livres offerts"}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
