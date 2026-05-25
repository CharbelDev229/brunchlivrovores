'use client';

// ============================================================
// PAGE ADMIN — CONTRÔLE DES ACCÈS & SCANNAGE
// Traçabilité, sécurité, lien unique par agent
// ============================================================

import { useState, useEffect, useCallback } from 'react';
import {
  Scan, Users, CheckCircle, RefreshCw, Copy,
  ExternalLink, Plus, ToggleLeft, ToggleRight,
  X, Loader2, QrCode, Link2, Eye, EyeOff,
  TrendingUp, Clock, ShieldCheck,
} from 'lucide-react';
import { QRCodeCanvas } from 'qrcode.react';
import Link from 'next/link';
import { adminService } from '@/services/admin.service';

// ── Types ─────────────────────────────────────────────────
interface ScannerAgent {
  id:         string;
  username:   string;
  name:       string;
  role:       'admin' | 'agent';
  is_active:  boolean;
  created_at: string;
  scan_count?: number;
  last_scan?:  string | null;
}

// ── Helpers ───────────────────────────────────────────────
const getScannerBaseUrl = () =>
  typeof window !== 'undefined' ? window.location.origin : '';

/** Lien de connexion pré-rempli avec le username de l'agent */
const agentLoginUrl = (username: string, base: string) =>
  `${base}/login?u=${encodeURIComponent(username)}`;

/** Lien direct vers le scanner (après connexion) */
const scannerUrl = (base: string) => `${base}/scans/scanner`;

// ── Sous-composant : carte stat ───────────────────────────
const StatCard = ({
  icon, label, value, color,
}: { icon: React.ReactNode; label: string; value: string | number; color: string }) => (
  <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-4">
    <div className={`w-11 h-11 ${color} rounded-xl flex items-center justify-center shrink-0`}>
      {icon}
    </div>
    <div>
      <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">{label}</p>
      <p className="text-2xl font-black text-gray-900 mt-0.5 leading-none">{value}</p>
    </div>
  </div>
);

// ── Sous-composant : modal de création d'agent ────────────
const CreateAgentModal = ({
  onClose, onSubmit, isLoading, error,
}: {
  onClose:  () => void;
  onSubmit: (d: { name: string; username: string; password: string }) => void;
  isLoading:  boolean;
  error:      string | null;
}) => {
  const [form, setForm] = useState({ name: '', username: '', password: '' });
  const [showPwd, setShowPwd] = useState(false);
  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm(p => ({ ...p, [k]: e.target.value }));

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-end sm:items-center justify-center p-4">
      <div className="bg-white rounded-3xl w-full max-w-md shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100">
          <div>
            <h2 className="text-lg font-bold text-gray-900">Nouvel agent scanneur</h2>
            <p className="text-xs text-gray-400 mt-0.5">Un lien unique lui sera attribué après création.</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-gray-50 rounded-xl transition-all">
            <X className="w-5 h-5 text-gray-400" />
          </button>
        </div>

        {/* Form */}
        <div className="px-6 py-5 space-y-4">
          {[
            { key: 'name',     label: 'Nom complet',       placeholder: 'Ex : Kouamé Yao',     type: 'text'     },
            { key: 'username', label: 'Identifiant unique', placeholder: 'Ex : kouame.yao',     type: 'text'     },
          ].map(({ key, label, placeholder, type }) => (
            <div key={key}>
              <label className="text-[11px] font-bold text-gray-400 uppercase tracking-widest block mb-1.5">
                {label}
              </label>
              <input
                type={type}
                placeholder={placeholder}
                value={form[key as keyof typeof form]}
                onChange={set(key as keyof typeof form)}
                className="w-full border border-gray-200 bg-gray-50 rounded-xl px-4 py-2.5 text-sm text-gray-900 outline-none focus:border-blue-500 focus:bg-white transition-all"
              />
            </div>
          ))}

          {/* Password with toggle */}
          <div>
            <label className="text-[11px] font-bold text-gray-400 uppercase tracking-widest block mb-1.5">
              Mot de passe
            </label>
            <div className="relative">
              <input
                type={showPwd ? 'text' : 'password'}
                placeholder="8 caractères minimum"
                value={form.password}
                onChange={set('password')}
                className="w-full border border-gray-200 bg-gray-50 rounded-xl px-4 py-2.5 pr-11 text-sm text-gray-900 outline-none focus:border-blue-500 focus:bg-white transition-all"
              />
              <button
                type="button"
                onClick={() => setShowPwd(p => !p)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                {showPwd ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Info banner */}
          <div className="bg-blue-50 border border-blue-100 rounded-xl p-3 flex items-start gap-2">
            <Link2 className="w-4 h-4 text-blue-500 mt-0.5 shrink-0" />
            <p className="text-[11px] text-blue-700 leading-relaxed">
              Un lien de connexion unique sera généré pour cet agent. Il pourra scanner depuis son téléphone sans accès au dashboard admin.
            </p>
          </div>

          {error && (
            <p className="text-xs text-red-500 font-semibold bg-red-50 px-3 py-2 rounded-lg">{error}</p>
          )}
        </div>

        {/* Actions */}
        <div className="px-6 pb-6 flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 py-3 border border-gray-200 text-gray-600 font-bold rounded-2xl text-sm hover:bg-gray-50 transition-all"
          >
            Annuler
          </button>
          <button
            onClick={() => onSubmit(form)}
            disabled={isLoading || !form.name || !form.username || form.password.length < 8}
            className="flex-1 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-2xl text-sm transition-all disabled:opacity-40 flex items-center justify-center gap-2"
          >
            {isLoading && <Loader2 className="w-4 h-4 animate-spin" />}
            Créer l&apos;agent
          </button>
        </div>
      </div>
    </div>
  );
};

// ── Sous-composant : modal de lien d'agent ────────────────
const AgentLinkModal = ({
  agent, base, onClose,
}: { agent: ScannerAgent; base: string; onClose: () => void }) => {
  const loginLink  = agentLoginUrl(agent.username, base);
  const scanLink   = scannerUrl(base);
  const [copied, setCopied] = useState<'login' | 'scan' | null>(null);

  const copy = (text: string, key: 'login' | 'scan') => {
    navigator.clipboard.writeText(text);
    setCopied(key);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl w-full max-w-sm shadow-2xl">
        <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100">
          <div>
            <h2 className="text-lg font-bold text-gray-900">Accès de {agent.name}</h2>
            <p className="text-xs text-gray-400 mt-0.5">Partagez ce lien via WhatsApp ou SMS.</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-gray-50 rounded-xl">
            <X className="w-4 h-4 text-gray-400" />
          </button>
        </div>

        <div className="px-6 py-5 space-y-5">
          {/* QR Code */}
          <div className="flex justify-center">
            <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100">
              <QRCodeCanvas
                value={loginLink}
                size={160}
                level="H"
                includeMargin={false}
                fgColor="#111827"
              />
            </div>
          </div>

          <p className="text-[11px] text-gray-400 text-center">
            L&apos;agent scanne ce QR avec son téléphone pour accéder directement à la page de connexion pré-remplie.
          </p>

          {/* Lien de connexion */}
          <div>
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1.5">
              🔗 Lien de connexion pré-rempli
            </p>
            <div className="flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-xl px-3 py-2.5">
              <span className="flex-1 text-[11px] font-mono text-gray-600 truncate">{loginLink}</span>
              <button
                onClick={() => copy(loginLink, 'login')}
                className={`p-1.5 rounded-lg transition-all shrink-0 ${copied === 'login' ? 'bg-green-100 text-green-600' : 'hover:bg-gray-200 text-gray-500'}`}
              >
                {copied === 'login' ? <CheckCircle className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>
            <p className="text-[10px] text-gray-400 mt-1">
              Identifiant pré-rempli : <span className="font-mono font-bold text-gray-600">{agent.username}</span>
            </p>
          </div>

          {/* Identifiants */}
          <div className="bg-amber-50 border border-amber-100 rounded-xl p-4 space-y-1">
            <p className="text-[10px] font-bold text-amber-700 uppercase tracking-widest">Identifiants à transmettre</p>
            <div className="flex items-center justify-between">
              <span className="text-xs text-amber-800">Login :</span>
              <span className="font-mono text-xs font-bold text-amber-900">{agent.username}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs text-amber-800">Mot de passe :</span>
              <span className="font-mono text-xs font-bold text-amber-900">Communiqué séparément</span>
            </div>
          </div>

          {/* Lien direct scanner */}
          <div>
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1.5">
              📷 Page scanneur (après connexion)
            </p>
            <div className="flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-xl px-3 py-2.5">
              <span className="flex-1 text-[11px] font-mono text-gray-600 truncate">{scanLink}</span>
              <button
                onClick={() => copy(scanLink, 'scan')}
                className={`p-1.5 rounded-lg transition-all shrink-0 ${copied === 'scan' ? 'bg-green-100 text-green-600' : 'hover:bg-gray-200 text-gray-500'}`}
              >
                {copied === 'scan' ? <CheckCircle className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// ── Type local pour le résumé dashboard ──────────────────
interface DashboardSummary {
  ticketsSold:      number;
  ticketsUsed:      number;
  scanRate:         number;
  totalRevenue?:    number;
  totalOrders?:     number;
}

// ── Utilitaire d'extraction de message d'erreur ───────────
const errMsg = (e: unknown, fallback: string) =>
  e instanceof Error ? e.message : fallback;

// ── Page principale ───────────────────────────────────────
export default function ScansAdminPage() {
  const [stats,      setStats]      = useState<DashboardSummary | null>(null);
  const [agents,     setAgents]     = useState<ScannerAgent[]>([]);
  const [loading,    setLoading]    = useState(true);
  const [actLoading, setActLoading] = useState(false);
  const [error,      setError]      = useState<string | null>(null);
  const [showCreate,    setShowCreate]    = useState(false);
  const [createError,   setCreateError]   = useState<string | null>(null);
  const [selectedAgent, setSelectedAgent] = useState<ScannerAgent | null>(null);

  const base = getScannerBaseUrl();

  // ── Chargement initial — pattern AbortController propre ─
  const load = useCallback(() => {
    const ctrl = new AbortController();
    setLoading(true);
    setError(null);

    Promise.all([
      adminService.getDashboard(),
      adminService.getScanners(),
    ])
      .then(([dash, scanners]) => {
        if (ctrl.signal.aborted) return;
        setStats(dash.summary as DashboardSummary);
        setAgents(scanners as ScannerAgent[]);
      })
      .catch((e: unknown) => {
        if (ctrl.signal.aborted) return;
        setError(errMsg(e, 'Erreur de chargement'));
      })
      .finally(() => {
        if (!ctrl.signal.aborted) setLoading(false);
      });

    return () => ctrl.abort();
  }, []);

  useEffect(() => load(), [load]);

  const handleToggle = async (id: string, current: boolean) => {
    setActLoading(true);
    try {
      await adminService.toggleScannerStatus(id, !current);
      setAgents(p => p.map(a => a.id === id ? { ...a, is_active: !current } : a));
    } catch (e: unknown) {
      alert(errMsg(e, 'Erreur de statut'));
    } finally {
      setActLoading(false);
    }
  };

  const handleCreate = async (form: { name: string; username: string; password: string }) => {
    if (!form.name || !form.username || form.password.length < 8) return;
    setActLoading(true);
    setCreateError(null);
    try {
      const newAgent = await adminService.createScanner({ ...form, role: 'agent' });
      setAgents(p => [...p, newAgent as ScannerAgent]);
      setShowCreate(false);
    } catch (e: unknown) {
      setCreateError(errMsg(e, "Erreur lors de la création"));
    } finally {
      setActLoading(false);
    }
  };

  const fieldAgents = agents.filter(a => a.role === 'agent');
  const waiting     = Math.max(0, (stats?.ticketsSold ?? 0) - (stats?.ticketsUsed ?? 0));

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[500px] gap-4">
        <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
        <p className="text-sm text-gray-400 font-medium">Chargement du centre de contrôle…</p>
      </div>
    );
  }

  return (
    <div className="p-6 md:p-8 max-w-[1400px] mx-auto space-y-8">

      {/* ── En-tête ─────────────────────────────────────── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">
            Contrôle des accès & Scans
          </h1>
          <p className="text-sm text-gray-400 mt-1">
            Gérez vos agents de terrain, suivez les scans en direct et distribuez les accès sécurisés.
          </p>
        </div>
        <button
          onClick={load}
          className="p-2.5 bg-white border border-gray-200 rounded-xl text-gray-500 hover:bg-gray-50 transition-all shadow-sm self-start sm:self-auto"
          title="Rafraîchir"
        >
          <RefreshCw className="w-4 h-4" />
        </button>
      </div>

      {error && (
        <div className="p-4 bg-red-50 border border-red-200 text-red-600 rounded-xl text-sm font-medium">
          {error}
        </div>
      )}

      {/* ── KPIs ────────────────────────────────────────── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={<TrendingUp className="w-5 h-5" />} label="Taux de scan" value={`${stats?.scanRate ?? 0}%`} color="bg-blue-50 text-blue-600" />
        <StatCard icon={<CheckCircle className="w-5 h-5" />} label="Validés" value={stats?.ticketsUsed ?? 0} color="bg-green-50 text-green-600" />
        <StatCard icon={<Users className="w-5 h-5" />} label="Vendus" value={stats?.ticketsSold ?? 0} color="bg-violet-50 text-violet-600" />
        <StatCard icon={<Clock className="w-5 h-5" />} label="En attente" value={waiting} color="bg-amber-50 text-amber-600" />
      </div>

      {/* ── Corps : Agents + Panel ────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* ── Liste des agents ─────────────────────────── */}
        <div className="lg:col-span-2 bg-white rounded-3xl border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100">
            <div>
              <h2 className="text-base font-bold text-gray-900">Agents de terrain</h2>
              <p className="text-xs text-gray-400 mt-0.5">
                {fieldAgents.length} agent{fieldAgents.length !== 1 ? 's' : ''} configuré{fieldAgents.length !== 1 ? 's' : ''}
              </p>
            </div>
            <button
              onClick={() => setShowCreate(true)}
              className="flex items-center gap-1.5 px-4 py-2 bg-blue-600 text-white rounded-xl text-xs font-bold hover:bg-blue-700 transition-all"
            >
              <Plus className="w-3.5 h-3.5" />
              Nouvel agent
            </button>
          </div>

          {fieldAgents.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-center px-6">
              <div className="w-12 h-12 bg-gray-50 rounded-2xl flex items-center justify-center mb-3">
                <Users className="w-6 h-6 text-gray-300" />
              </div>
              <p className="text-sm font-semibold text-gray-900">Aucun agent configuré</p>
              <p className="text-xs text-gray-400 mt-1 max-w-xs">
                Créez votre premier agent de terrain. Il recevra un lien de connexion unique pour scanner les billets.
              </p>
              <button
                onClick={() => setShowCreate(true)}
                className="mt-4 px-5 py-2.5 bg-blue-600 text-white rounded-xl text-xs font-bold hover:bg-blue-700 transition-all"
              >
                Créer le premier agent
              </button>
            </div>
          ) : (
            <div className="divide-y divide-gray-50">
              {fieldAgents.map(agent => (
                <div key={agent.id} className="flex items-center justify-between px-6 py-4 hover:bg-gray-50/50 transition-all">
                  {/* Avatar + info */}
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center text-sm font-bold shrink-0">
                      {agent.name.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-900">{agent.name}</p>
                      <p className="text-[11px] text-gray-400 font-mono">{agent.username}</p>
                    </div>
                  </div>

                  {/* Infos droite */}
                  <div className="flex items-center gap-3">
                    {/* Statut */}
                    <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wide ${
                      agent.is_active ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-500'
                    }`}>
                      {agent.is_active ? 'Actif' : 'Inactif'}
                    </span>

                    {/* Bouton lien */}
                    <button
                      onClick={() => setSelectedAgent(agent)}
                      className="p-2 hover:bg-blue-50 text-gray-400 hover:text-blue-600 rounded-xl transition-all"
                      title="Voir le lien de l'agent"
                    >
                      <QrCode className="w-4 h-4" />
                    </button>

                    {/* Toggle actif */}
                    <button
                      onClick={() => handleToggle(agent.id, agent.is_active)}
                      disabled={actLoading}
                      className="text-gray-400 hover:text-blue-600 transition-all"
                      title={agent.is_active ? 'Désactiver' : 'Activer'}
                    >
                      {agent.is_active
                        ? <ToggleRight className="w-7 h-7 text-blue-600" />
                        : <ToggleLeft className="w-7 h-7" />}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* ── Panel accès rapide ────────────────────────── */}
        <div className="space-y-4">

          {/* Lien scanner direct — pour admin */}
          <div className="bg-gray-950 text-white p-6 rounded-3xl space-y-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white/10 rounded-2xl flex items-center justify-center">
                <Scan className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold">Page de scannage</h3>
                <p className="text-[11px] text-white/50">Accès admin direct</p>
              </div>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 font-mono text-[11px] text-white/70 truncate">
              {base}/scans/scanner
            </div>

            <div className="flex gap-2">
              <Link
                href="/scans/scanner"
                className="flex-1 py-3 bg-white/10 hover:bg-white/15 transition-all rounded-2xl text-xs font-bold flex items-center justify-center gap-2 border border-white/10"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                Ouvrir
              </Link>
            </div>
          </div>

          {/* Sécurité info */}
          <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-5 space-y-4">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-blue-600" />
              <h3 className="text-sm font-bold text-gray-900">Sécurité du scannage</h3>
            </div>
            <ul className="space-y-2.5">
              {[
                "Chaque scan est horodaté et attribué à l'agent",
                "Un billet déjà scanné est automatiquement refusé",
                "Les agents inactifs ne peuvent pas se connecter",
                "Chaque agent a un lien et des credentials uniques",
              ].map((txt, i) => (
                <li key={i} className="flex items-start gap-2">
                  <CheckCircle className="w-3.5 h-3.5 text-green-500 mt-0.5 shrink-0" />
                  <span className="text-[11px] text-gray-600 leading-relaxed">{txt}</span>
                </li>
              ))}
            </ul>
          </div>

        </div>
      </div>

      {/* ── Modals ──────────────────────────────────────── */}
      {showCreate && (
        <CreateAgentModal
          onClose={() => { setShowCreate(false); setCreateError(null); }}
          onSubmit={handleCreate}
          isLoading={actLoading}
          error={createError}
        />
      )}

      {selectedAgent && (
        <AgentLinkModal
          agent={selectedAgent}
          base={base}
          onClose={() => setSelectedAgent(null)}
        />
      )}
    </div>
  );
}
