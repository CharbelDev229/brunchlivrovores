import Link from "next/link";
import Image from "next/image";
import LogoBrunch from "@/assets/Brunch_Reduit.png";
import InstagramIcon from "../../public/svg/instagram-1-svgrepo-com.svg";
import FacebookIcon from "../../public/images/Facebook_Logo_Primary.png";

const pages = [
  { href: "/",             label: "Accueil" },
  { href: "/editions",    label: "Éditions passées" },
  { href: "/jy-serai",    label: "Générateur J'y serai" },
  { href: "/avis",        label: "Témoignages" },
  { href: "/partenaires", label: "Devenir partenaire" },
  { href: "/billetterie", label: "Billetterie" },
  { href: "/contact",     label: "Contact" },
];

const socials = [
  { href: "https://facebook.com",  label: "Facebook",  icon: FacebookIcon },
  { href: "https://instagram.com", label: "Instagram", icon: InstagramIcon },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-brunch-dark text-brunch-cream/70 bg-texture">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">

          {/* ── Brand ── */}
          <div className="md:col-span-1">
            {/* LOGO */}
            <Link href="/" className="flex items-center relative z-50 group">
              <Image 
                src={LogoBrunch} 
                alt="Brunch des Livrovores" 
                className="w-32 md:w-52 h-auto object-contain"
                priority
              />
            </Link>
            <p className="text-[15px] leading-relaxed text-brunch-cream/55 mb-5 max-w-xs font-['Montserrat']">
              Un espace festif et convivial autour du livre, organisé par
              l&apos;Association <span className="text-brunch-gold font-semibold">SƆ́ XÁ MÌ</span>.
              Chaque participant repart avec un livre d&apos;un auteur béninois.
            </p>
            <div className="flex gap-3">
              {socials.map(({ href, label, icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 rounded-full border border-brunch-cream/20 flex items-center
                             justify-center hover:border-brunch-gold hover:bg-white/5
                             transition-all duration-200 overflow-hidden p-1.5"
                >
                  <Image 
                    src={icon} 
                    alt={label} 
                    className="w-full h-full object-contain"
                  />
                </a>
              ))}
            </div>
          </div>

          {/* ── Navigation ── */}
          <div>
            <h3 className="font-semibold uppercase text-brunch-cream mb-5 font-['Montserrat'] text-[18px]">
              Navigation
            </h3>
            <ul className="space-y-3">
              {pages.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-[15px] text-brunch-cream/55 hover:text-brunch-gold transition-colors flex items-center gap-2 group font-['Montserrat'] "
                  >
                    <span className="w-1 h-1 rounded-full bg-brunch-gold opacity-0 group-hover:opacity-100 transition-opacity font-['Montserrat']" />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ── Infos événement ── */}
          <div>
            <h3 className="font-semibold text-brunch-cream text-[15px] uppercase tracking-widest mb-5 font-['Montserrat']">
              Prochaine édition
            </h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3 text-brunch-cream/55">
                <span className="text-brunch-gold mt-0.5 font-['Montserrat'] text-[18px]"></span>
                <span className="font-['Montserrat'] text-[14px]">Dimanche 26 juillet 2026</span>
              </li>
              <li className="flex items-start gap-3 text-brunch-cream/55">
                <span className="text-brunch-gold mt-0.5 font-['Montserrat'] text-[15px]"></span>
                <span className="font-['Montserrat'] text-[14px]">Cotonou, Bénin</span>
              </li>
              <li className="flex items-start gap-3 text-brunch-cream/55">
                <span className="text-brunch-gold mt-0.5"></span>
                <Link href="/contact" className="hover:text-brunch-gold transition-colors font-['Montserrat'] text-[14px]">
                  contact@soxami.org
                </Link>
              </li>
              <li className="flex items-start gap-3 text-brunch-cream/55">
                <span className="text-brunch-gold mt-0.5"></span>
                <span className="text-brunch-cream/40 text-[15px] leading-relaxed">
                  &ldquo;Écrire l&apos;avenir : Santé sexuelle et reproductive,
                  égalité des genres et autonomisation des jeunes&rdquo;
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* ── Bottom ── */}
        <div className="border-t border-brunch-cream/10 mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-brunch-cream/35">
          <span className="font-['Montserrat'] text-[14px]">© {year}  <span className="text-white font-['Montserrat'] text-[14px]">Association SƆ́ XÁ MÌ</span> — Tous droits réservés</span>
          <span className="text-white font-['Montserrat'] text-[14px]">Developpé par <Link href="https://jawa-agence.me/" target="_blank" rel="noopener noreferrer" className="text-brunch-gold hover:text-brunch-cream transition-colors">JAWA-AGENCE</Link></span>
        </div>
      </div>
    </footer>
  );
}
