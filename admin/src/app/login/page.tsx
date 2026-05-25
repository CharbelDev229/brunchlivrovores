'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { RefreshCw, Lock, User } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '@/hooks/useRedux';
import {
  loginThunk,
  selectIsAuthenticated,
  selectAgent,
  selectAuthLoading,
  selectAuthError,
  clearError,
} from '@/redux/slices/authSlice';
import { useState } from 'react';

export default function LoginPage() {
  const router   = useRouter();
  const dispatch = useAppDispatch();

  const isAuth  = useAppSelector(selectIsAuthenticated);
  const agent   = useAppSelector(selectAgent);
  const loading = useAppSelector(selectAuthLoading);
  const error   = useAppSelector(selectAuthError);

  const [agentId, setAgentId]   = useState('');
  const [password, setPassword] = useState('');

  // Redirection intelligente selon le rôle de l'agent connecté
  useEffect(() => {
    if (isAuth && agent) {
      if (agent.role === 'agent') {
        router.replace('/scans/scanner');
      } else {
        router.replace('/dashboard');
      }
    }
  }, [isAuth, agent, router]);

  // Nettoyer l'erreur quand on quitte
  useEffect(() => () => { dispatch(clearError()); }, [dispatch]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    dispatch(loginThunk({ agentId, password }));
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f5f7fa] px-4">
      <div className="max-w-md w-full bg-white rounded-[32px] border border-gray-200 p-10">
        <div className="flex flex-col items-center mb-8">
          <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center mb-4">
            <svg className="w-10 h-10 text-white" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2L2 7L12 12L22 7L12 2Z" />
              <path d="M2 17L12 22L22 17M2 12L12 17L22 12" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">SƆ́ XÁ MÌ Admin</h1>
          <p className="text-gray-500 text-sm mt-1">Veuillez vous connecter pour continuer</p>
        </div>

        {error && (
          <div className="mb-6 p-3 bg-red-50 border border-red-100 text-red-600 text-sm rounded-xl text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-xs font-semibold text-gray-400 uppercase tracking-widest mb-2 ml-1">
              Identifiant Agent
            </label>
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text" required value={agentId}
                onChange={(e) => setAgentId(e.target.value)}
                className="w-full pl-12 pr-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all text-gray-700"
                placeholder="ID de l'agent"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-400 uppercase tracking-widest mb-2 ml-1">
              Mot de passe
            </label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="password" required value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-12 pr-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all text-gray-700"
                placeholder="••••••••"
              />
            </div>
          </div>

          <button
            type="submit" disabled={loading}
            className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition-all flex items-center justify-center gap-2 disabled:opacity-70"
          >
            {loading ? <RefreshCw className="w-5 h-5 animate-spin" /> : 'Se connecter'}
          </button>
        </form>
      </div>
    </div>
  );
}
