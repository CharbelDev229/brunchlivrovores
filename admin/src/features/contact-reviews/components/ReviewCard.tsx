'use client';

import { CheckCircle, Clock, Star, Trash2 } from 'lucide-react';
import type { Review } from '@/types/api.types';

interface ReviewCardProps {
  review: Review;
  actionLoading: boolean;
  onToggleApproval: (review: Review) => void;
  onDelete: (review: Review) => void;
}

/** Renders a star rating (1-5), safe against null/0 values */
function StarRating({ value }: { value: number }) {
  const safeValue = Math.min(5, Math.max(0, Math.round(value || 0)));
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }, (_, i) => (
        <Star
          key={i}
          className={`w-3.5 h-3.5 ${
            i < safeValue
              ? 'text-amber-400 fill-amber-400'
              : 'text-gray-200 fill-gray-200'
          }`}
        />
      ))}
      <span className="ml-1.5 text-[11px] text-gray-400 font-medium">
        {safeValue}/5
      </span>
    </div>
  );
}

export function ReviewCard({ review, actionLoading, onToggleApproval, onDelete }: ReviewCardProps) {
  // Defensive normalization — some DB schemas use 'name' instead of 'author'.
  // Explicit ternary chains are used so TypeScript narrows the types correctly.
  const rawName: string | null | undefined = review.author ?? review.name;
  const displayName: string    = rawName != null && rawName !== '' ? rawName : 'Anonyme';
  const displayRating: number  = typeof review.rating === 'number' ? review.rating : 0;
  const displayContent: string = review.content  != null ? review.content  : '(aucun contenu)';
  const isApproved: boolean    = review.is_approved === true;

  const formattedDate = review.created_at
    ? new Date(review.created_at).toLocaleDateString('fr-FR', {
        day:   '2-digit',
        month: 'long',
        year:  'numeric',
      })
    : '—';

  return (
    <div
      className={`bg-white rounded-2xl p-5 border transition-all ${
        isApproved
          ? 'border-green-100 shadow-sm'
          : 'border-orange-100 shadow-sm'
      }`}
    >
      {/* Header row */}
      <div className="flex items-start justify-between gap-4">
        {/* Avatar + author */}
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-sm shrink-0">
            {displayName.charAt(0).toUpperCase()}
          </div>
          <div className="min-w-0">
            <p className="font-bold text-gray-900 text-sm truncate">{displayName}</p>
            <p className="text-[11px] text-gray-400 mt-0.5">{formattedDate}</p>
          </div>
        </div>

        {/* Status badge */}
        <span
          className={`shrink-0 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold ${
            isApproved
              ? 'bg-green-50 text-green-700'
              : 'bg-orange-50 text-orange-700'
          }`}
        >
          {isApproved ? (
            <><CheckCircle className="w-3 h-3" /> Approuvé</>
          ) : (
            <><Clock className="w-3 h-3" /> En attente</>
          )}
        </span>
      </div>

      {/* Stars + content */}
      <div className="mt-3 space-y-2">
        <StarRating value={displayRating} />
        <p className="text-sm text-gray-600 leading-relaxed line-clamp-3">
          {displayContent}
        </p>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2 mt-4 pt-4 border-t border-gray-50">
        <button
          onClick={() => onToggleApproval(review)}
          disabled={actionLoading}
          className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all ${
            isApproved
              ? 'bg-orange-50 text-orange-600 hover:bg-orange-100'
              : 'bg-green-50 text-green-700 hover:bg-green-100'
          }`}
        >
          {isApproved ? 'Masquer' : 'Approuver'}
        </button>
        <button
          onClick={() => onDelete(review)}
          disabled={actionLoading}
          className="p-2 rounded-xl text-gray-400 hover:bg-red-50 hover:text-red-600 transition-all"
          title="Supprimer cet avis"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
