import { useEffect, useState } from 'react';
import { adminService, type DashboardStats } from '@/services/admin.service';
import type { TicketType } from '@/types/billetterie';

export function useAdminDashboard() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [ticketTypeMap, setTicketTypeMap] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchStats = async () => {
    setLoading(true);
    setError(null);
    try {
      const [dashboardData, typesData] = await Promise.all([
        adminService.getDashboard(),
        adminService.getTicketTypes(),
      ]);

      const typeMap = (typesData as TicketType[]).reduce<Record<string, string>>((acc, t) => {
        acc[t.id] = t.name;
        return acc;
      }, {});

      setTicketTypeMap(typeMap);
      setStats(dashboardData);
    } catch (err: unknown) {
      setError((err as { message?: string }).message ?? 'Erreur lors de la récupération des données');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  return { stats, ticketTypeMap, loading, error, refresh: fetchStats };
}
