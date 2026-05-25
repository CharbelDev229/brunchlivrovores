import Image from "next/image";
import Link from "next/link";
import decorIcon from "@/assets/59989185_9497244 (2).svg";

export default function TestimonialsSection() {
  return (
    <section className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="gold-divider mb-4"></div>
            <h2 className="section-title text-brunch-bordeaux mb-6 font-['Petrov_Sans'] font-light">Ils y étaient...ils en parlent</h2>
          </div>
          {/* Icon Divider */}
          <div className="flex justify-center mb-16 opacity-50">
            <Image
              src={decorIcon}
              alt="Décoration"
              width={80}
              height={80}
              className="animate-float"
              style={{ width: "auto", height: "auto" }}
            />
          </div>
          <Link href="/avis" className="btn-outline">
            Lire tous les avis
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Testimonial Placeholder 1 */}
          <div className="card p-8 bg-brunch-cream/30 border border-brunch-warm">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 rounded-full bg-brunch-gold/20 flex items-center justify-center text-brunch-bordeaux font-bold text-xl">A</div>
              <div>
                <div className="font-bold text-brunch-dark">Amina T.</div>
                <div className="text-xs text-brunch-muted">Édition 2024</div>
              </div>
            </div>
            <p className="italic text-brunch-dark/80">&ldquo;Une expérience incroyable ! J'ai découvert de magnifiques auteurs locaux et l'ambiance était fantastique. Repartir avec un livre est la cerise sur le gâteau.&rdquo;</p>
            <div className="mt-6 text-brunch-gold text-lg">★★★★★</div>
          </div>

          {/* Testimonial Placeholder 2 */}
          <div className="card p-8 bg-brunch-cream/30 border border-brunch-warm">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 rounded-full bg-brunch-amber/20 flex items-center justify-center text-brunch-bordeaux font-bold text-xl">J</div>
              <div>
                <div className="font-bold text-brunch-dark">Jean-Paul D.</div>
                <div className="text-xs text-brunch-muted">Édition 2024</div>
              </div>
            </div>
            <p className="italic text-brunch-dark/80">&ldquo;Je ne lis pas souvent, mais ce concept m'a réconcilié avec la lecture. Les jeux, la nourriture, la musique... tout était parfait pour passer un excellent dimanche.&rdquo;</p>
            <div className="mt-6 text-brunch-gold text-lg">★★★★★</div>
          </div>

          {/* Testimonial Placeholder 3 */}
          <div className="card p-8 bg-brunch-cream/30 border border-brunch-warm hidden lg:block">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 rounded-full bg-brunch-bordeaux/10 flex items-center justify-center text-brunch-bordeaux font-bold text-xl">S</div>
              <div>
                <div className="font-bold text-brunch-dark">Sandrine K.</div>
                <div className="text-xs text-brunch-muted">Édition 2024</div>
              </div>
            </div>
            <p className="italic text-brunch-dark/80">&ldquo;Une organisation au top. L'idée de lier détente, nourriture locale et littérature est un coup de génie. Vivement 2026 !&rdquo;</p>
            <div className="mt-6 text-brunch-gold text-lg">★★★★★</div>
          </div>
        </div>
      </div>
    </section>
  );
}
