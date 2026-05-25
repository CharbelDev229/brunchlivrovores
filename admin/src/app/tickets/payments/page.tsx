'use client';

import { useOrders } from '@/features/orders/hooks/useOrders';
import {
  Search, Filter, Download, RefreshCw,
  ChevronLeft, ChevronRight, Mail, Phone,
  CreditCard, Calendar,
} from 'lucide-react';

export default function PaymentsPage() {
  const {
    orders: allOrders,
    currentOrders: orders,
    ticketTypes,
    loading,
    error,
    search,
    setSearch,
    selectedType,
    setSelectedType,
    currentPage,
    setCurrentPage,
    totalPages,
    ITEMS_PER_PAGE,
    refresh: fetchData,
  } = useOrders();

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('fr-FR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const formatAmount = (amount: number) => {
    return new Intl.NumberFormat('fr-FR').format(amount) + ' FCFA';
  };


  return (
    <div className="p-8 max-w-[1600px] mx-auto">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Liste des Paiements</h1>
          <p className="text-gray-500 text-sm mt-1">Suivez les transactions et les réservations en temps réel.</p>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={fetchData}
            className="p-2.5 bg-white border border-gray-200 rounded-xl text-gray-500 hover:bg-gray-50 transition-all"
          >
            <RefreshCw className={`w-5 h-5 ${loading ? 'animate-spin' : ''}`} />
          </button>
        </div>
      </div>

      {/* Filters Bar (Style Figma) */}
      <div className="flex flex-col md:flex-row gap-4 items-center mb-6">
        <div className="relative flex-1 w-full max-w-md group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-black group-focus-within:text-blue-500 transition-colors" />
          <input 
            type="text"
            placeholder="Rechercher"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-11 pr-4 py-2.5 bg-white border text-black border-gray-200 rounded-xl outline-none focus:border-blue-500 transition-all text-sm"
          />
        </div>
        
        <div className="flex items-center gap-3">
          <button className="p-2.5 bg-[#1e1b4b] text-white rounded-xl hover:opacity-90 transition-all">
            <Calendar className="w-4 h-4" />
          </button>
          
          <div className="relative">
            <select 
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="pl-4 pr-10 py-2.5 bg-white border text-black border-gray-200 rounded-xl outline-none focus:border-blue-500 transition-all text-sm appearance-none cursor-pointer text-gray-700 min-w-[120px]"
            >
              <option value="">Tous</option>
              {ticketTypes.map(t => (
                <option key={t.id} value={t.id}>{t.name}</option>
              ))}
            </select>
            <Filter className="absolute right-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400 pointer-events-none" />
          </div>
        </div>

        <div className="flex-1" />

        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-6 py-2.5 bg-white border border-gray-200 rounded-xl text-gray-700 text-sm font-semibold hover:bg-gray-50 transition-all">
            <Download className="w-4 h-4" />
            Exporter
          </button>
        </div>
      </div>

      {error && (
        <div className="mb-6 p-4 bg-red-50 border border-red-100 text-red-600 rounded-2xl text-sm flex items-center gap-3">
          <div className="w-2 h-2 bg-red-500 rounded-full" />
          {error}
        </div>
      )}

      {/* Table Container */}
      <div className="bg-white rounded-[32px] overflow-hidden flex flex-col">
        {/* Fixed Header & Scrollable Body Wrapper */}
        <div 
          className="overflow-y-auto no-scrollbar transition-all" 
          style={{ 
            maxHeight: '440px', 
            scrollbarWidth: 'none', 
            msOverflowStyle: 'none' 
          }}
        >
          <style dangerouslySetInnerHTML={{ __html: `
            .no-scrollbar::-webkit-scrollbar { display: none; }
          `}} />
          <table className="w-full text-left no-scrollbar">
            <thead className="sticky top-0 z-10">
              <tr className="bg-[#1e1b4b] text-white">
                <th className="px-6 py-4 text-[13px] font-medium first:rounded-tl-[32px]">Participant</th>
                <th className="px-6 py-4 text-[13px] font-medium">Contact</th>
                <th className="px-6 py-4 text-[13px] font-medium">Type / Qté</th>
                <th className="px-6 py-4 text-[13px] font-medium text-center">Montant</th>
                <th className="px-6 py-4 text-[13px] font-medium text-center">Référence</th>
                <th className="px-6 py-4 text-[13px] font-medium last:rounded-tr-[32px] text-center">Date de paiement</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {loading && orders.length === 0 ? (
                Array.from({ length: 5 }).map((_, i) => (
                  <tr key={i} className="animate-pulse">
                    <td colSpan={6} className="px-6 py-8">
                      <div className="h-4 bg-gray-100 rounded w-full" />
                    </td>
                  </tr>
                ))
              ) : orders.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-20 text-center text-gray-400 italic">
                    Aucun paiement trouvé
                  </td>
                </tr>
              ) : (
                orders.map((order) => (
                  <tr key={order.id} className="hover:bg-gray-50/30 transition-colors">
                    <td className="px-6 py-5">
                      <div>
                        <div className="text-sm font-semibold text-gray-900">
                          {order.participants?.first_name} {order.participants?.last_name}
                        </div>
                        <div className="text-[11px] text-gray-400 font-medium uppercase tracking-tighter">Participant</div>
                      </div>
                    </td>
                    <td className="px-6 py-5">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <Mail className="w-3.5 h-3.5 text-gray-400" />
                          {order.participants?.email}
                        </div>
                        {order.participants?.phone && (
                          <div className="flex items-center gap-2 text-xs text-gray-500">
                            <Phone className="w-3.5 h-3.5 text-gray-400" />
                            {order.participants?.phone}
                          </div>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-5">
                      <div className="flex flex-col">
                        <span className="text-sm font-medium text-gray-800">{order.ticket_types?.name}</span>
                        <span className="text-xs text-blue-600 font-semibold mt-0.5">
                          {order.quantity} ticket{order.quantity > 1 ? 's' : ''}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-5 text-center">
                      <div className="text-sm font-bold text-gray-900">
                        {formatAmount(order.total_amount)}
                      </div>
                    </td>
                    <td className="px-6 py-5 text-center">
                      <div className="flex items-center justify-center gap-2">
                        <CreditCard className="w-4 h-4 text-gray-400" />
                        <code className="text-xs font-mono bg-gray-100 px-2 py-1 rounded text-gray-600">
                          {order.payment_ref}
                        </code>
                      </div>
                    </td>
                    <td className="px-6 py-5 text-center">
                      <div className="flex items-center justify-center gap-2 text-sm text-gray-500 font-medium">
                        <Calendar className="w-4 h-4 text-gray-400" />
                        {formatDate(order.created_at)}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination Footer */}
        <div className="px-8 py-5 flex items-center justify-between bg-white border-t border-gray-50 sticky bottom-0 z-10">
          <div className="text-sm text-gray-500">
            Affichage de <span className="font-semibold text-gray-900">{Math.min(allOrders.length, (currentPage - 1) * ITEMS_PER_PAGE + 1)}-{Math.min(allOrders.length, currentPage * ITEMS_PER_PAGE)}</span> sur <span className="font-semibold text-gray-900">{allOrders.length}</span> paiements
          </div>
          
          <div className="flex items-center gap-2">
            <button 
              onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
              disabled={currentPage === 1}
              className="p-2 rounded-xl border border-gray-100 text-gray-500 hover:bg-gray-50 hover:text-blue-600 disabled:opacity-30 transition-all"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            
            <div className="flex items-center gap-1">
              {Array.from({ length: totalPages }).map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentPage(i + 1)}
                  className={`w-10 h-10 rounded-xl text-sm font-bold transition-all ${
                    currentPage === i + 1 
                      ? 'bg-blue-600 text-white' 
                      : 'text-gray-400 hover:bg-gray-50 hover:text-gray-600'
                  }`}
                >
                  {i + 1}
                </button>
              )).slice(Math.max(0, currentPage - 3), Math.min(totalPages, currentPage + 2))}
            </div>

            <button 
              onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
              disabled={currentPage === totalPages || totalPages === 0}
              className="p-2 rounded-xl border border-gray-100 text-gray-500 hover:bg-gray-50 hover:text-blue-600 disabled:opacity-30 transition-all"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
