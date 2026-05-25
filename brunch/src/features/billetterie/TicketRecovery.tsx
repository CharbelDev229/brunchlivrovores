import Link from "next/link";

export default function TicketRecovery() {
  return (
    <Link
      href="/mon-billet"
      className="
        px-6 py-3.5
        rounded-2xl
        border-2 border-brunch-green/40
        text-brunch-green
        font-['Petrov_Sans',_sans-serif] font-bold text-sm tracking-wider uppercase
        hover:bg-brunch-green/10
        transition-all duration-300
      "
    >
      Consulter mon Billet
    </Link>
  );
}