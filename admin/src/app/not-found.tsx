export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-[#f5f7fa] text-center px-4">
      <h1 className="text-8xl font-black text-gray-200 mb-4">404</h1>
      <h2 className="text-2xl font-bold text-gray-800 mb-2">Page introuvable</h2>
      <p className="text-gray-500 mb-8 max-w-md">
        Désolé, la page que vous recherchez n'existe pas ou a été déplacée.
      </p>
      <a 
        href="/dashboard" 
        className="px-6 py-3 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition-colors"
      >
        Retour au Dashboard
      </a>
    </div>
  );
}
