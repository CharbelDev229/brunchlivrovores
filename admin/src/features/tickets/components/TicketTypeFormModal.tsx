'use client';

import { X, Loader2 } from 'lucide-react';
import type { TicketType } from '@/types/billetterie';
import type { TicketTypeFormData } from '@/features/tickets/hooks/useTicketTypes';

interface TicketTypeFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedType: TicketType | null;
  formData: TicketTypeFormData;
  setFormData: (data: TicketTypeFormData) => void;
  onSubmit: (e: React.FormEvent) => void;
  actionLoading: boolean;
}

export const TicketTypeFormModal = ({
  isOpen,
  onClose,
  selectedType,
  formData,
  setFormData,
  onSubmit,
  actionLoading,
}: TicketTypeFormModalProps) => {
  if (!isOpen) return null;

  const field = (key: keyof TicketTypeFormData) => (value: string | number) =>
    setFormData({ ...formData, [key]: value });

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-gray-900/20 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white w-full max-w-xl rounded-[32px] border border-gray-200 overflow-hidden animate-in zoom-in-95 duration-200">

        {/* Header */}
        <div className="px-8 py-6 border-b border-gray-100 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">
              {selectedType ? 'Modifier le ticket' : 'Nouveau type de ticket'}
            </h2>
            <p className="text-sm text-gray-500 font-medium">Configurez les détails du billet</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-gray-50 rounded-full text-gray-400 transition-colors">
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={onSubmit} className="p-8 space-y-6">
          <div className="grid grid-cols-2 gap-6">

            {/* ID */}
            <div className="col-span-1">
              <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 ml-1">ID (Slug)</label>
              <input
                type="text" required value={formData.id}
                onChange={(e) => field('id')(e.target.value)}
                disabled={!!selectedType}
                className="w-full px-5 py-3 bg-gray-50 border border-gray-100 rounded-2xl focus:bg-white focus:border-blue-500 outline-none transition-all font-bold text-black disabled:opacity-50"
                placeholder="ex: classique, vip..."
              />
            </div>

            {/* Nom */}
            <div className="col-span-1">
              <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 ml-1">Nom du ticket</label>
              <input
                type="text" required value={formData.name}
                onChange={(e) => field('name')(e.target.value)}
                className="w-full px-5 py-3 bg-gray-50 border border-gray-100 rounded-2xl focus:bg-white focus:border-blue-500 outline-none transition-all font-medium text-black"
                placeholder="Ex: Pass VIP..."
              />
            </div>

            {/* Prix */}
            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 ml-1">Prix (FCFA)</label>
              <input
                type="number" required min={0} value={formData.price}
                onChange={(e) => field('price')(parseInt(e.target.value))}
                className="w-full px-5 py-3 bg-gray-50 border border-gray-100 rounded-2xl focus:bg-white focus:border-blue-500 outline-none transition-all font-bold text-lg text-black"
              />
            </div>

            {/* Quota */}
            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 ml-1">Quota (Max)</label>
              <input
                type="number" required min={1} value={formData.max_qty}
                onChange={(e) => field('max_qty')(parseInt(e.target.value))}
                className="w-full px-5 py-3 bg-gray-50 border border-gray-100 rounded-2xl focus:bg-white focus:border-blue-500 outline-none transition-all font-bold text-lg text-black"
              />
            </div>

            {/* Description */}
            <div className="col-span-2">
              <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 ml-1">Description</label>
              <textarea
                rows={3} value={formData.description}
                onChange={(e) => field('description')(e.target.value)}
                className="w-full px-5 py-3 bg-gray-50 border border-gray-100 rounded-2xl focus:bg-white focus:border-blue-500 outline-none transition-all font-medium resize-none text-black"
              />
            </div>

            {/* Thème */}
            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 ml-1">Thème visuel</label>
              <div className="flex gap-3 mt-2">
                {(['green', 'gold', 'bordeaux'] as const).map((t) => (
                  <button
                    key={t} type="button"
                    onClick={() => setFormData({ ...formData, theme: t })}
                    className={`w-10 h-10 rounded-xl border-2 transition-all 
                      ${t === 'green' ? 'bg-green-500' : t === 'gold' ? 'bg-yellow-500' : 'bg-red-700'}
                      ${formData.theme === t ? 'border-gray-900 scale-110' : 'border-transparent opacity-60'}`}
                  />
                ))}
              </div>
            </div>

            {/* Toggles */}
            <div className="flex flex-col gap-4 pt-4">
              {[
                { key: 'is_active' as const, label: 'Billet Actif', color: 'bg-green-500' },
                { key: 'is_sold_out' as const, label: 'Forcer "Sold Out"', color: 'bg-red-500', italic: true },
              ].map(({ key, label, color, italic }) => (
                <label key={key} className="flex items-center gap-3 cursor-pointer select-none group">
                  <div
                    onClick={() => setFormData({ ...formData, [key]: !formData[key] })}
                    className={`w-12 h-6 rounded-full relative transition-colors ${formData[key] ? color : 'bg-gray-200'}`}
                  >
                    <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all ${formData[key] ? 'left-7' : 'left-1'}`} />
                  </div>
                  <span className={`text-sm font-bold text-gray-600 group-hover:text-gray-900 transition-colors ${italic ? 'italic' : ''}`}>
                    {label}
                  </span>
                </label>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="pt-4 flex gap-3">
            <button
              type="button" onClick={onClose}
              className="flex-1 py-4 bg-gray-50 text-gray-500 font-bold rounded-2xl hover:bg-gray-100 transition-colors"
            >
              Annuler
            </button>
            <button
              type="submit" disabled={actionLoading}
              className="flex-[2] py-4 bg-blue-600 text-white font-bold rounded-2xl hover:bg-blue-700 transition-all flex items-center justify-center gap-2"
            >
              {actionLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : (selectedType ? 'Enregistrer' : 'Créer')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
