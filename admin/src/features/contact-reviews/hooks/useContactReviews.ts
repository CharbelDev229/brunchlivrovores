'use client';

import { useCallback, useEffect, useState } from 'react';
import { adminService } from '@/services/admin.service';
import type { Review, Contact, ContactStatus } from '@/types/api.types';

// ─── Local state shape ────────────────────────────────────────────────────────

type ReviewFilter   = 'all' | 'approved' | 'pending';
type ContactFilter  = ContactStatus | 'all';

export function useContactReviews() {
  // ── Reviews state ──────────────────────────────────────────────────────────
  const [reviews, setReviews]               = useState<Review[]>([]);
  const [reviewsLoading, setReviewsLoading] = useState(true);
  const [reviewFilter, setReviewFilter]     = useState<ReviewFilter>('all');

  // ── Contacts state ─────────────────────────────────────────────────────────
  const [contacts, setContacts]               = useState<Contact[]>([]);
  const [contactsLoading, setContactsLoading] = useState(true);
  const [contactFilter, setContactFilter]     = useState<ContactFilter>('all');

  // ── Shared UI state ────────────────────────────────────────────────────────
  const [activeTab, setActiveTab]           = useState<'contacts' | 'reviews'>('contacts');
  const [searchQuery, setSearchQuery]       = useState('');
  const [actionLoading, setActionLoading]   = useState(false);
  const [error, setError]                   = useState<string | null>(null);
  const [success, setSuccess]               = useState<string | null>(null);
  const [selectedContact, setSelectedContact] = useState<Contact | null>(null);
  const [selectedReview, setSelectedReview]   = useState<Review | null>(null);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);

  // Auto-dismiss success toast after 3 s
  useEffect(() => {
    if (!success) return;
    const timer = setTimeout(() => setSuccess(null), 3000);
    return () => clearTimeout(timer);
  }, [success]);

  // ── Data fetching ──────────────────────────────────────────────────────────

  const fetchReviews = useCallback(async () => {
    setReviewsLoading(true);
    try {
      const data = await adminService.getReviews();
      setReviews(data);
    } catch (err: unknown) {
      setError((err as { message?: string }).message ?? 'Impossible de charger les avis.');
    } finally {
      setReviewsLoading(false);
    }
  }, []);

  const fetchContacts = useCallback(async () => {
    setContactsLoading(true);
    try {
      const data = await adminService.getContacts();
      setContacts(data as Contact[]);
    } catch (err: unknown) {
      setError((err as { message?: string }).message ?? 'Impossible de charger les messages.');
    } finally {
      setContactsLoading(false);
    }
  }, []);

  useEffect(() => { fetchReviews();  }, [fetchReviews]);
  useEffect(() => { fetchContacts(); }, [fetchContacts]);

  // ── Reviews actions ────────────────────────────────────────────────────────

  const toggleReviewApproval = async (review: Review) => {
    setActionLoading(true);
    try {
      const updated = await adminService.approveReview(review.id, !review.is_approved);
      setReviews((prev) => prev.map((r) => (r.id === review.id ? updated : r)));
      setSuccess(updated.is_approved ? 'Avis approuvé ✓' : 'Avis masqué');
    } catch (err: unknown) {
      setError((err as { message?: string }).message ?? 'Erreur lors de la mise à jour.');
    } finally {
      setActionLoading(false);
    }
  };

  const confirmDeleteReview = (review: Review) => {
    setSelectedReview(review);
    setSelectedContact(null);
    setDeleteModalOpen(true);
  };

  // ── Contacts actions ───────────────────────────────────────────────────────

  const updateContactStatus = async (contact: Contact, status: ContactStatus) => {
    setActionLoading(true);
    try {
      const updated = await adminService.updateContactStatus(contact.id, status);
      setContacts((prev) => prev.map((c) => (c.id === contact.id ? updated : c)));
      const labels: Record<ContactStatus, string> = {
        unread:   'Marqué non-lu',
        read:     'Marqué comme lu ✓',
        resolved: 'Marqué comme résolu ✓',
      };
      setSuccess(labels[status]);
    } catch (err: unknown) {
      setError((err as { message?: string }).message ?? 'Erreur lors de la mise à jour.');
    } finally {
      setActionLoading(false);
    }
  };

  const confirmDeleteContact = (contact: Contact) => {
    setSelectedContact(contact);
    setSelectedReview(null);
    setDeleteModalOpen(true);
  };

  // ── Delete confirmation ────────────────────────────────────────────────────

  const handleDeleteConfirm = async () => {
    setActionLoading(true);
    try {
      if (selectedReview) {
        await adminService.deleteReview(selectedReview.id);
        setReviews((prev) => prev.filter((r) => r.id !== selectedReview.id));
        setSuccess('Avis supprimé.');
      } else if (selectedContact) {
        await adminService.deleteContact(selectedContact.id);
        setContacts((prev) => prev.filter((c) => c.id !== selectedContact.id));
        setSuccess('Message supprimé.');
      }
      setDeleteModalOpen(false);
    } catch (err: unknown) {
      setError((err as { message?: string }).message ?? 'Erreur lors de la suppression.');
    } finally {
      setActionLoading(false);
      setSelectedReview(null);
      setSelectedContact(null);
    }
  };

  // ── Filtered lists ─────────────────────────────────────────────────────────

  const filteredReviews = reviews.filter((r) => {
    const matchesFilter =
      reviewFilter === 'all' ||
      (reviewFilter === 'approved' && r.is_approved) ||
      (reviewFilter === 'pending'  && !r.is_approved);

    const q = searchQuery.toLowerCase();
    const matchesSearch =
      !q ||
      r.author.toLowerCase().includes(q) ||
      r.content.toLowerCase().includes(q);

    return matchesFilter && matchesSearch;
  });

  const filteredContacts = contacts.filter((c) => {
    const matchesFilter =
      contactFilter === 'all' || c.status === contactFilter;

    const q = searchQuery.toLowerCase();
    const matchesSearch =
      !q ||
      c.name.toLowerCase().includes(q) ||
      c.email.toLowerCase().includes(q) ||
      c.message.toLowerCase().includes(q);

    return matchesFilter && matchesSearch;
  });

  // ── Stats counters ─────────────────────────────────────────────────────────

  const reviewStats = {
    total:    reviews.length,
    approved: reviews.filter((r) =>  r.is_approved).length,
    pending:  reviews.filter((r) => !r.is_approved).length,
  };

  const contactStats = {
    total:    contacts.length,
    unread:   contacts.filter((c) => c.status === 'unread').length,
    read:     contacts.filter((c) => c.status === 'read').length,
    resolved: contacts.filter((c) => c.status === 'resolved').length,
  };

  return {
    // Tab
    activeTab,
    setActiveTab,

    // Search
    searchQuery,
    setSearchQuery,

    // Reviews
    reviews: filteredReviews,
    reviewsLoading,
    reviewFilter,
    setReviewFilter,
    reviewStats,
    toggleReviewApproval,
    confirmDeleteReview,

    // Contacts
    contacts: filteredContacts,
    contactsLoading,
    contactFilter,
    setContactFilter,
    contactStats,
    updateContactStatus,
    confirmDeleteContact,

    // Delete modal
    deleteModalOpen,
    setDeleteModalOpen,
    selectedReview,
    selectedContact,
    handleDeleteConfirm,

    // Shared
    actionLoading,
    error,
    setError,
    success,
  };
}
