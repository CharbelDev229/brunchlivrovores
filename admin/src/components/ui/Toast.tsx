'use client';

import { CheckCircle, AlertTriangle, X } from 'lucide-react';

interface ToastProps {
  message: string | null;
  onDismiss?: () => void;
}

export const SuccessToast = ({ message }: ToastProps) => {
  if (!message) return null;
  return (
    <div className="fixed top-8 right-8 z-50 animate-in fade-in slide-in-from-top-4 duration-300">
      <div className="bg-green-600 text-white px-6 py-4 rounded-2xl flex items-center gap-3">
        <CheckCircle className="w-6 h-6" />
        <span className="font-bold">{message}</span>
      </div>
    </div>
  );
};

export const ErrorToast = ({ message, onDismiss }: ToastProps) => {
  if (!message) return null;
  return (
    <div className="fixed bottom-8 right-8 z-50 animate-in fade-in slide-in-from-bottom-4 duration-300">
      <div className="bg-red-600 text-white px-6 py-4 rounded-2xl border border-red-500 flex items-center gap-3">
        <AlertTriangle className="w-6 h-6" />
        <div className="flex flex-col">
          <span className="font-bold">Erreur</span>
          <span className="text-xs opacity-90">{message}</span>
        </div>
        {onDismiss && (
          <button onClick={onDismiss} className="ml-2 p-1 hover:bg-white/10 rounded-lg">
            <X className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
};
