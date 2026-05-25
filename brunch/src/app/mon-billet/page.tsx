'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ticketService } from '@/services/ticket.service';
import toast from 'react-hot-toast';
import { STORAGE_KEYS } from '@/constants';

type SearchState = 'idle' | 'loading' | 'error';

export default function MonBilletPage() {
  const [search, setSearch]     = useState('');
  const [state, setState]       = useState<SearchState>('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const router                  = useRouter();

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = search.trim();

    if (!trimmed) {
      setErrorMsg('Veuillez entrer votre email ou votre référence de transaction.');
      setState('error');
      return;
    }

    setState('loading');
    setErrorMsg('');

    try {
      // ── Appel backend avant toute redirection ────────────────────────────
      const recovered = await ticketService.recoverTickets(trimmed);

      if (!recovered || recovered.length === 0) {
        throw new Error('EMPTY');
      }

      // ── Trouver le payment_ref pour construire l'URL ──────────────────────
      const order      = recovered[0];
      const paymentRef = order.payment_ref ?? trimmed;

      // ── Mettre en cache pour que la page success l'affiche immédiatement──
      const mappedTickets = order.tickets.map((t) => ({
        ticketNumber: t.ticket_number,
        ticketIndex:  t.ticket_index,
        ticketType:   order.ticket_types.name,
        status:       t.status,
        qrValue:      t.qr_value,
      }));
      localStorage.setItem(
        `${STORAGE_KEYS.CACHE_TICKETS_PREFIX}${paymentRef}`,
        JSON.stringify({ tickets: mappedTickets }),
      );

      toast.success('Billet trouvé ! Redirection en cours…');
      router.push(`/payment/success?transaction_id=${encodeURIComponent(paymentRef)}`);

    } catch (err: any) {
      setState('error');

      // ── Messages d'erreur spécifiques selon le cas ────────────────────────
      if (err.message?.includes('introuvables') || err.message === 'EMPTY') {
        setErrorMsg(
          'Aucun billet trouvé pour cette référence ou cet email. ' +
          'Vérifiez que vous avez bien copié la référence de transaction reçue par SMS.'
        );
      } else if (err.message?.includes('404') || err.message?.includes('Aucun billet')) {
        setErrorMsg(
          'Cette référence ne correspond à aucune commande dans notre système.'
        );
      } else if (err.message?.toLowerCase().includes('network') || err.message?.toLowerCase().includes('fetch')) {
        setErrorMsg(
          'Impossible de joindre le serveur. Vérifiez votre connexion internet et réessayez.'
        );
      } else {
        setErrorMsg(
          'Une erreur inattendue est survenue. Si le problème persiste, ' +
          'contactez-nous avec votre référence de transaction.'
        );
      }
    }
  };

  return (
    <div className="min-h-screen bg-brunch-cream flex flex-col items-center justify-center px-6 pt-28 pb-20">
      <div className="w-full max-w-md">

        {/* Icône */}
        <div className="flex justify-center mb-8">
          <div className="w-20 h-20 bg-brunch-green/10 rounded-full flex items-center justify-center">
            <svg className="w-10 h-10 text-brunch-green" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 6v.75m0 3v.75m0 3v.75m0 3V18m-9-5.25h5.25M7.5 15h3M3.375 5.25c-.621 0-1.125.504-1.125 1.125v3.026a2.999 2.999 0 0 1 0 5.198v3.026c0 .621.504 1.125 1.125 1.125h17.25c.621 0 1.125-.504 1.125-1.125v-3.026a2.999 2.999 0 0 1 0-5.198V6.375c0-.621-.504-1.125-1.125-1.125H3.375Z" />
            </svg>
          </div>
        </div>

        {/* Titre */}
        <h1 className="text-3xl font-playfair font-bold text-brunch-dark text-center mb-2">
          Récupérer mon billet
        </h1>
        <p className="text-gray-500 text-center text-sm mb-10 leading-relaxed">
          Entrez l&apos;adresse email utilisée lors de l&apos;achat ou votre référence de transaction
          reçue par SMS (ex&nbsp;: <span className="font-mono text-xs bg-gray-100 px-1.5 py-0.5 rounded">abc123XY</span>).
        </p>

        {/* Formulaire */}
        <form onSubmit={handleSearch} className="space-y-4">
          <input
            type="text"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              if (state === 'error') { setState('idle'); setErrorMsg(''); }
            }}
            placeholder="email@exemple.com  ou  référence"
            className={`w-full px-5 py-4 rounded-2xl border-2 bg-white text-brunch-dark placeholder:text-gray-300 focus:outline-none transition-colors text-sm font-mono ${
              state === 'error'
                ? 'border-red-400 focus:border-red-400'
                : 'border-[#e8e4de] focus:border-brunch-green'
            }`}
            autoFocus
            disabled={state === 'loading'}
          />

          {/* Message d'erreur */}
          {state === 'error' && errorMsg && (
            <div className="flex items-start gap-3 bg-red-50 border border-red-200 rounded-2xl px-4 py-3">
              <span className="text-red-400 mt-0.5 flex-shrink-0">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z" />
                </svg>
              </span>
              <p className="text-red-600 text-xs leading-relaxed">{errorMsg}</p>
            </div>
          )}

          <button
            type="submit"
            disabled={state === 'loading' || !search.trim()}
            className="w-full py-4 bg-brunch-green text-white rounded-2xl font-bold uppercase tracking-widest text-sm hover:scale-105 hover:shadow-[0_15px_30px_rgba(23,163,74,0.3)] transition-all duration-300 disabled:opacity-50 disabled:scale-100 disabled:shadow-none flex items-center justify-center gap-3"
          >
            {state === 'loading' ? (
              <>
                <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Recherche en cours…
              </>
            ) : (
              'Rechercher mon billet'
            )}
          </button>
        </form>

        {/* Retour */}
        <div className="text-center mt-8">
          <Link href="/" className="text-xs text-gray-400 hover:text-brunch-green transition-colors">
            ← Retour à l&apos;accueil
          </Link>
        </div>
      </div>
    </div>
  );
}
