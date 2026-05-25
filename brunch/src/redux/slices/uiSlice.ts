import type { PayloadAction } from '@reduxjs/toolkit';
import { createSlice } from '@reduxjs/toolkit';
import type { RootState } from '../store';

// ─── Types ────────────────────────────────────────────────────────────────────

type NotificationType = 'success' | 'error' | 'info' | 'warning';

export interface Notification {
  id: string;
  type: NotificationType;
  message: string;
}

interface UiState {
  /** Notifications toast globales */
  notifications: Notification[];
  /** Modal active (ex: 'ticket-recovery', 'scan-modal') */
  activeModal: string | null;
}

const initialState: UiState = {
  notifications: [],
  activeModal: null,
};

// ─── Slice ────────────────────────────────────────────────────────────────────

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    pushNotification(state, action: PayloadAction<Omit<Notification, 'id'>>) {
      const id = `notif-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      state.notifications.push({ id, ...action.payload });
    },
    dismissNotification(state, action: PayloadAction<string>) {
      state.notifications = state.notifications.filter((n) => n.id !== action.payload);
    },
    clearAllNotifications(state) {
      state.notifications = [];
    },
    openModal(state, action: PayloadAction<string>) {
      state.activeModal = action.payload;
    },
    closeModal(state) {
      state.activeModal = null;
    },
  },
});

// ─── Selectors ────────────────────────────────────────────────────────────────

export const selectNotifications = (state: RootState) => state.ui.notifications;
export const selectActiveModal   = (state: RootState) => state.ui.activeModal;

export const {
  pushNotification,
  dismissNotification,
  clearAllNotifications,
  openModal,
  closeModal,
} = uiSlice.actions;

export default uiSlice.reducer;
