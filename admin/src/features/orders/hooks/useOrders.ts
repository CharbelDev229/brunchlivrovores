import { useEffect, useState } from 'react';
import { adminService } from '@/services/admin.service';
import type { TicketType } from '@/types/billetterie';

export function useOrders() {
  const [orders, setOrders]           = useState<any[]>([]);
  const [ticketTypes, setTicketTypes] = useState<TicketType[]>([]);
  const [loading, setLoading]         = useState(true);
  const [error, setError]             = useState<string | null>(null);

  const [search, setSearch]           = useState('');
  const [selectedType, setSelectedType] = useState('');

  const [currentPage, setCurrentPage] = useState(1);
  const ITEMS_PER_PAGE = 10;

  const fetchData = async () => {
    setLoading(true);
    setError(null);
    try {
      const [ordersData, typesData] = await Promise.all([
        adminService.getOrders({ search, ticketTypeId: selectedType }),
        adminService.getTicketTypes(),
      ]);
      setOrders(ordersData);
      setTicketTypes(typesData);
      setCurrentPage(1);
    } catch (err: unknown) {
      setError((err as { message?: string }).message ?? 'Erreur de chargement');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const debounce = setTimeout(() => fetchData(), 300);
    return () => clearTimeout(debounce);
  }, [search, selectedType]);

  const totalPages = Math.ceil(orders.length / ITEMS_PER_PAGE);
  const currentOrders = orders.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE,
  );

  return {
    orders,
    currentOrders,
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
  };
}
