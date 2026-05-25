
interface ReviewsCTAProps {
  onOpen: () => void;
}

/** Section d'invitation à laisser un avis avec motif de lignes ondulées en arrière-plan */
export const ReviewsCTA = ({ onOpen }: ReviewsCTAProps) => (
  <section className="max-w-[1100px] mx-auto px-4 md:px-8 pb-24 mt-16 font-sans">
    <div className="relative overflow-hidden bg-brunch-yellow/90 rounded-[2.5rem] px-8 py-12 md:py-16 md:px-16 flex flex-col md:flex-row items-start md:items-center justify-between gap-8 text-left shadow-sm">
      
      {/* MOTIF DE LIGNES ONDULÉES (SVG PATTERN) */}
      <div className="absolute inset-0 w-full h-full opacity-[0.15] pointer-events-none select-none">
        <svg 
          className="w-full h-full object-cover" 
          viewBox="0 0 1440 400" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
        >
          <g stroke="currentColor" className="text-brunch-dark" strokeWidth="1.5">
            {/* Suite de courbes parallèles superposées imitant le design original */}
            <path d="M-100,150 C300,50 600,350 1000,100 C1200,-20 1400,120 1600,50" />
            <path d="M-100,180 C300,80 600,380 1000,130 C1200,10 1400,150 1600,80" />
            <path d="M-100,210 C300,110 600,410 1000,160 C1200,40 1400,180 1600,110" />
            <path d="M-100,240 C300,140 600,440 1000,190 C1200,70 1400,210 1600,140" />
            <path d="M-100,270 C300,170 600,470 1000,220 C1200,100 1400,240 1600,170" />
            <path d="M-100,300 C300,200 600,500 1000,250 C1200,130 1400,270 1600,200" />
            <path d="M-100,330 C300,230 600,530 1000,280 C1200,160 1400,300 1600,230" />
            
            {/* Deuxième faisceau de lignes croisées pour l'effet de profondeur à droite */}
            <path d="M400,450 C700,250 1000,150 1300,350 C1400,420 1500,380 1600,300" />
            <path d="M400,480 C700,280 1000,180 1300,380 C1400,450 1500,410 1600,330" />
            <path d="M400,510 C700,310 1000,210 1300,410 C1400,480 1500,440 1600,360" />
          </g>
        </svg>
      </div>

      {/* BLOC DE GAUCHE : Textes principaux */}
      <div className="space-y-4 max-w-xl z-10">
        <h2 className="font-['Petrov_Sans'] font-bold text-3xl sm:text-4xl md:text-5xl uppercase tracking-tight text-brunch-dark leading-[0.95]">
          Vous avez vécu <br />
          l&rsquo;expérience ?
        </h2>
        <p className="text-sm md:text-base text-brunch-dark/85 leading-relaxed max-w-md font-medium">
          Partagez votre avis sur le Brunch des Livrovores et aidez d&rsquo;autres
          passionnés à découvrir l&rsquo;événement.
        </p>
      </div>

      {/* BLOC DE DROITE : CTA Bouton */}
      <div className="flex flex-col items-start md:items-end gap-3 shrink-0 w-full md:w-auto z-10">

        <button
          onClick={onOpen}
          className="inline-flex items-center justify-center gap-2 bg-brunch-dark hover:bg-brunch-dark/90 text-white text-[14px] font-['Petrov_Sans'] font-bold uppercase tracking-wider px-8 py-4 rounded-full transition-all duration-200 w-full sm:w-auto active:scale-95"
        >
          Laisser un avis
        </button>
      </div>

    </div>
  </section>
);