'use client';

import { AlertTriangle, Loader2 } from 'lucide-react';
import type { TicketType } from '@/types/billetterie';

interface TicketTypeDeleteModalProps {
  isOpen: boolean;
  selectedType: TicketType | null;
  onClose: () => void;
  onConfirm: () => void;
  actionLoading: boolean;
}

export const TicketTypeDeleteModal = ({
  isOpen,
  selectedType,
  onClose,
  onConfirm,
  actionLoading,
}: TicketTypeDeleteModalProps) => {
  if (!isOpen || !selectedType) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-gray-900/20 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white w-full max-w-sm rounded-[32px] border border-gray-200 p-8 animate-in zoom-in-95 duration-200 text-center">
        <div className="w-20 h-20 bg-red-50 text-red-600 rounded-full flex items-center justify-center mx-auto mb-6">
          <AlertTriangle className="w-10 h-10" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Confirmer</h2>
        <p className="text-gray-500 text-sm font-medium mb-8 leading-relaxed">
          Supprimer <span className="font-bold text-gray-900">"{selectedType.name}"</span> ?
        </p>
        <div className="flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 py-3.5 bg-gray-50 text-gray-500 font-bold rounded-2xl hover:bg-gray-100 transition-colors"
          >
            Annuler
          </button>
          <button
            onClick={onConfirm}
            disabled={actionLoading}
            className="flex-1 py-3.5 bg-red-600 text-white font-bold rounded-2xl hover:bg-red-700 transition-all flex items-center justify-center gap-2"
          >
            {actionLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Supprimer'}
          </button>
        </div>
      </div>
    </div>
  );
};
