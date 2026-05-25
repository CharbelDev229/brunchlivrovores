'use client';

import { Ticket, CheckCircle, XCircle, Edit2, Trash2, Loader2 } from 'lucide-react';
import type { TicketType } from '@/types/billetterie';

interface TicketTypeTableProps {
  ticketTypes: TicketType[];
  loading: boolean;
  onEdit: (type: TicketType) => void;
  onDelete: (type: TicketType) => void;
}

const fmt = (n: number) => n.toLocaleString('fr-FR');

export const TicketTypeTable = ({ ticketTypes, loading, onEdit, onDelete }: TicketTypeTableProps) => (
  <div className="bg-white rounded-[32px] overflow-hidden flex flex-col">
    <div
      className="overflow-y-auto no-scrollbar"
      style={{ maxHeight: '520px', scrollbarWidth: 'none', msOverflowStyle: 'none' }}
    >
      <style dangerouslySetInnerHTML={{ __html: `.no-scrollbar::-webkit-scrollbar { display: none; }` }} />
      <table className="w-full text-left">
        <thead className="sticky top-0 z-10">
          <tr className="bg-[#1e1b4b] text-white">
            <th className="px-8 py-4 text-[13px] font-medium first:rounded-tl-[32px]">Type / Nom</th>
            <th className="px-8 py-4 text-[13px] font-medium text-center">Prix</th>
            <th className="px-8 py-4 text-[13px] font-medium text-center">Vendus</th>
            <th className="px-8 py-4 text-[13px] font-medium text-center">Quota</th>
            <th className="px-8 py-4 text-[13px] font-medium text-center">État</th>
            <th className="px-8 py-4 text-[13px] font-medium last:rounded-tr-[32px] text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-50">
          {loading ? (
            <tr>
              <td colSpan={6} className="px-8 py-20 text-center">
                <Loader2 className="w-10 h-10 animate-spin text-blue-600 mx-auto" />
                <p className="mt-4 text-gray-400 font-medium tracking-wide">Chargement...</p>
              </td>
            </tr>
          ) : ticketTypes.length === 0 ? (
            <tr>
              <td colSpan={6} className="px-8 py-20 text-center text-gray-400 font-medium italic">
                Aucun type de ticket configuré.
              </td>
            </tr>
          ) : (
            ticketTypes.map((t) => (
              <tr key={t.id} className="hover:bg-gray-50/50 transition-all group cursor-default">
                <td className="px-8 py-6">
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-[18px] flex items-center justify-center border transition-transform group-hover:scale-110 
                      ${t.theme === 'green' ? 'bg-green-50 border-green-100 text-green-600' :
                        t.theme === 'gold' ? 'bg-yellow-50 border-yellow-100 text-yellow-600' :
                        'bg-red-50 border-red-100 text-red-600'}`}>
                      <Ticket className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="font-bold text-gray-900 text-lg">{t.name}</p>
                      <p className="text-xs text-gray-400 truncate max-w-[250px] font-medium">
                        {t.description || 'Aucune description'}
                      </p>
                    </div>
                  </div>
                </td>
                <td className="px-8 py-6 text-center">
                  <div className="inline-block px-3 py-1 bg-gray-50 rounded-lg font-bold text-gray-900 border border-gray-100">
                    {fmt(t.price)} <span className="text-[10px] text-gray-400 ml-0.5">FCFA</span>
                  </div>
                </td>
                <td className="px-8 py-6 text-center">
                  <div className="flex flex-col items-center">
                    <span className="font-bold text-blue-600 text-lg">{t.sold_qty}</span>
                    <div className="w-20 h-1.5 bg-gray-100 rounded-full mt-2 overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-blue-500 to-blue-600 transition-all duration-700"
                        style={{ width: `${Math.min(100, (t.sold_qty / (t.max_qty || 1)) * 100)}%` }}
                      />
                    </div>
                  </div>
                </td>
                <td className="px-8 py-6 text-center">
                  <span className="font-bold text-gray-500">{fmt(t.max_qty)}</span>
                </td>
                <td className="px-8 py-6 text-center">
                  <div className="flex flex-col gap-1.5 items-center">
                    {t.is_sold_out && (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-50 text-red-600 text-[10px] font-bold border border-red-100">
                        SOLD OUT
                      </span>
                    )}
                    {t.is_active ? (
                      <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-green-50 text-green-600 text-xs font-bold border border-green-100">
                        <CheckCircle className="w-3.5 h-3.5" /> Actif
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-gray-50 text-gray-400 text-xs font-bold border border-gray-100">
                        <XCircle className="w-3.5 h-3.5" /> Inactif
                      </span>
                    )}
                  </div>
                </td>
                <td className="px-8 py-6 text-right">
                  <div className="flex justify-end gap-3">
                    <button
                      onClick={() => onEdit(t)}
                      className="p-2.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-all border border-transparent hover:border-blue-100"
                    >
                      <Edit2 className="w-5 h-5" />
                    </button>
                    <button
                      onClick={() => onDelete(t)}
                      className="p-2.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all border border-transparent hover:border-red-100"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  </div>
);
