'use client';

import { CheckCircle, Mail, MailOpen, Phone, Trash2 } from 'lucide-react';
import type { Contact, ContactStatus } from '@/types/api.types';

interface ContactCardProps {
  contact: Contact;
  actionLoading: boolean;
  onStatusChange: (contact: Contact, status: ContactStatus) => void;
  onDelete: (contact: Contact) => void;
}

const STATUS_CONFIG: Record<
  ContactStatus,
  { label: string; bg: string; text: string }
> = {
  unread:   { label: 'Non-lu',  bg: 'bg-blue-50',   text: 'text-blue-700'  },
  read:     { label: 'Lu',      bg: 'bg-gray-100',   text: 'text-gray-600'  },
  resolved: { label: 'Résolu',  bg: 'bg-green-50',   text: 'text-green-700' },
};

export function ContactCard({ contact, actionLoading, onStatusChange, onDelete }: ContactCardProps) {
  // Guard against unexpected/null status values coming from the DB
  const safeStatus: ContactStatus =
    contact.status && contact.status in STATUS_CONFIG
      ? contact.status
      : 'unread';

  const cfg = STATUS_CONFIG[safeStatus];

  const formattedDate = new Date(contact.created_at).toLocaleDateString('fr-FR', {
    day:   '2-digit',
    month: 'long',
    year:  'numeric',
    hour:  '2-digit',
    minute:'2-digit',
  });

  return (
    <div
      className={`bg-white rounded-2xl p-5 border transition-all ${
        safeStatus === 'unread'
          ? 'border-blue-200 shadow-md ring-1 ring-blue-100'
          : 'border-gray-100 shadow-sm'
      }`}
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        {/* Avatar + name */}
        <div className="flex items-center gap-3 min-w-0">
          <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm shrink-0 ${
            safeStatus === 'unread' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-500'
          }`}>
            {contact.name.charAt(0).toUpperCase()}
          </div>
          <div className="min-w-0">
            <p className="font-bold text-gray-900 text-sm truncate">{contact.name}</p>
            <p className="text-[11px] text-gray-400 mt-0.5">{formattedDate}</p>
          </div>
        </div>

        {/* Status badge */}
        <span className={`shrink-0 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold ${cfg.bg} ${cfg.text}`}>
          {safeStatus === 'unread'   && <Mail        className="w-3 h-3" />}
          {safeStatus === 'read'     && <MailOpen    className="w-3 h-3" />}
          {safeStatus === 'resolved' && <CheckCircle className="w-3 h-3" />}
          {cfg.label}
        </span>
      </div>

      {/* Contact info */}
      <div className="mt-3 flex flex-wrap gap-3 text-xs text-gray-500">
        <a
          href={`mailto:${contact.email}`}
          className="flex items-center gap-1.5 hover:text-blue-600 transition-colors"
        >
          <Mail className="w-3 h-3" />
          {contact.email}
        </a>
        {contact.phone && (
          <a
            href={`tel:${contact.phone}`}
            className="flex items-center gap-1.5 hover:text-blue-600 transition-colors"
          >
            <Phone className="w-3 h-3" />
            {contact.phone}
          </a>
        )}
      </div>

      {/* Message */}
      <p className="mt-3 text-sm text-gray-700 leading-relaxed bg-gray-50 rounded-xl px-4 py-3 line-clamp-4">
        {contact.message}
      </p>

      {/* Actions */}
      <div className="flex items-center gap-2 mt-4 pt-4 border-t border-gray-50">
        {safeStatus !== 'read' && (
          <button
            onClick={() => onStatusChange(contact, 'read')}
            disabled={actionLoading}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold bg-gray-100 text-gray-600 hover:bg-gray-200 transition-all"
          >
            <MailOpen className="w-3.5 h-3.5" />
            Marquer lu
          </button>
        )}
        {safeStatus !== 'resolved' && (
          <button
            onClick={() => onStatusChange(contact, 'resolved')}
            disabled={actionLoading}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold bg-green-50 text-green-700 hover:bg-green-100 transition-all"
          >
            <CheckCircle className="w-3.5 h-3.5" />
            Résoudre
          </button>
        )}
        {safeStatus === 'resolved' && (
          <button
            onClick={() => onStatusChange(contact, 'unread')}
            disabled={actionLoading}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold bg-blue-50 text-blue-600 hover:bg-blue-100 transition-all"
          >
            <Mail className="w-3.5 h-3.5" />
            Rouvrir
          </button>
        )}
        <div className="flex-1" />
        <button
          onClick={() => onDelete(contact)}
          disabled={actionLoading}
          className="p-2 rounded-xl text-gray-400 hover:bg-red-50 hover:text-red-600 transition-all"
          title="Supprimer ce message"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
