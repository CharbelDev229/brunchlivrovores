'use client';

import { Plus, RefreshCw } from 'lucide-react';
import { useAdminDashboard } from '@/features/dashboard/hooks/useAdminDashboard';
import {
  DashboardStatsGrid,
  SalesByTypeChart,
  TicketStatusChart,
} from '@/features/dashboard/components/DashboardCharts';

export default function AdminDashboardPage() {
  const {
    stats,
    ticketTypeMap: ticketTypes,
    loading,
    error,
    refresh: fetchStats,
  } = useAdminDashboard();

  if (loading && !stats) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <RefreshCw className="w-8 h-8 animate-spin text-blue-600" />
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-full text-gray-800">

      {/* ── Main ── */}
      <div className="px-8 py-8 flex-1">

        {/* Welcome */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mt-4 mb-8">
          <div>
            <h1 className="text-3xl font-semibold text-gray-800 mb-1">Bienvenue sur SƆ́ XÁ MÌ</h1>
            <p className="text-[13px] text-gray-500">
              Gérez les événements, suivez la billetterie et contrôlez les accès depuis cet espace centralisé.
            </p>
          </div>
          <div className="flex items-center gap-3 mt-4 md:mt-0">
            <button
              onClick={fetchStats}
              className="p-2 bg-white rounded-lg border border-gray-200 text-gray-500 hover:bg-gray-50 transition-colors"
              title="Actualiser"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            </button>
            <button className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-4 py-2.5 rounded-lg transition-colors flex items-center gap-2">
              <Plus className="w-4 h-4" />
              Nouvel Événement
            </button>
          </div>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-600 rounded-xl text-sm">
            {error}
          </div>
        )}

        {/* Stats */}
        <DashboardStatsGrid stats={stats} />

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <SalesByTypeChart stats={stats} ticketTypes={ticketTypes} />
          <TicketStatusChart stats={stats} />
        </div>
      </div>
    </div>
  );
}
