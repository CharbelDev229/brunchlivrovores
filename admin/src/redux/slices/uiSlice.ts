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
  sidebarOpen: boolean;
  theme: 'light' | 'dark';
  notifications: Notification[];
  activeModal: string | null;
}

// ─── Initial state ────────────────────────────────────────────────────────────

const initialState: UiState = {
  sidebarOpen: true,
  theme: 'light',
  notifications: [],
  activeModal: null,
};

// ─── Slice ────────────────────────────────────────────────────────────────────

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    toggleSidebar(state) {
      state.sidebarOpen = !state.sidebarOpen;
    },
    setSidebarOpen(state, action: PayloadAction<boolean>) {
      state.sidebarOpen = action.payload;
    },
    setTheme(state, action: PayloadAction<'light' | 'dark'>) {
      state.theme = action.payload;
    },
    openModal(state, action: PayloadAction<string>) {
      state.activeModal = action.payload;
    },
    closeModal(state) {
      state.activeModal = null;
    },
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
  },
});

// ─── Selectors ────────────────────────────────────────────────────────────────

export const selectSidebarOpen    = (state: RootState) => state.ui.sidebarOpen;
export const selectTheme          = (state: RootState) => state.ui.theme;
export const selectNotifications  = (state: RootState) => state.ui.notifications;
export const selectActiveModal    = (state: RootState) => state.ui.activeModal;

export const {
  toggleSidebar,
  setSidebarOpen,
  setTheme,
  openModal,
  closeModal,
  pushNotification,
  dismissNotification,
  clearAllNotifications,
} = uiSlice.actions;

export default uiSlice.reducer;
