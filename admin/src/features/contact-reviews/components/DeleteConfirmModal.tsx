'use client';

import { AlertTriangle, Loader2, Trash2, X } from 'lucide-react';
import type { Contact, Review } from '@/types/api.types';

interface DeleteConfirmModalProps {
  isOpen:        boolean;
  target:        Review | Contact | null;
  targetType:    'review' | 'contact';
  actionLoading: boolean;
  onClose:       () => void;
  onConfirm:     () => void;
}

function getTargetLabel(target: Review | Contact, type: 'review' | 'contact'): string {
  if (type === 'review') {
    return `l'avis de « ${(target as Review).author} »`;
  }
  return `le message de « ${(target as Contact).name} »`;
}

export function DeleteConfirmModal({
  isOpen,
  target,
  targetType,
  actionLoading,
  onClose,
  onConfirm,
}: DeleteConfirmModalProps) {
  if (!isOpen || !target) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40"
        onClick={onClose}
      />

      {/* Dialog */}
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md p-8 animate-in fade-in zoom-in-95 duration-200">
          {/* Icon */}
          <div className="w-14 h-14 rounded-full bg-red-50 flex items-center justify-center mx-auto mb-5">
            <AlertTriangle className="w-7 h-7 text-red-500" />
          </div>

          {/* Title */}
          <h3 className="text-xl font-bold text-gray-900 text-center mb-2">
            Confirmer la suppression
          </h3>
          <p className="text-sm text-gray-500 text-center leading-relaxed">
            Vous êtes sur le point de supprimer{' '}
            <span className="font-semibold text-gray-700">
              {getTargetLabel(target, targetType)}
            </span>
            . Cette action est <span className="text-red-600 font-semibold">irréversible</span>.
          </p>

          {/* Actions */}
          <div className="flex gap-3 mt-8">
            <button
              onClick={onClose}
              disabled={actionLoading}
              className="flex-1 py-3 rounded-2xl border border-gray-200 text-gray-600 font-bold text-sm hover:bg-gray-50 transition-all flex items-center justify-center gap-2"
            >
              <X className="w-4 h-4" />
              Annuler
            </button>
            <button
              onClick={onConfirm}
              disabled={actionLoading}
              className="flex-1 py-3 rounded-2xl bg-red-600 text-white font-bold text-sm hover:bg-red-700 transition-all flex items-center justify-center gap-2"
            >
              {actionLoading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Trash2 className="w-4 h-4" />
              )}
              Supprimer
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
