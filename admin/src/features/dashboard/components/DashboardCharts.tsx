'use client';

import { Calendar, Ticket, Users, ScanLine } from 'lucide-react';
import type { DashboardStats } from '@/services/admin.service';

interface StatCardProps {
  icon: React.ElementType;
  label: string;
  value: string | number;
  color: string;
  bg: string;
  border: string;
  textColor: string;
}

const StatCard = ({ icon: Icon, label, value, color, bg, border, textColor }: StatCardProps) => (
  <div className={`${bg} ${border} border rounded-[20px] p-5 relative overflow-hidden`}>
    <div className="flex items-center gap-3 mb-4">
      <div className={`w-10 h-10 rounded-lg ${color} flex items-center justify-center`}>
        <Icon className="w-5 h-5 text-white" />
      </div>
      <span className="text-sm font-medium text-gray-700">{label}</span>
    </div>
    <p className={`text-3xl font-semibold ${textColor} mt-2`}>{value}</p>
  </div>
);

interface DashboardStatsGridProps {
  stats: DashboardStats | null;
}

const fmt = (n: number) => n.toLocaleString('fr-FR');

export const DashboardStatsGrid = ({ stats }: DashboardStatsGridProps) => (
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
    <StatCard
      icon={Calendar} label="Événements Actifs" value={2}
      color="bg-blue-600" bg="bg-[#f0f4fb]" border="border-[#d6e0f6]" textColor="text-blue-600"
    />
    <StatCard
      icon={Ticket} label="Billets Vendus" value={stats ? fmt(stats.summary.ticketsSold) : '-'}
      color="bg-green-600" bg="bg-[#edf6f2]" border="border-[#cbe4d5]" textColor="text-gray-800"
    />
    <StatCard
      icon={Users} label="Revenus Totaux" value={stats ? `${fmt(stats.summary.totalRevenue)} FCFA` : '-'}
      color="bg-purple-600" bg="bg-[#f3f0f9]" border="border-[#ded5ef]" textColor="text-gray-800"
    />
    <StatCard
      icon={ScanLine} label="Scans Validés" value={stats ? fmt(stats.summary.ticketsUsed) : '-'}
      color="bg-orange-500" bg="bg-[#fff3eb]" border="border-[#f5d9c5]" textColor="text-gray-800"
    />
  </div>
);

interface SalesByTypeChartProps {
  stats: DashboardStats | null;
  ticketTypes: Record<string, string>;
}

export const SalesByTypeChart = ({ stats, ticketTypes }: SalesByTypeChartProps) => {
  const colors = ['bg-[#1818b8]', 'bg-green-700', 'bg-purple-600', 'bg-[#cf6619]'];
  return (
    <div className="lg:col-span-2 bg-white rounded-3xl border border-gray-200 p-6 flex flex-col">
      <div className="flex items-start justify-between mb-8">
        <div>
          <h2 className="text-[15px] font-semibold text-gray-800 mb-1">Ventes par Type de Ticket</h2>
          <p className="text-xs text-gray-500">Volume de ventes par catégorie</p>
        </div>
      </div>
      <div className="space-y-6 flex-1">
        {stats && Object.entries(stats.salesByType).length > 0 ? (
          Object.entries(stats.salesByType).map(([type, data], idx) => {
            const percent = Math.min(100, (data.quantity / (stats.summary.totalTickets || 1)) * 100);
            return (
              <div key={type} className="relative">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-gray-800">{ticketTypes[type] || type}</span>
                  <span className="text-xs font-semibold text-gray-500">{data.quantity} billets</span>
                </div>
                <div className="h-3 w-full bg-gray-200 rounded-full flex items-center relative">
                  <div
                    className={`h-3 rounded-full ${colors[idx % colors.length]} relative flex items-center`}
                    style={{ width: `${percent}%` }}
                  >
                    <div className="absolute right-0 translate-x-1/2 w-4 h-4 bg-white border-[3px] border-gray-300 rounded-full z-10" />
                  </div>
                </div>
              </div>
            );
          })
        ) : (
          <p className="text-sm text-gray-400 text-center py-10 italic">Aucune donnée disponible</p>
        )}
      </div>
    </div>
  );
};

interface TicketStatusChartProps {
  stats: DashboardStats | null;
}

export const TicketStatusChart = ({ stats }: TicketStatusChartProps) => (
  <div className="bg-white rounded-3xl border border-gray-200 p-6 flex flex-col">
    <div className="mb-8">
      <h2 className="text-[15px] font-semibold text-gray-800 mb-1">État de la Billetterie</h2>
      <p className="text-xs text-gray-500">Proportion des billets scannés vs valides</p>
    </div>
    <div className="flex-1 flex flex-col items-center justify-center">
      <div className="relative w-48 h-48 mb-8">
        {stats ? (
          <div
            className="w-full h-full rounded-full"
            style={{ background: `conic-gradient(#16a34a 0% ${stats.summary.scanRate}%, #1818b8 ${stats.summary.scanRate}% 100%)` }}
          />
        ) : (
          <div className="w-full h-full rounded-full bg-gray-100" />
        )}
        <div className="absolute inset-0 m-auto w-[40%] h-[40%] bg-white rounded-full flex flex-col items-center justify-center border border-gray-100">
          <span className="text-sm font-bold text-gray-800">{stats ? stats.summary.totalTickets : '-'}</span>
          <span className="text-[10px] text-gray-500 font-medium">Total</span>
        </div>
      </div>
      <div className="w-full space-y-3">
        {[
          { color: 'bg-[#1818b8]', label: 'Valides', value: stats?.summary.ticketsSold },
          { color: 'bg-green-600', label: 'Scannés', value: stats?.summary.ticketsUsed },
          { color: 'bg-red-500', label: 'Annulés', value: stats?.summary.ticketsCancelled, red: true },
        ].map(({ color, label, value, red }) => (
          <div key={label} className={`flex items-center justify-between text-xs ${red ? 'text-red-500' : ''}`}>
            <div className="flex items-center gap-2">
              <div className={`w-2.5 h-2.5 rounded-full ${color}`} />
              <span className="font-medium text-gray-700">{label}</span>
            </div>
            <span className="font-medium text-gray-500">{value ?? '-'}</span>
          </div>
        ))}
      </div>
    </div>
  </div>
);
