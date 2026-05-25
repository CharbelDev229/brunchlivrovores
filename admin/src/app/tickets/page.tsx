'use client';

import { Plus, Search, Filter, Download } from 'lucide-react';
import { useTicketTypes } from '@/features/tickets/hooks/useTicketTypes';
import { TicketTypeTable } from '@/features/tickets/components/TicketTypeTable';
import { TicketTypeFormModal } from '@/features/tickets/components/TicketTypeFormModal';
import { TicketTypeDeleteModal } from '@/features/tickets/components/TicketTypeDeleteModal';
import { SuccessToast, ErrorToast } from '@/components/ui/Toast';

export default function TicketTypesPage() {
  const {
    ticketTypes,
    loading,
    actionLoading,
    error,
    success,
    setError,
    formData,
    setFormData,
    searchQuery,
    setSearchQuery,
    selectedType,
    isFormModalOpen,
    setIsFormModalOpen,
    isDeleteModalOpen,
    setIsDeleteModalOpen,
    openAddModal,
    openEditModal,
    openDeleteModal,
    handleFormSubmit,
    handleDeleteConfirm,
  } = useTicketTypes();

  return (
    <div className="flex flex-col min-h-full text-gray-800 p-8 relative">

      {/* ── Toasts ── */}
      <SuccessToast message={success} />
      <ErrorToast message={error} onDismiss={() => setError(null)} />

      {/* ── Header ── */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Gestion de la Billetterie</h1>
          <p className="text-gray-500 mt-1">Créez et gérez les différents types de billets pour vos événements.</p>
        </div>
        <button
          onClick={openAddModal}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-2xl font-bold flex items-center gap-2 transition-all hover:scale-[1.02] active:scale-[0.98]"
        >
          <Plus className="w-5 h-5" />
          Nouveau Type
        </button>
      </div>

      {/* ── Search & Filters ── */}
      <div className="flex flex-col md:flex-row gap-4 items-center mb-6">
        <div className="relative flex-1 w-full max-w-md group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-black group-focus-within:text-blue-500 transition-colors" />
          <input
            type="text"
            placeholder="Rechercher"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-11 pr-4 py-2.5 bg-white border border-gray-200 rounded-xl outline-none focus:border-blue-500 transition-all text-sm text-black"
          />
        </div>
        <div className="flex items-center gap-3">
          <button className="p-2.5 bg-gray-50 border border-gray-200 text-gray-500 rounded-xl hover:bg-white transition-all">
            <Filter className="w-4 h-4" />
          </button>
        </div>
        <div className="flex-1" />
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-6 py-2.5 bg-white border border-gray-200 rounded-xl text-gray-700 text-sm font-semibold hover:bg-gray-50 transition-all">
            <Download className="w-4 h-4" />
            Exporter
          </button>
        </div>
      </div>

      {/* ── Table ── */}
      <TicketTypeTable
        ticketTypes={ticketTypes}
        loading={loading}
        onEdit={openEditModal}
        onDelete={openDeleteModal}
      />

      {/* ── Modals ── */}
      <TicketTypeFormModal
        isOpen={isFormModalOpen}
        onClose={() => setIsFormModalOpen(false)}
        selectedType={selectedType}
        formData={formData}
        setFormData={setFormData}
        onSubmit={handleFormSubmit}
        actionLoading={actionLoading}
      />

      <TicketTypeDeleteModal
        isOpen={isDeleteModalOpen}
        selectedType={selectedType}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={handleDeleteConfirm}
        actionLoading={actionLoading}
      />
    </div>
  );
}
