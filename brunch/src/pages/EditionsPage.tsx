"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { TicketIcon, CalendarIcon, LocationIcon } from "@/utils/svg";

const editions = [
  {
    id: 2,
    year: "2025",
    title: "2ème Édition",
    theme: "Likes et Lettre : quelle voix pour la littérature en ligne",
    date: "Dimanche 27 Juillet 2025",
    location: "Cotonou, Bénin",
    description: "Une édition mémorable qui a rassemblé plus de 200 passionnés de lecture autour de débats enflammés et de découvertes littéraires inédites, le tout dans une ambiance chic et chaleureuse.",
    image: "/images/editions/edition-2.png",
    stats: [
      { label: "Participants", value: "200+" },
      { label: "Auteurs invités", value: "5" },
      { label: "Livres échangés", value: "150+" },
    ]
  },
  {
    id: 1,
    year: "2024",
    title: "1ère Édition",
    theme: "Amour, Partage et Inclusion",
    date: "Dimanche 28 Juillet 2024",
    location: "Cotonou, Bénin",
    description: "Le commencement d'une belle aventure. Cette première édition a posé les bases du Brunch des Livrovores avec des rencontres inspirantes et une communauté naissante très engagée.",
    image: "/images/editions/edition-1.png",
    stats: [
      { label: "Participants", value: "100+" },
      { label: "Maisons d'édition", value: "2" },
      { label: "Ateliers", value: "3" },
    ]
  }
];

export default function EditionsPage() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="min-h-screen bg-brunch-cream pt-20 pb-20 selection:bg-brunch-green selection:text-white">

      {/* ── HEADER ───────────────────────────────────────────────────────── */}
      <section className="relative px-6 py-12 md:py-20 max-w-7xl mx-auto text-center">
        <div className={`transition-all duration-1000 transform ${mounted ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`}>
          <span className="inline-block py-1.5 px-4 rounded-full bg-brunch-green/10 text-brunch-green font-['Petrov_Sans',_sans-serif] text-xs font-bold uppercase tracking-[0.2em] mb-6">
            Notre Histoire
          </span>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-['Petrov_Sans'] font-medium text-brunch-dark leading-tight mb-6">
            Les Éditions Passées
          </h1>
          <p className="max-w-2xl mx-auto text-base md:text-lg text-gray-600 font-['Montserrat',_sans-serif] leading-relaxed">
            Revivez les moments forts qui ont forgé la communauté du Brunch des Livrovores.
            Une rétrospective de nos plus beaux moments.
          </p>
        </div>
      </section>

      {/* ── TIMELINE ──────────────────────────────────────────────────────── */}
      <section className="px-6 max-w-7xl mx-auto space-y-24 md:space-y-40">
        {editions.map((edition, index) => (
          <div
            key={edition.id}
            className={`flex flex-col ${index % 2 !== 0 ? 'md:flex-row-reverse' : 'md:flex-row'} items-center gap-10 md:gap-20 transition-all duration-1000 delay-${index * 200} transform ${mounted ? "translate-y-0 opacity-100" : "translate-y-20 opacity-0"}`}
          >

            {/* Image (50%) */}
            <div className="w-full md:w-1/2 relative group">
              <div className="absolute inset-0 bg-gradient-to-tr from-brunch-green/20 to-brunch-gold/20 rounded-[2rem] transform translate-x-4 translate-y-4 -z-10 group-hover:translate-x-6 group-hover:translate-y-6 transition-transform duration-500"></div>
              <div className="relative aspect-[4/3] rounded-[2rem] overflow-hidden">
                <Image
                  src={edition.image}
                  alt={`Photo de la ${edition.title}`}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60"></div>

                {/* Badge Année */}
                <div className="absolute bottom-6 left-6 bg-white/90 backdrop-blur-md px-6 py-3 rounded-2xl shadow-lg">
                  <span className="font-['Petrov_Sans',_sans-serif] text-2xl font-black text-brunch-dark">{edition.year}</span>
                </div>
              </div>
            </div>

            {/* Contenu (50%) */}
            <div className="w-full md:w-1/2 flex flex-col justify-center">
              <div className="flex items-center gap-3 mb-4">
                <span className="font-['Petrov_Sans',_sans-serif] text-black font-bold uppercase tracking-widest text-sm">
                  {edition.title}
                </span>
              </div>

              <h2 className="text-3xl md:text-5xl font-['Petrov_Sans'] font-medium text-brunch-dark mb-4 leading-tight">
                {edition.theme}
              </h2>

              <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6 mb-8 text-sm font-['Montserrat',_sans-serif] text-gray-500">
                <div className="flex items-center gap-2">
                  <CalendarIcon className="text-black" />
                  {edition.date}
                </div>
                <div className="flex items-center gap-2">
                  <LocationIcon className="text-black" />
                  {edition.location}
                </div>
              </div>

              <p className="text-gray-600 font-['Montserrat',_sans-serif] leading-relaxed mb-10 text-base md:text-lg">
                {edition.description}
              </p>

              {/* Statistiques */}
              <div className="grid grid-cols-3 gap-4 border-t border-gray-200 pt-8">
                {edition.stats.map((stat, i) => (
                  <div key={i} className="text-center sm:text-left">
                    <div className="font-['Petrov_Sans',_sans-serif] text-2xl md:text-3xl font-black text-brunch-green mb-1">
                      {stat.value}
                    </div>
                    <div className="font-['Montserrat',_sans-serif] text-xs font-semibold text-gray-400 uppercase tracking-wider">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>

            </div>
          </div>
        ))}
      </section>

      {/* ── GALERIE PHOTOS (MASONRY GRID) ─────────────────────────────────── */}
      <section className="px-6 py-20 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="inline-block py-1.5 px-4 rounded-full bg-brunch-green/10 text-brunch-green font-['Petrov_Sans',_sans-serif] text-xs font-bold uppercase tracking-[0.2em] mb-4">
            Souvenirs
          </span>
          <h2 className="text-3xl md:text-5xl font-['Petrov_Sans'] font-medium text-brunch-dark mb-4">
            Galerie Photos
          </h2>
          <p className="max-w-2xl mx-auto text-gray-500 font-['Montserrat',_sans-serif] text-sm md:text-base">
            Quelques clichés des éditions passées. Sourires, échanges et passion autour de la littérature africaine.
          </p>
        </div>

        {/* Grille style Masonry : 
            Sur mobile: 1 colonne
            Sur tablette: 2 colonnes
            Sur desktop: 3 colonnes avec des hauteurs variées pour un effet dynamique
        */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {[
            { id: 1, aspect: "aspect-[4/5]", src: "/images/editions/gallery/IMG_0336.jpg" },
            { id: 2, aspect: "aspect-[3/4]", src: "/images/editions/gallery/IMG_0278.jpg" },
            { id: 3, aspect: "aspect-[1/1]", src: "/images/editions/gallery/IMG_0282.jpg" },
            { id: 4, aspect: "aspect-[4/3]", src: "/images/editions/gallery/IMG_0336.jpg" },
            { id: 5, aspect: "aspect-[3/4]", src: "/images/editions/gallery/IMG_0351.jpg" },
            { id: 6, aspect: "aspect-[4/5]", src: "/images/editions/gallery/IMG_0363.jpg" },
            { id: 7, aspect: "aspect-[1/1]", src: "/images/editions/gallery/IMG_0606.jpg" },
            { id: 8, aspect: "aspect-[16/9]", src: "/images/editions/gallery/IMG_0748.jpg" },
          ].map((photo, index) => (
            <div
              key={photo.id}
              className={`relative w-full ${photo.aspect} rounded-2xl overflow-hidden group break-inside-avoid transform transition-all duration-700 ${mounted ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              {/* Fallback color en attendant que les images soient chargées */}
              <div className="absolute inset-0 bg-gray-200 animate-pulse -z-10"></div>

              <Image
                src={photo.src}
                alt={`Souvenir Brunch des Livrovores ${photo.id}`}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                unoptimized={true}
              />

              {/* Overlay au survol */}
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA NEXT EDITION ────────────────────────────────────────────── */}
      <section className="px-6 py-20 mt-10">
        <div className="max-w-5xl mx-auto bg-brunch-dark rounded-[3rem] p-10 md:p-20 text-center relative overflow-hidden shadow-2xl">
          {/* Cercles décoratifs */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-brunch-green rounded-full filter blur-[100px] opacity-30 -translate-y-1/2 translate-x-1/2"></div>
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-brunch-gold rounded-full filter blur-[120px] opacity-20 translate-y-1/2 -translate-x-1/2"></div>

          <div className="relative z-10">
            <h3 className="text-3xl md:text-5xl font-['Petrov_Sans'] font-medium text-white mb-6">
              Prêt pour la 3ème Édition ?
            </h3>
            <p className="text-brunch-cream/80 font-['Montserrat',_sans-serif] max-w-2xl mx-auto mb-10 text-sm md:text-base leading-relaxed">
              Le Brunch des Livrovores revient cette année avec encore plus de surprises, d'invités prestigieux et de livres à découvrir. Ne manquez pas l'événement littéraire de l'année.
            </p>
            <Link
              href="/billetterie"
              className="group inline-flex items-center gap-4 bg-brunch-green hover:bg-white text-white hover:text-brunch-dark px-10 py-5 rounded-full font-['Petrov_Sans',_sans-serif] font-bold uppercase tracking-widest text-sm transition-all duration-300 shadow-[0_15px_30px_rgba(23,163,74,0.3)] hover:scale-105"
            >
              <span>Réserver ma place</span>
              <TicketIcon className="w-5 h-5 scale-[180%] fill-current transition-colors duration-300" />
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
