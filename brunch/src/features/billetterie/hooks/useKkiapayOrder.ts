import { KKIAPAY_CONFIG } from '@/constants';
import useSiteContent from '@/hooks/useSiteContent';
import type { TicketType } from '@/types/billetterie';
import { useAppDispatch } from '@/hooks/useRedux';
import { savePendingOrder } from '@/redux/slices/checkoutSlice';

declare function openKkiapayWidget(options: Record<string, unknown>): void;

export const useKkiapayOrder = () => {
  const { settings } = useSiteContent();
  const dispatch     = useAppDispatch();

  const handleKkiapayOrder = (
    data: { firstName: string; lastName: string; email: string; phone?: string },
    currentTicket: TicketType,
    quantity: number,
  ) => {
    if (!currentTicket) return;

    // ✅ Sauvegarde dans Redux (qui sync aussi sessionStorage)
    dispatch(savePendingOrder({
      participant:  data,
      ticketTypeId: currentTicket.id,
      quantity,
    }));

    try {
      if (typeof openKkiapayWidget === 'undefined') {
        alert("Le module de paiement n'est pas encore chargé.");
        return;
      }

      openKkiapayWidget({
        amount:        currentTicket.price * quantity,
        key:           settings?.kkiapay_public_key || KKIAPAY_CONFIG.PUBLIC_KEY,
        sandbox:       settings?.kkiapay_is_sandbox ?? KKIAPAY_CONFIG.IS_SANDBOX,
        callback:      `${window.location.origin}/payment/success`,
        phone:         data.phone || '',
        email:         data.email,
        name:          `${data.firstName} ${data.lastName}`,
        data:          JSON.stringify({ ticketTypeId: currentTicket.id, quantity }),
        theme:         '#17A34A',
        position:      'center',
        paymentmethod: 'momo',
        countries:     ['BJ'],
      });
    } catch (e) {
      console.error('Erreur widget Kkiapay:', e);
    }
  };

  return { handleKkiapayOrder };
};
