"use client";

import Image from "next/image";
import bgPattern from "@/assets/59989185_9497244.svg";
import healthIcon from "@/assets/Health.svg";
import eduIcon from "@/assets/certificate_8881823.png";
import leadIcon from "@/assets/business-leadership_15715689.png";

import useSiteContent from "@/hooks/useSiteContent";

export default function ThematicSection() {
  const { content } = useSiteContent();
  const thematic = content?.thematic;

  return (
    <section className="py-20 bg-white relative overflow-hidden">
      {/* Background Pattern SVG */}
      <div
        className="absolute inset-0 z-0 opacity-[0.15] pointer-events-none"
        style={{
          backgroundImage: `url(${bgPattern.src})`,
          backgroundSize: '800px',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      ></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 pb-10">
          {/* TITRE (GAUCHE)  */}
          <h2 className="font-['Petrov_Sans'] text-3xl md:text-5xl font-regular text-brunch-green text-left">
            {thematic?.title || "Notre Champ de Réflexion"}
          </h2>

          {/* THÈME (DROITE) avec quota pour le thème */}
          <h3 className="font-['Petrov_Sans'] text-sm md:text-3xl text-right max-w-xl font-regular">
            {thematic?.subtitle || "Santé sexuelle et reproductive, égalité des genres et autonomisation des jeunes"}
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {(thematic?.items || [
            { title: "Santé", desc: "Briser les tabous sur la santé reproductive pour une jeunesse informée et responsable." },
            { title: "Éducation", desc: "Promouvoir une société inclusive où chaque voix littéraire et citoyenne compte." },
            { title: "Leadership", desc: "L'autonomisation par la connaissance : le livre comme levier de réussite économique." }
          ]).map((item: any, idx: number) => (
            <div key={idx} className="space-y-4 flex flex-col items-center">
              <div className="w-16 h-16 relative">
                <Image
                  src={idx === 0 ? healthIcon : idx === 1 ? eduIcon : leadIcon}
                  alt={item.title}
                  fill
                  sizes="64px"
                  className="object-contain"
                />
              </div>
              <h3 className="font-['Petrov_Sans'] text-xl font-bold">{item.title}</h3>
              <p className="text-brunch-muted text-sm leading-relaxed text-center">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
