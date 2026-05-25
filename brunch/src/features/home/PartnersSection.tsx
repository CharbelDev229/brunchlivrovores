import Link from "next/link";
import Image from "next/image";
import handshakeBg from "@/assets/images/handshake.jpg";

export default function PartnersSection() {
  return (
    <section className="py-24 bg-brunch-cream relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#EAF5EF] rounded-[2.5rem] md:rounded-[3.5rem] p-8 md:p-16 lg:p-20 relative overflow-hidden shadow-sm border border-brunch-green/5">
          
          {/* Concentric Decorative Circles (matching reference design) */}
          <div className="absolute -right-20 -top-20 lg:-right-10 lg:-top-10 w-[500px] h-[500px] pointer-events-none z-0 hidden md:block">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-[250px] h-[250px] border border-brunch-green/10 rounded-full"></div>
              <div className="w-[380px] h-[380px] border border-brunch-green/10 rounded-full"></div>
              <div className="w-[510px] h-[510px] border border-brunch-green/10 rounded-full"></div>
              <div className="w-[640px] h-[640px] border border-brunch-green/10 rounded-full"></div>
            </div>
          </div>

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Column: Title, Description, and Buttons */}
            <div className="lg:col-span-7 text-left space-y-6 md:space-y-8">
              <h2 className="font-['Petrov_Sans'] text-4xl md:text-5xl lg:text-6xl font-black text-[#0f2d1e] uppercase tracking-tight leading-[1.1] text-balance">
                Rejoignez ceux <br className="hidden sm:block" /> qui nous font confiance
              </h2>
              
              <p className="text-[#3b5548] text-base md:text-lg max-w-xl font-['Montserrat'] leading-relaxed">
                Associez l&apos;image de votre structure à un événement littéraire et social d&apos;envergure. Ensemble, soutenons l&apos;égalité des genres et l&apos;autonomisation de la jeunesse béninoise.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 pt-2">
                {/* Solid green button using website's primary button style */}
                <Link
                  href="/partenaires"
                  className="btn-primary px-8 py-4 text-sm font-semibold tracking-wider uppercase"
                >
                  Devenir partenaire
                </Link>
                
                {/* Outlined green button styled to match green theme */}
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 border-2 border-brunch-green text-brunch-green hover:bg-brunch-green hover:text-white font-semibold px-8 py-4 rounded-full transition-all duration-300 text-sm tracking-wider uppercase"
                >
                  Contactez-nous
                </Link>
              </div>
            </div>

            {/* Right Column: Handshake Image with Layered Card (Matching Pinterest Layout Aesthetic) */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end relative mt-6 lg:mt-0 z-10">
              
              {/* Image Frame Wrapper */}
              <div className="relative w-full max-w-[420px] aspect-[4/3] sm:aspect-[1.2] md:aspect-[1.3] lg:aspect-[1.1] rounded-[2.5rem] overflow-hidden shadow-[0_20px_50px_rgba(15,45,30,0.12)] border-4 border-white transform hover:scale-[1.02] transition-transform duration-500">
                <Image
                  src={handshakeBg}
                  alt="Partenariat et Engagement"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  priority
                />
                
                {/* Elegant overlay for premium integration */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0f2d1e]/20 via-transparent to-transparent"></div>
              </div>

              {/* Overlapping Floating Card (replicates the flag card in the design) */}
              <div className="bg-white rounded-2xl shadow-[0_15px_35px_rgba(15,45,30,0.12)] p-4 flex items-center gap-3 absolute -bottom-6 -left-4 md:-left-8 z-20 border border-gray-50 max-w-[190px] animate-float">
                <div className="text-left leading-tight">
                  <span className="block text-xs font-semibold text-gray-400 uppercase font-['Montserrat']">Alliance</span>
                  <span className="block text-sm font-bold text-[#0f2d1e] font-sans">Gagnant-Gagnant</span>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


