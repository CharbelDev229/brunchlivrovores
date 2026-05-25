'use client';

import { Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import TicketPreview from '@/features/billetterie/TicketPreview';
import { themes, ticketTypes } from '@/features/billetterie/constants';
import Link from 'next/link';
import Image from 'next/image';
import ErrorIcon from '@/assets/icons/error.svg';
import { usePaymentSuccess } from '@/features/billetterie/hooks/usePaymentSuccess';
import { useTicketCatalog } from '@/features/billetterie/hooks/useTicketCatalog';
import type { TicketType } from '@/types/billetterie';

// ─── Type de résolution interne ───────────────────────────────────────────────

interface ResolvedTicketInfo {
  id:       string;
  name:     string;
  price:    number;
  theme:    'green' | 'gold' | 'bordeaux';
  benefits: string[];
}

// ─── Composant principal ──────────────────────────────────────────────────────

function SuccessContent() {
  const searchParams  = useSearchParams();
  const router        = useRouter();
  const transactionId = searchParams
    ? (searchParams.get('transactionId') ?? searchParams.get('transaction_id'))
    : null;

  // ✅ Catalogue API live — source de vérité pour les prix et thèmes
  const { catalog } = useTicketCatalog();

  const {
    status,
    tickets,
    error,
    ticketRefs,
    handleDownload,
    isTicketDownloaded,
  } = usePaymentSuccess(transactionId);

  // ─── Résolution du type de ticket ─────────────────────────────────────────
  /**
   * Trouve la config visuelle (thème, prix) à partir du nom retourné par l'API.
   *
   * Ordre de priorité :
   *  1. Catalogue API (données fraîches — insensible à la casse)
   *  2. Constantes frontend (fallback — insensible à la casse)
   *  3. Premier élément du catalogue / hardcode en dernier recours
   */
  const resolveTicketInfo = (ticketTypeName: string): ResolvedTicketInfo => {
    const normalize = (s?: string | null) => (s ?? '').toLowerCase().trim();
    const needle    = normalize(ticketTypeName);

    const toResolved = (t: TicketType): ResolvedTicketInfo => ({
      id:       t.id,
      name:     t.name,
      price:    t.price,
      theme:    (t.theme ?? 'green') as ResolvedTicketInfo['theme'],
      benefits: t.description ? t.description.split('\n') : [],
    });

    // 1. Catalogue API live (priorité absolue)
    const fromCatalog = catalog.find(
      (t) => normalize(t.name) === needle || normalize(t.id) === needle,
    );
    if (fromCatalog) return toResolved(fromCatalog);

    // 2. Constantes frontend (fallback insensible à la casse)
    const fromConstants = ticketTypes.find(
      (t) => normalize(t.name) === needle || normalize(t.id) === needle,
    );
    if (fromConstants) {
      return {
        id:       fromConstants.id,
        name:     fromConstants.name,
        price:    fromConstants.price,
        theme:    fromConstants.theme,
        benefits: fromConstants.benefits,
      };
    }

    // 3. Dernier recours — log explicite, jamais silencieux
    console.warn(
      `[resolveTicketInfo] Type "${ticketTypeName}" introuvable dans le catalogue API ` +
      `et les constantes. Vérifiez la cohérence des noms entre la DB et le frontend.`,
    );
    if (catalog.length > 0) return toResolved(catalog[0]);
    return {
      id:       ticketTypes[0].id,
      name:     ticketTypes[0].name,
      price:    ticketTypes[0].price,
      theme:    ticketTypes[0].theme,
      benefits: ticketTypes[0].benefits,
    };
  };

  // ── Rendu ────────────────────────────────────────────────────────────────

  return (
    <div className="min-h-screen bg-brunch-cream pt-32 pb-20 px-6">
      <div className="max-w-4xl mx-auto">

        {/* État : vérification en cours */}
        {status === 'verifying' && (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="w-16 h-16 border-4 border-brunch-green border-t-transparent rounded-full animate-spin mb-6" />
            <h1 className="text-3xl font-serif font-bold text-brunch-dark">
              Finalisation…
            </h1>
            <p className="text-gray-400 mt-3 text-sm">Vérification du paiement en cours</p>
          </div>
        )}

        {/* État : erreur */}
        {status === 'error' && (
          <div className="bg-white p-8 rounded-[40px] text-center">
            <div className="w-60 h-60 flex items-center justify-center mx-auto">
              <Image src={ErrorIcon} alt="Erreur" width={240} height={240} />
            </div>
            <h1 className="text-3xl font-serif font-bold mb-4 text-brunch-dark">
              Une erreur est survenue
            </h1>
            <p className="text-gray-500 mb-2 max-w-md mx-auto">{error}</p>
            {transactionId && (
              <p className="text-sm text-gray-400 font-mono mb-4">
                TX : {transactionId}
              </p>
            )}
            <Link
              href="/billetterie"
              className="inline-flex items-center justify-center px-8 py-4 rounded-2xl
                bg-brunch-green text-white font-['Petrov_Sans'] font-bold text-sm
                tracking-wider uppercase transition-all duration-300
                hover:scale-105 hover:shadow-[0_15px_30px_rgba(23,163,74,0.3)]"
            >
              Retour à la billetterie
            </Link>
          </div>
        )}

        {/* État : succès */}
        {status === 'success' && (
          <div className="space-y-12">

            {/* En-tête */}
            <div className="text-center">
              <div className="inline-flex items-center gap-2 bg-green-50 text-brunch-green px-6 py-2 rounded-full mb-6 border border-green-100">
                <span className="text-xs font-bold uppercase tracking-widest text-green-600">
                  Paiement Confirmé
                </span>
              </div>
              <h1 className="text-5xl font-serif font-bold text-brunch-dark mb-4">
                Vos Billets !
              </h1>
              <p className="text-gray-500 max-w-lg mx-auto">
                Téléchargez vos billets ci-dessous.{' '}
                <br />
                <span className="text-red-500 font-bold">
                  Attention : conservez-les précieusement, le téléchargement est limité.
                </span>
              </p>
            </div>

            {/* Liste des billets */}
            <div className="space-y-20">
              {tickets.map((ticket, idx) => {
                const downloaded = isTicketDownloaded(idx);
                // ✅ resolveTicketInfo utilise le catalogue API en priorité
                const ticketInfo = resolveTicketInfo(ticket.ticketType);
                const theme      = themes[ticketInfo.theme] ?? themes.green;

                return (
                  <div key={`${ticket.ticketNumber}-${idx}`} className="flex flex-col items-center">

                    {/* Billet */}
                    <div className={`transition-all duration-500 ${downloaded ? 'opacity-40 grayscale pointer-events-none' : ''}`}>
                      <TicketPreview
                        ticketRef={(el) => { ticketRefs.current[idx] = el; }}
                        theme={theme}
                        currentTicketName={ticketInfo.name}
                        unitPrice={ticketInfo.price}
                        selectedId={ticketInfo.id}
                        qrValue={ticket.qrValue}
                        ticketNumber={ticket.ticketNumber}
                      />
                    </div>

                    {/* Zone sous le billet */}
                    {downloaded ? (
                      <div className="mt-8 flex flex-col items-center gap-3">
                        <div className="flex items-center gap-2 px-6 py-3 bg-gray-100 rounded-full">
                          <svg className="w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                          </svg>
                          <span className="text-gray-400 text-xs font-bold uppercase tracking-widest">Billet téléchargé</span>
                        </div>
                      </div>
                    ) : (
                      <button
                        onClick={() => handleDownload(idx, ticket.ticketNumber)}
                        className="mt-8 px-12 py-5 rounded-full text-sm font-bold uppercase tracking-widest transition-all bg-brunch-dark hover:bg-brunch-green text-white shadow-xl hover:shadow-brunch-green/20"
                      >
                        Télécharger le billet {ticket.ticketNumber}
                      </button>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Lien retour accueil */}
            <div className="text-center">
              <button
                onClick={() => router.push('/')}
                className="text-gray-400 border border-gray-400 px-4 py-2 rounded-2xl hover:text-brunch-dark font-bold uppercase tracking-widest text-[10px] transition-colors"
              >
                Retourner à l&apos;accueil
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}

// ─── Export avec Suspense (requis pour useSearchParams) ───────────────────────

export default function PaymentSuccessPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-brunch-cream" />}>
      <SuccessContent />
    </Suspense>
  );
}
