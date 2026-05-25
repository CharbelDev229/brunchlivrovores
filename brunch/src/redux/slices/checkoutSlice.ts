import type { PayloadAction } from '@reduxjs/toolkit';
import { createSlice } from '@reduxjs/toolkit';
import type { RootState } from '../store';
import { STORAGE_KEYS } from '@/constants';

// ─── Types ────────────────────────────────────────────────────────────────────

interface ParticipantData {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
}

interface AuthState {
  /** Données du participant stockées en session avant paiement */
  pendingParticipant: ParticipantData | null;
  pendingTicketTypeId: string | null;
  pendingQuantity: number;
}

// ─── Initial state — hydraté depuis sessionStorage ────────────────────────────

function hydrate(): AuthState {
  if (typeof window === 'undefined') {
    return { pendingParticipant: null, pendingTicketTypeId: null, pendingQuantity: 1 };
  }
  try {
    const raw = sessionStorage.getItem(STORAGE_KEYS.PARTICIPANT_DATA);
    return {
      pendingParticipant:  raw ? (JSON.parse(raw) as ParticipantData) : null,
      pendingTicketTypeId: sessionStorage.getItem(STORAGE_KEYS.SELECTED_TICKET_TYPE),
      pendingQuantity:     parseInt(sessionStorage.getItem(STORAGE_KEYS.QUANTITY) ?? '1', 10),
    };
  } catch {
    return { pendingParticipant: null, pendingTicketTypeId: null, pendingQuantity: 1 };
  }
}

const initialState: AuthState = hydrate();

// ─── Slice ────────────────────────────────────────────────────────────────────

const checkoutSlice = createSlice({
  name: 'checkout',
  initialState,
  reducers: {
    savePendingOrder(
      state,
      action: PayloadAction<{
        participant: ParticipantData;
        ticketTypeId: string;
        quantity: number;
      }>,
    ) {
      const { participant, ticketTypeId, quantity } = action.payload;
      state.pendingParticipant  = participant;
      state.pendingTicketTypeId = ticketTypeId;
      state.pendingQuantity     = quantity;
      // Persister dans sessionStorage pour survivre à la redirection Kkiapay
      if (typeof window !== 'undefined') {
        sessionStorage.setItem(STORAGE_KEYS.PARTICIPANT_DATA,    JSON.stringify(participant));
        sessionStorage.setItem(STORAGE_KEYS.SELECTED_TICKET_TYPE, ticketTypeId);
        sessionStorage.setItem(STORAGE_KEYS.QUANTITY,             quantity.toString());
      }
    },
    clearPendingOrder(state) {
      state.pendingParticipant  = null;
      state.pendingTicketTypeId = null;
      state.pendingQuantity     = 1;
      if (typeof window !== 'undefined') {
        sessionStorage.removeItem(STORAGE_KEYS.PARTICIPANT_DATA);
        sessionStorage.removeItem(STORAGE_KEYS.SELECTED_TICKET_TYPE);
        sessionStorage.removeItem(STORAGE_KEYS.QUANTITY);
      }
    },
  },
});

// ─── Selectors ────────────────────────────────────────────────────────────────

export const selectPendingParticipant  = (state: RootState) => state.checkout.pendingParticipant;
export const selectPendingTicketTypeId = (state: RootState) => state.checkout.pendingTicketTypeId;
export const selectPendingQuantity     = (state: RootState) => state.checkout.pendingQuantity;
export const selectHasPendingOrder     = (state: RootState) =>
  !!state.checkout.pendingParticipant && !!state.checkout.pendingTicketTypeId;

export const { savePendingOrder, clearPendingOrder } = checkoutSlice.actions;
export default checkoutSlice.reducer;
