import type { PayloadAction } from '@reduxjs/toolkit';
import { createSlice } from '@reduxjs/toolkit';
import type { RootState } from '../store';
import type { TicketType } from '@/types/billetterie';

// ─── Types ────────────────────────────────────────────────────────────────────

interface BilletterieState {
  /** Cache local des types de tickets (évite les refetch inutiles entre pages) */
  ticketTypes: TicketType[];
  /** Dernier fetch timestamp — utilisé pour invalider le cache après 5 min */
  lastFetchedAt: number | null;
}

// ─── Initial state ────────────────────────────────────────────────────────────

const initialState: BilletterieState = {
  ticketTypes: [],
  lastFetchedAt: null,
};

const CACHE_TTL_MS = 5 * 60 * 1000; // 5 minutes

// ─── Slice ────────────────────────────────────────────────────────────────────

const billetterieSlice = createSlice({
  name: 'billetterie',
  initialState,
  reducers: {
    setTicketTypes(state, action: PayloadAction<TicketType[]>) {
      state.ticketTypes = action.payload;
      state.lastFetchedAt = Date.now();
    },
    invalidateTicketTypes(state) {
      state.ticketTypes = [];
      state.lastFetchedAt = null;
    },
    updateTicketTypeLocal(state, action: PayloadAction<TicketType>) {
      const idx = state.ticketTypes.findIndex((t) => t.id === action.payload.id);
      if (idx !== -1) state.ticketTypes[idx] = action.payload;
    },
    removeTicketTypeLocal(state, action: PayloadAction<string>) {
      state.ticketTypes = state.ticketTypes.filter((t) => t.id !== action.payload);
    },
  },
});

// ─── Selectors ────────────────────────────────────────────────────────────────

export const selectTicketTypes = (state: RootState) => state.billetterie.ticketTypes;

/** True si le cache est encore valide (< 5 min) */
export const selectTicketTypesStale = (state: RootState): boolean => {
  const { lastFetchedAt } = state.billetterie;
  if (!lastFetchedAt) return true;
  return Date.now() - lastFetchedAt > CACHE_TTL_MS;
};

export const {
  setTicketTypes,
  invalidateTicketTypes,
  updateTicketTypeLocal,
  removeTicketTypeLocal,
} = billetterieSlice.actions;

export default billetterieSlice.reducer;
