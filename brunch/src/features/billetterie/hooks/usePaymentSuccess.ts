import { useEffect, useState, useRef } from 'react';
import { ticketService } from '@/services/ticket.service';
import type { TicketResponse } from '@/types/billetterie';
import { STORAGE_KEYS } from '@/constants';
import { toPng } from 'html-to-image';
import { toast } from 'react-hot-toast';
import { useAppDispatch, useAppSelector } from '@/hooks/useRedux';
import {
  selectPendingParticipant,
  selectPendingTicketTypeId,
  selectPendingQuantity,
  clearPendingOrder,
} from '@/redux/slices/checkoutSlice';

export function usePaymentSuccess(transactionId: string | null) {
  const dispatch = useAppDispatch();

  // ✅ Lire la commande en attente depuis Redux (synchronisé avec sessionStorage)
  const pendingParticipant  = useAppSelector(selectPendingParticipant);
  const pendingTicketTypeId = useAppSelector(selectPendingTicketTypeId);
  const pendingQuantity     = useAppSelector(selectPendingQuantity);

  const [status, setStatus] = useState<'verifying' | 'success' | 'error'>('verifying');
  const [tickets, setTickets] = useState<TicketResponse[]>([]);
  const [error, setError] = useState<string>('');
  const [downloadedIndices, setDownloadedIndices] = useState<number[]>([]);
  const ticketRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (!transactionId) {
      setError('ID de transaction manquant.');
      setStatus('error');
      return;
    }

    const finalizeOrder = async () => {
      const cacheKey = `${STORAGE_KEYS.CACHE_TICKETS_PREFIX}${transactionId}`;
      const cached = localStorage.getItem(cacheKey);

      if (cached) {
        try {
          const parsed = JSON.parse(cached);
          if (parsed?.tickets?.length > 0) {
            setTickets(parsed.tickets);
            setStatus('success');
            return;
          }
        } catch {
          localStorage.removeItem(cacheKey);
        }
      }

      // ✅ Lire la session depuis Redux (premier passage post-paiement)
      const session = pendingParticipant && pendingTicketTypeId
        ? { participant: pendingParticipant, ticketTypeId: pendingTicketTypeId, quantity: pendingQuantity }
        : null;

      if (!session) {
        try {
          const recovered = await ticketService.recoverTickets(transactionId);
          if (recovered && recovered.length > 0) {
            const order = recovered[0];
            const mappedTickets = order.tickets.map((t) => ({
              ticketNumber: t.ticket_number,
              ticketIndex: t.ticket_index,
              ticketType: order.ticket_types.name,
              status: t.status as 'valid' | 'used' | 'cancelled',
              qrValue: t.qr_value,
              downloadedAt: t.downloaded_at ?? null,
              downloadedCnt: t.downloaded_cnt ?? 0,
            }));
            localStorage.setItem(cacheKey, JSON.stringify({ tickets: mappedTickets }));
            setTickets(mappedTickets);
            setStatus('success');
            return;
          }
        } catch (recoverErr) {
          console.warn('[usePaymentSuccess] Récupération en base échouée:', recoverErr);
        }

        setError(
          `Vos billets n'ont pas pu être trouvés. ` +
          `Si vous avez bien été débité, utilisez la fonctionnalité "Récupérer mon billet" ` +
          `avec cet identifiant : ${transactionId}`
        );
        setStatus('error');
        return;
      }

      try {
        const response = await ticketService.createOrder({
          transactionId,
          participant: session.participant,
          ticketTypeId: session.ticketTypeId,
          quantity: session.quantity,
        });

        if (!response.tickets || response.tickets.length === 0) {
          throw new Error('Aucun billet reçu du serveur.');
        }

        localStorage.setItem(cacheKey, JSON.stringify({ tickets: response.tickets }));
        setTickets(response.tickets);
        setStatus('success');

        // ✅ Nettoyer Redux (+ sessionStorage automatique via le slice)
        dispatch(clearPendingOrder());
      } catch (err: unknown) {
        setError((err as Error).message ?? 'Une erreur inattendue est survenue.');
        setStatus('error');
      }
    };

    finalizeOrder();
  }, [transactionId]);

  const handleDownload = async (index: number, ticketNumber: string) => {
    const el = ticketRefs.current[index];
    if (!el) {
      toast.error('Impossible de capturer le billet. Rechargez la page.');
      return;
    }

    try {
      toast.loading('Génération de votre billet…', { id: 'download' });

      const dataUrl = await toPng(el, {
        quality: 1.0,
        pixelRatio: 2,
        backgroundColor: '#f9f7f4',
      });

      const link = document.createElement('a');
      link.download = `Soxami-Ticket-${ticketNumber}.png`;
      link.href = dataUrl;
      link.click();

      try {
        await ticketService.markDownloaded(ticketNumber);
      } catch (markErr) {
        console.warn('markDownloaded échoué:', markErr);
      }

      const now = new Date().toISOString();
      setDownloadedIndices((prev) => [...prev, index]);

      setTickets((prev) =>
        prev.map((t, i) =>
          i === index ? { ...t, downloadedAt: now, downloadedCnt: (t.downloadedCnt ?? 0) + 1 } : t
        )
      );

      toast.success('Billet téléchargé !', { id: 'download' });

      const cacheKey = `${STORAGE_KEYS.CACHE_TICKETS_PREFIX}${transactionId}`;
      const cached = localStorage.getItem(cacheKey);
      const updatedTickets = tickets.map((t, i) =>
        i === index ? { ...t, downloadedAt: now } : t
      );
      localStorage.setItem(cacheKey, JSON.stringify({ tickets: updatedTickets }));

      if (cached) {
        try {
          const parsed = JSON.parse(cached);
          parsed.tickets = parsed.tickets.map((t: any, i: number) =>
            i === index ? { ...t, downloadedAt: now } : t
          );
          localStorage.setItem(cacheKey, JSON.stringify(parsed));
        } catch { /* ignore */ }
      }
    } catch (err) {
      toast.error('Échec du téléchargement. Réessayez.', { id: 'download' });
    }
  };

  const isTicketDownloaded = (idx: number) =>
    downloadedIndices.includes(idx) || !!tickets[idx]?.downloadedAt;

  return {
    status,
    tickets,
    error,
    ticketRefs,
    handleDownload,
    isTicketDownloaded
  };
}
