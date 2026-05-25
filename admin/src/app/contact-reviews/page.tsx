'use client';

import {
  CheckCircle2,
  Loader2,
  Mail,
  MailOpen,
  MessageSquare,
  RefreshCw,
  Search,
  Star,
} from 'lucide-react';

import { useContactReviews } from '@/features/contact-reviews/hooks/useContactReviews';
import { ContactCard }        from '@/features/contact-reviews/components/ContactCard';
import { ReviewCard }         from '@/features/contact-reviews/components/ReviewCard';
import { DeleteConfirmModal } from '@/features/contact-reviews/components/DeleteConfirmModal';
import { SuccessToast, ErrorToast } from '@/components/ui/Toast';

// ─── Small stat card ──────────────────────────────────────────────────────────

function StatPill({
  label,
  value,
  color = 'gray',
}: {
  label: string;
  value: number;
  color?: 'gray' | 'blue' | 'green' | 'orange';
}) {
  const colorMap: Record<string, string> = {
    gray:   'bg-gray-100 text-gray-600',
    blue:   'bg-blue-50  text-blue-700',
    green:  'bg-green-50 text-green-700',
    orange: 'bg-orange-50 text-orange-700',
  };
  return (
    <div className={`flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-bold ${colorMap[color]}`}>
      <span className="text-lg font-extrabold">{value}</span>
      <span className="font-medium opacity-80">{label}</span>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function ContactReviewsPage() {
  const {
    // Tab
    activeTab, setActiveTab,

    // Search
    searchQuery, setSearchQuery,

    // Reviews
    reviews, reviewsLoading, reviewFilter, setReviewFilter, reviewStats,
    toggleReviewApproval, confirmDeleteReview,

    // Contacts
    contacts, contactsLoading, contactFilter, setContactFilter, contactStats,
    updateContactStatus, confirmDeleteContact,

    // Delete modal
    deleteModalOpen, setDeleteModalOpen,
    selectedReview, selectedContact, handleDeleteConfirm,

    // Shared
    actionLoading, error, setError, success,
  } = useContactReviews();

  const isLoadingCurrent =
    (activeTab === 'contacts' && contactsLoading) ||
    (activeTab === 'reviews'  && reviewsLoading);

  return (
    <div className="p-8 max-w-[1200px] mx-auto space-y-8">

      {/* ── Toasts ── */}
      <SuccessToast message={success} />
      <ErrorToast  message={error}   onDismiss={() => setError(null)} />

      {/* ── Page header ── */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900 tracking-tight">
          Contacts &amp; Avis
        </h1>
        <p className="text-gray-500 mt-1">
          Gérez les messages reçus depuis le site et les avis des participants.
        </p>
      </div>

      {/* ── Stats row ── */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {/* Contact stats */}
        <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm flex flex-col gap-1">
          <div className="flex items-center gap-2 mb-1">
            <Mail className="w-4 h-4 text-blue-500" />
            <span className="text-xs font-semibold text-gray-400 uppercase tracking-widest">Messages</span>
          </div>
          <p className="text-3xl font-extrabold text-gray-900">{contactStats.total}</p>
          <div className="flex flex-wrap gap-1.5 mt-1">
            <StatPill label="Non-lus"  value={contactStats.unread}   color="blue"  />
            <StatPill label="Résolus" value={contactStats.resolved} color="green" />
          </div>
        </div>

        {/* Reviews stats */}
        <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm flex flex-col gap-1">
          <div className="flex items-center gap-2 mb-1">
            <Star className="w-4 h-4 text-amber-400" />
            <span className="text-xs font-semibold text-gray-400 uppercase tracking-widest">Avis</span>
          </div>
          <p className="text-3xl font-extrabold text-gray-900">{reviewStats.total}</p>
          <div className="flex flex-wrap gap-1.5 mt-1">
            <StatPill label="Approuvés" value={reviewStats.approved} color="green"  />
            <StatPill label="En attente" value={reviewStats.pending}  color="orange" />
          </div>
        </div>

        {/* Quick info cards */}
        <div className="bg-blue-600 text-white rounded-2xl p-5 shadow-sm flex flex-col justify-between col-span-2 md:col-span-2">
          <div className="flex items-center gap-2">
            <MessageSquare className="w-5 h-5 opacity-80" />
            <span className="text-sm font-bold opacity-90">Rappel</span>
          </div>
          <p className="text-sm opacity-80 mt-2 leading-relaxed">
            Les avis approuvés sont visibles sur le site vitrine. Les messages de contact sont privés.
          </p>
          <div className="mt-3 flex items-center gap-1.5 text-xs font-bold">
            <CheckCircle2 className="w-3.5 h-3.5" />
            {reviewStats.approved} avis publiés · {contactStats.unread} message{contactStats.unread > 1 ? 's' : ''} non-lu{contactStats.unread > 1 ? 's' : ''}
          </div>
        </div>
      </div>

      {/* ── Tabs + Search bar ── */}
      <div className="flex flex-col md:flex-row md:items-center gap-4">
        {/* Tabs */}
        <div className="flex bg-white border border-gray-200 rounded-2xl p-1 gap-1 shadow-sm w-fit">
          <button
            onClick={() => setActiveTab('contacts')}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold transition-all ${
              activeTab === 'contacts'
                ? 'bg-blue-600 text-white shadow'
                : 'text-gray-500 hover:text-gray-800 hover:bg-gray-50'
            }`}
          >
            <Mail className="w-4 h-4" />
            Messages
            {contactStats.unread > 0 && (
              <span className={`w-5 h-5 rounded-full text-[10px] font-extrabold flex items-center justify-center ${
                activeTab === 'contacts' ? 'bg-white text-blue-600' : 'bg-blue-100 text-blue-700'
              }`}>
                {contactStats.unread}
              </span>
            )}
          </button>
          <button
            onClick={() => setActiveTab('reviews')}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold transition-all ${
              activeTab === 'reviews'
                ? 'bg-blue-600 text-white shadow'
                : 'text-gray-500 hover:text-gray-800 hover:bg-gray-50'
            }`}
          >
            <Star className="w-4 h-4" />
            Avis
            {reviewStats.pending > 0 && (
              <span className={`w-5 h-5 rounded-full text-[10px] font-extrabold flex items-center justify-center ${
                activeTab === 'reviews' ? 'bg-white text-blue-600' : 'bg-orange-100 text-orange-700'
              }`}>
                {reviewStats.pending}
              </span>
            )}
          </button>
        </div>

        {/* Search */}
        <div className="relative flex-1 max-w-sm group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 group-focus-within:text-blue-500 transition-colors" />
          <input
            type="text"
            placeholder={activeTab === 'contacts' ? 'Nom, email, message…' : 'Auteur, contenu…'}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-11 pr-4 py-2.5 bg-white border border-gray-200 rounded-xl outline-none focus:border-blue-500 transition-all text-sm text-gray-800"
          />
        </div>

        {/* Filter chips */}
        <div className="flex items-center gap-2 flex-wrap">
          {activeTab === 'contacts' && (
            <>
              {(['all', 'unread', 'read', 'resolved'] as const).map((f) => (
                <button
                  key={f}
                  onClick={() => setContactFilter(f)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all border ${
                    contactFilter === f
                      ? 'bg-blue-600 text-white border-blue-600'
                      : 'bg-white text-gray-500 border-gray-200 hover:border-blue-300 hover:text-blue-600'
                  }`}
                >
                  {f === 'all' ? 'Tous' : f === 'unread' ? 'Non-lus' : f === 'read' ? 'Lus' : 'Résolus'}
                </button>
              ))}
            </>
          )}
          {activeTab === 'reviews' && (
            <>
              {(['all', 'approved', 'pending'] as const).map((f) => (
                <button
                  key={f}
                  onClick={() => setReviewFilter(f)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all border ${
                    reviewFilter === f
                      ? 'bg-blue-600 text-white border-blue-600'
                      : 'bg-white text-gray-500 border-gray-200 hover:border-blue-300 hover:text-blue-600'
                  }`}
                >
                  {f === 'all' ? 'Tous' : f === 'approved' ? 'Approuvés' : 'En attente'}
                </button>
              ))}
            </>
          )}
        </div>
      </div>

      {/* ── Content grid ── */}
      {isLoadingCurrent ? (
        <div className="flex items-center justify-center py-24">
          <Loader2 className="w-10 h-10 animate-spin text-blue-600" />
        </div>
      ) : (
        <>
          {/* Contacts tab */}
          {activeTab === 'contacts' && (
            <>
              {contacts.length === 0 ? (
                <EmptyState
                  icon={<MailOpen className="w-10 h-10 text-gray-300" />}
                  title="Aucun message"
                  description={
                    contactFilter !== 'all'
                      ? 'Aucun message pour ce filtre. Essayez "Tous".'
                      : 'Aucun message de contact pour le moment.'
                  }
                />
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                  {contacts.map((contact) => (
                    <ContactCard
                      key={contact.id}
                      contact={contact}
                      actionLoading={actionLoading}
                      onStatusChange={updateContactStatus}
                      onDelete={confirmDeleteContact}
                    />
                  ))}
                </div>
              )}
            </>
          )}

          {/* Reviews tab */}
          {activeTab === 'reviews' && (
            <>
              {reviews.length === 0 ? (
                <EmptyState
                  icon={<Star className="w-10 h-10 text-gray-300" />}
                  title="Aucun avis"
                  description={
                    reviewFilter !== 'all'
                      ? 'Aucun avis pour ce filtre. Essayez "Tous".'
                      : 'Aucun avis déposé pour le moment.'
                  }
                />
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                  {reviews.map((review) => (
                    <ReviewCard
                      key={review.id}
                      review={review}
                      actionLoading={actionLoading}
                      onToggleApproval={toggleReviewApproval}
                      onDelete={confirmDeleteReview}
                    />
                  ))}
                </div>
              )}
            </>
          )}
        </>
      )}

      {/* ── Delete modal ── */}
      <DeleteConfirmModal
        isOpen={deleteModalOpen}
        target={selectedReview ?? selectedContact}
        targetType={selectedReview ? 'review' : 'contact'}
        actionLoading={actionLoading}
        onClose={() => setDeleteModalOpen(false)}
        onConfirm={handleDeleteConfirm}
      />
    </div>
  );
}

// ─── Empty state helper ───────────────────────────────────────────────────────

function EmptyState({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="flex flex-col items-center justify-center py-24 text-center space-y-3">
      <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center">
        {icon}
      </div>
      <p className="text-lg font-bold text-gray-400">{title}</p>
      <p className="text-sm text-gray-400 max-w-xs">{description}</p>
    </div>
  );
}
