import type { PayloadAction } from '@reduxjs/toolkit';
import { createSlice } from '@reduxjs/toolkit';
import type { RootState } from '../store';
import type { TicketType } from '@/types/billetterie';

// ─── Types ────────────────────────────────────────────────────────────────────

interface TicketCatalogState {
  /** Cache des types de tickets récupérés depuis l'API */
  items: TicketType[];
  lastFetchedAt: number | null;
}

const CACHE_TTL_MS = 5 * 60 * 1000; // 5 minutes

// ─── Initial state ────────────────────────────────────────────────────────────

const initialState: TicketCatalogState = {
  items: [],
  lastFetchedAt: null,
};

// ─── Slice ────────────────────────────────────────────────────────────────────

const ticketCatalogSlice = createSlice({
  name: 'ticketCatalog',
  initialState,
  reducers: {
    setTicketTypes(state, action: PayloadAction<TicketType[]>) {
      state.items        = action.payload;
      state.lastFetchedAt = Date.now();
    },
    invalidateCache(state) {
      state.items        = [];
      state.lastFetchedAt = null;
    },
  },
});

// ─── Selectors ────────────────────────────────────────────────────────────────

export const selectTicketCatalog = (state: RootState) => state.ticketCatalog.items;

export const selectCatalogIsStale = (state: RootState): boolean => {
  const { lastFetchedAt } = state.ticketCatalog;
  if (!lastFetchedAt) return true;
  return Date.now() - lastFetchedAt > CACHE_TTL_MS;
};

export const { setTicketTypes, invalidateCache } = ticketCatalogSlice.actions;
export default ticketCatalogSlice.reducer;
