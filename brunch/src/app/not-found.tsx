import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] text-center px-4">
      <h1 className="text-9xl font-black text-brunch-primary/20 mb-4 font-playfair">404</h1>
      <h2 className="text-3xl font-bold text-brunch-dark mb-4 font-playfair">Page introuvable</h2>
      <p className="text-gray-600 mb-8 max-w-md mx-auto">
        La page que vous recherchez semble s'être perdue entre deux chapitres.
      </p>
      <Link 
        href="/" 
        className="px-8 py-4 bg-brunch-primary text-white font-bold rounded-full hover:bg-brunch-primary/90 transition-all hover:-translate-y-1 shadow-lg"
      >
        Retour à l'accueil
      </Link>
    </div>
  );
}
