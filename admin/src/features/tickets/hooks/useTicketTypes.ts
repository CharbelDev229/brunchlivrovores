import { useEffect, useState } from 'react';
import { adminService } from '@/services/admin.service';
import type { TicketType } from '@/types/billetterie';
import { useAppDispatch, useAppSelector } from '@/hooks/useRedux';
import {
  selectTicketTypes,
  selectTicketTypesStale,
  setTicketTypes,
  updateTicketTypeLocal,
  removeTicketTypeLocal,
} from '@/redux/slices/billetterieSlice';
import { pushNotification } from '@/redux/slices/uiSlice';

export interface TicketTypeFormData {
  id: string;
  name: string;
  price: number;
  description: string;
  max_qty: number;
  theme: 'green' | 'gold' | 'bordeaux';
  is_active: boolean;
  is_sold_out: boolean;
}

const EMPTY_FORM: TicketTypeFormData = {
  id: '', name: '', price: 0, description: '',
  max_qty: 0, theme: 'green', is_active: true, is_sold_out: false,
};

export function useTicketTypes() {
  const dispatch     = useAppDispatch();
  // ✅ Types depuis le store Redux (cache partagé entre toutes les pages admin)
  const cachedTypes  = useAppSelector(selectTicketTypes);
  const cacheIsStale = useAppSelector(selectTicketTypesStale);

  const [loading, setLoading]                     = useState(cacheIsStale);
  const [actionLoading, setActionLoading]         = useState(false);
  const [error, setError]                         = useState<string | null>(null);
  const [success, setSuccess]                     = useState<string | null>(null);
  const [isFormModalOpen, setIsFormModalOpen]     = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedType, setSelectedType]           = useState<TicketType | null>(null);
  const [formData, setFormData]                   = useState<TicketTypeFormData>(EMPTY_FORM);
  const [searchQuery, setSearchQuery]             = useState('');

  useEffect(() => {
    if (success) {
      const timer = setTimeout(() => setSuccess(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [success]);

  const fetchData = async () => {
    setLoading(true);
    try {
      const data = await adminService.getTicketTypes();
      dispatch(setTicketTypes(data));       // ✅ Mise à jour du cache Redux
    } catch (err: unknown) {
      setError((err as { message?: string }).message ?? 'Erreur de chargement');
    } finally {
      setLoading(false);
    }
  };

  // Ne fetche que si le cache Redux est périmé
  useEffect(() => {
    if (cacheIsStale) fetchData();
    else setLoading(false);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const openAddModal    = () => { setSelectedType(null); setFormData(EMPTY_FORM); setIsFormModalOpen(true); };
  const openEditModal   = (type: TicketType) => {
    setSelectedType(type);
    setFormData({
      id: type.id, name: type.name, price: type.price,
      description: type.description || '', max_qty: type.max_qty,
      theme: (type.theme as 'green' | 'gold' | 'bordeaux') || 'green',
      is_active: type.is_active, is_sold_out: type.is_sold_out,
    });
    setIsFormModalOpen(true);
  };
  const openDeleteModal = (type: TicketType) => { setSelectedType(type); setIsDeleteModalOpen(true); };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setActionLoading(true);
    setError(null);
    try {
      if (selectedType) {
        const updated = await adminService.updateTicketType(selectedType.id, formData);
        dispatch(updateTicketTypeLocal(updated));   // ✅ Mutation optimiste dans Redux
        setSuccess('Type de ticket mis à jour avec succès !');
        dispatch(pushNotification({ type: 'success', message: 'Ticket mis à jour !' }));
      } else {
        await adminService.createTicketType(formData);
        setSuccess('Nouveau type de ticket créé !');
        fetchData();   // Refetch complet après création
      }
      setIsFormModalOpen(false);
    } catch (err: unknown) {
      setError((err as { message?: string }).message ?? 'Erreur lors de la sauvegarde');
    } finally {
      setActionLoading(false);
    }
  };

  const handleDeleteConfirm = async () => {
    if (!selectedType) return;
    setActionLoading(true);
    setError(null);
    try {
      await adminService.deleteTicketType(selectedType.id);
      dispatch(removeTicketTypeLocal(selectedType.id));  // ✅ Suppression optimiste dans Redux
      setSuccess('Type de ticket supprimé.');
      setIsDeleteModalOpen(false);
    } catch (err: unknown) {
      setError((err as { message?: string }).message ?? 'Erreur lors de la suppression');
    } finally {
      setActionLoading(false);
    }
  };

  const filteredTicketTypes = cachedTypes.filter((t) =>
    t.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return {
    ticketTypes: filteredTicketTypes,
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
  };
}
