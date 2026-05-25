import type { PayloadAction } from '@reduxjs/toolkit';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { adminService, type LoginResponse } from '@/services/admin.service';
import { STORAGE_KEYS } from '@/constants';
import type { RootState } from '../store';

// ─── Types ────────────────────────────────────────────────────────────────────

export interface AuthAgent {
  name: string;
  role: 'agent' | 'admin';
}

interface AuthState {
  agent: AuthAgent | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}

// ─── Initial state — hydraté depuis localStorage ──────────────────────────────

const tokenFromStorage =
  typeof window !== 'undefined'
    ? localStorage.getItem(STORAGE_KEYS.AUTH_TOKEN)
    : null;

const nameFromStorage =
  typeof window !== 'undefined'
    ? localStorage.getItem('admin_name')
    : null;

// ✅ Fix : le rôle doit être stocké ET relu depuis le localStorage
// (ne jamais hardcoder 'admin' — un agent peut se reconnecter)
const roleFromStorage =
  typeof window !== 'undefined'
    ? (localStorage.getItem('admin_role') as 'agent' | 'admin' | null) ?? 'agent'
    : 'agent';

const initialState: AuthState = {
  agent: nameFromStorage
    ? { name: nameFromStorage, role: roleFromStorage }
    : null,
  token: tokenFromStorage,
  isAuthenticated: !!tokenFromStorage,
  isLoading: false,
  error: null,
};

// ─── Async thunk ──────────────────────────────────────────────────────────────

export const loginThunk = createAsyncThunk<
  LoginResponse,
  { agentId: string; password: string },
  { rejectValue: string }
>('auth/login', async ({ agentId, password }, { rejectWithValue }) => {
  try {
    return await adminService.login(agentId, password);
  } catch (err: unknown) {
    const message = (err as { message?: string }).message ?? 'Identifiants invalides';
    return rejectWithValue(message);
  }
});

// ─── Slice ────────────────────────────────────────────────────────────────────

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout(state) {
      state.agent = null;
      state.token = null;
      state.isAuthenticated = false;
      state.error = null;
      if (typeof window !== 'undefined') {
        localStorage.removeItem(STORAGE_KEYS.AUTH_TOKEN);
        localStorage.removeItem('admin_name');
      }
    },
    clearError(state) {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginThunk.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(loginThunk.fulfilled, (state, action: PayloadAction<LoginResponse>) => {
        state.agent = action.payload.agent;
        state.token = action.payload.accessToken;
        state.isAuthenticated = true;
        state.isLoading = false;
        if (typeof window !== 'undefined') {
          localStorage.setItem(STORAGE_KEYS.AUTH_TOKEN, action.payload.accessToken);
          localStorage.setItem('admin_name', action.payload.agent.name);
          // ✅ Stocker le rôle pour hydratation correcte au rechargement de page
          localStorage.setItem('admin_role', action.payload.agent.role);
        }
      })
      .addCase(loginThunk.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload ?? 'Erreur de connexion';
      });
  },
});

// ─── Selectors ────────────────────────────────────────────────────────────────

export const selectAgent          = (state: RootState) => state.auth.agent;
export const selectToken          = (state: RootState) => state.auth.token;
export const selectIsAuthenticated = (state: RootState) => state.auth.isAuthenticated;
export const selectAuthLoading    = (state: RootState) => state.auth.isLoading;
export const selectAuthError      = (state: RootState) => state.auth.error;

export const { logout, clearError } = authSlice.actions;
export default authSlice.reducer;
