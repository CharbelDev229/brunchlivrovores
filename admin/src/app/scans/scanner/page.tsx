'use client';

// ============================================================
// TERMINAL DE SCAN MOBILE — Sécurisé & Cross-browser
// ✅ jsQR : compatible iOS Safari, Android Chrome, Firefox
// ✅ Cooldown anti-double-scan (2.5s)
// ✅ Attribution de scan à l'agent connecté
// ✅ Son de feedback + overlay plein écran
// ============================================================

import { useState, useRef, useEffect, useCallback } from 'react';
import {
  Keyboard, ArrowLeft, CheckCircle, XCircle,
  AlertCircle, Volume2, VolumeX, Camera, Loader2, LogOut, Wifi,
} from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import jsQR from 'jsqr';
import apiClient from '@/services/api.config';
import { useAppDispatch, useAppSelector } from '@/hooks/useRedux';
import { logout, selectAgent } from '@/redux/slices/authSlice';

// ── Types ─────────────────────────────────────────────────
type ScanStatus = 'idle' | 'scanning' | 'success' | 'error' | 'already_used' | 'cancelled';

interface ScanResult {
  status:     ScanStatus;
  holderName?: string;
  ticketType?: string;
  ticketNumber?: string;
  message?:    string;
  scannedAt?:  string;
}

// ── Constantes ────────────────────────────────────────────
const SCAN_COOLDOWN_MS = 2500;   // Anti double-scan
const DETECT_INTERVAL  = 200;    // ms entre deux analyses de frame

// ── Utilitaires audio (AudioContext) ──────────────────────
const playBeep = (type: 'success' | 'error', enabled: boolean) => {
  if (!enabled) return;
  try {
    const ctx   = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
    const osc   = ctx.createOscillator();
    const gain  = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    if (type === 'success') {
      osc.frequency.setValueAtTime(880, ctx.currentTime);
      osc.frequency.setValueAtTime(1100, ctx.currentTime + 0.12);
      gain.gain.setValueAtTime(0.25, ctx.currentTime);
      osc.start();
      osc.stop(ctx.currentTime + 0.25);
    } else {
      osc.frequency.setValueAtTime(160, ctx.currentTime);
      gain.gain.setValueAtTime(0.35, ctx.currentTime);
      osc.start();
      osc.stop(ctx.currentTime + 0.35);
    }
  } catch { /* Silencieux si l'API n'est pas dispo */ }
};

// ── Composant principal ───────────────────────────────────
export default function MobileScannerPage() {
  const router   = useRouter();
  const dispatch = useAppDispatch();
  const agent    = useAppSelector(selectAgent);

  const [tab,          setTab]          = useState<'camera' | 'manual'>('camera');
  const [manualInput,  setManualInput]  = useState('');
  const [loading,      setLoading]      = useState(false);
  const [soundOn,      setSoundOn]      = useState(true);
  const [cameraErr,    setCameraErr]    = useState<string | null>(null);
  const [result,       setResult]       = useState<ScanResult | null>(null);
  const [scanCount,    setScanCount]    = useState(0);  // scans réussis de la session

  const videoRef    = useRef<HTMLVideoElement | null>(null);
  const canvasRef   = useRef<HTMLCanvasElement | null>(null);
  const streamRef   = useRef<MediaStream | null>(null);
  const lastScanRef = useRef<number>(0);            // timestamp dernier scan
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // ── Arrêt caméra ─────────────────────────────────────
  const stopCamera = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    streamRef.current?.getTracks().forEach(t => t.stop());
    streamRef.current = null;
  }, []);

  // ── Validation d'un QR value ─────────────────────────
  const validate = useCallback(async (qrValue: string) => {
    const trimmed = qrValue.trim();
    if (!trimmed || loading) return;

    // ── Cooldown anti-double-scan ─────────────────────
    const now = Date.now();
    if (now - lastScanRef.current < SCAN_COOLDOWN_MS) return;
    lastScanRef.current = now;

    setLoading(true);
    setResult(null);

    try {
      const data = await apiClient.post('/api/v1/tickets/scan', { qr_value: trimmed }) as {
        status: string;
        code?: string;
        scannedAt?: string;
        ticket?: { ticketNumber: string; holderName: string; ticketType: string };
      };

      if (data.status === 'ok' && data.ticket) {
        setResult({
          status:       'success',
          holderName:   data.ticket.holderName,
          ticketType:   data.ticket.ticketType,
          ticketNumber: data.ticket.ticketNumber,
        });
        setScanCount(c => c + 1);
        playBeep('success', soundOn);
      } else if (data.code === 'ALREADY_USED') {
        setResult({ status: 'already_used', scannedAt: data.scannedAt });
        playBeep('error', soundOn);
      } else if (data.code === 'CANCELLED') {
        setResult({ status: 'cancelled' });
        playBeep('error', soundOn);
      } else {
        setResult({ status: 'error', message: 'QR code invalide.' });
        playBeep('error', soundOn);
      }
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : 'Code QR inconnu ou invalide.';
      setResult({ status: 'error', message: msg });
      playBeep('error', soundOn);
    } finally {
      setLoading(false);
      setManualInput('');
    }
  }, [loading, soundOn]);

  // ── Démarrage caméra + détection jsQR ────────────────
  useEffect(() => {
    if (tab !== 'camera') return;

    setCameraErr(null);

    navigator.mediaDevices
      .getUserMedia({ video: { facingMode: 'environment', width: { ideal: 1280 }, height: { ideal: 720 } } })
      .then(stream => {
        streamRef.current = stream;
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          videoRef.current.setAttribute('playsinline', 'true');
          videoRef.current.play().catch(() => {/* autoplay policy */});
        }

        // ── Boucle de détection jsQR (cross-browser) ────
        intervalRef.current = setInterval(() => {
          const video  = videoRef.current;
          const canvas = canvasRef.current;
          if (!video || !canvas || video.readyState < 2 || video.paused) return;

          const ctx = canvas.getContext('2d', { willReadFrequently: true });
          if (!ctx) return;

          canvas.width  = video.videoWidth;
          canvas.height = video.videoHeight;
          ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

          const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
          const code    = jsQR(imgData.data, imgData.width, imgData.height, {
            inversionAttempts: 'dontInvert',
          });

          if (code?.data) {
            validate(code.data);
          }
        }, DETECT_INTERVAL);
      })
      .catch(() => {
        setCameraErr("Impossible d'accéder à la caméra. Vérifiez les permissions.");
        setTab('manual');
      });

    return stopCamera;
  }, [tab, validate, stopCamera]);

  const handleLogout = () => {
    stopCamera();
    dispatch(logout());
    router.replace('/login');
  };

  const dismiss = () => {
    setResult(null);
    // Relance la détection après dismiss
    lastScanRef.current = 0;
  };

  // ── Couleurs par statut ───────────────────────────────
  const overlayBg: Record<ScanStatus, string> = {
    idle:        '',
    scanning:    '',
    success:     '#14532d',
    error:       '#7f1d1d',
    already_used:'#78350f',
    cancelled:   '#1e1b4b',
  };

  return (
    <div className="min-h-screen bg-[#09090b] text-white flex flex-col font-sans select-none overflow-hidden">

      {/* ── Canvas caché pour jsQR ──────────────────────── */}
      <canvas ref={canvasRef} className="hidden" aria-hidden="true" />

      {/* ── Header ──────────────────────────────────────── */}
      <header className="h-14 shrink-0 bg-black/50 backdrop-blur-md px-4 flex items-center justify-between border-b border-white/5 z-20">
        {/* Retour dashboard (admin seulement) */}
        {agent?.role === 'admin' ? (
          <Link
            href="/scans"
            onClick={stopCamera}
            className="flex items-center gap-2 text-white/60 hover:text-white p-2 hover:bg-white/5 rounded-xl transition-all"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="text-[10px] font-bold uppercase tracking-widest hidden sm:inline">Dashboard</span>
          </Link>
        ) : (
          /* Identité agent */
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 bg-blue-600 rounded-full flex items-center justify-center shrink-0">
              <span className="text-[10px] font-bold">{agent?.name?.charAt(0)?.toUpperCase() ?? 'A'}</span>
            </div>
            <div>
              <p className="text-[11px] font-bold text-white/90 leading-tight">{agent?.name ?? 'Agent'}</p>
              <p className="text-[9px] text-white/40 uppercase tracking-wider">Scanneur</p>
            </div>
          </div>
        )}

        {/* Indicateur live + compteur */}
        <div className="flex items-center gap-2">
          <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-ping" />
          <span className="text-[9px] font-black uppercase tracking-[0.2em] text-white/70">LIVE</span>
          {scanCount > 0 && (
            <span className="ml-1 px-2 py-0.5 bg-green-600/30 text-green-400 rounded-full text-[9px] font-bold">
              {scanCount} validé{scanCount > 1 ? 's' : ''}
            </span>
          )}
        </div>

        {/* Contrôles droite */}
        <div className="flex items-center gap-1">
          <button
            onClick={() => setSoundOn(s => !s)}
            className="p-2 hover:bg-white/5 rounded-xl transition-all text-white/50 hover:text-white"
            aria-label={soundOn ? 'Couper le son' : 'Activer le son'}
          >
            {soundOn ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>
          <button
            onClick={handleLogout}
            className="p-2 hover:bg-red-600/20 hover:text-red-400 rounded-xl transition-all text-white/50"
            aria-label="Déconnexion"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* ── Onglets Camera / Manuel ─────────────────────── */}
      <div className="shrink-0 flex bg-white/5 border-b border-white/5">
        {(['camera', 'manual'] as const).map(t => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`flex-1 flex items-center justify-center gap-2 py-3.5 text-[10px] font-bold uppercase tracking-widest transition-all ${
              tab === t ? 'bg-white/10 text-white' : 'text-white/35 hover:text-white/60'
            }`}
          >
            {t === 'camera' ? <Camera className="w-3.5 h-3.5" /> : <Keyboard className="w-3.5 h-3.5" />}
            {t === 'camera' ? 'Scanner' : 'Manuel'}
          </button>
        ))}
      </div>

      {/* ── Corps principal ─────────────────────────────── */}
      <div className="flex-1 flex flex-col items-center justify-center p-5 gap-6">

        {tab === 'camera' ? (
          /* ── Viewfinder ──────────────────────────────── */
          <div className="w-full max-w-xs aspect-square relative">
            {/* Vidéo */}
            <video
              ref={videoRef}
              className="w-full h-full object-cover rounded-[28px] bg-zinc-950"
              muted
              playsInline
            />

            {/* Laser animé */}
            <div className="absolute inset-x-4 h-0.5 bg-gradient-to-r from-transparent via-blue-400 to-transparent rounded-full z-10 shadow-[0_0_12px_#60a5fa]"
              style={{ animation: 'scanLaser 2s ease-in-out infinite', top: '10%' }}
            />

            {/* Coins du viewfinder */}
            {[
              'top-4 left-4 border-t-2 border-l-2 rounded-tl-2xl',
              'top-4 right-4 border-t-2 border-r-2 rounded-tr-2xl',
              'bottom-4 left-4 border-b-2 border-l-2 rounded-bl-2xl',
              'bottom-4 right-4 border-b-2 border-r-2 rounded-br-2xl',
            ].map((cls, i) => (
              <div key={i} className={`absolute w-7 h-7 border-blue-400 ${cls}`} />
            ))}

            {/* Spinner de chargement */}
            {loading && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/40 rounded-[28px] z-20">
                <Loader2 className="w-8 h-8 animate-spin text-blue-400" />
              </div>
            )}

            {/* Erreur caméra */}
            {cameraErr && (
              <div className="absolute inset-0 bg-zinc-950 flex flex-col items-center justify-center p-6 text-center rounded-[28px] z-30">
                <AlertCircle className="w-10 h-10 text-red-400 mb-3" />
                <p className="text-xs font-semibold text-white/70">{cameraErr}</p>
              </div>
            )}
          </div>

        ) : (
          /* ── Saisie manuelle ─────────────────────────── */
          <div className="w-full max-w-sm bg-zinc-900 border border-white/8 rounded-3xl p-7 space-y-5">
            <div className="text-center space-y-1">
              <Wifi className="w-8 h-8 text-blue-400 mx-auto" />
              <h3 className="text-base font-bold">Saisie manuelle</h3>
              <p className="text-[11px] text-white/40">Collez ou saisissez la valeur QR du billet.</p>
            </div>
            <input
              type="text"
              value={manualInput}
              onChange={e => setManualInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && validate(manualInput)}
              placeholder="Valeur QR du billet…"
              className="w-full bg-black/60 border border-white/10 rounded-2xl px-4 py-3.5 text-[12px] font-mono text-white text-center tracking-wider outline-none focus:border-blue-500 transition-all"
              autoFocus
            />
            <button
              onClick={() => validate(manualInput)}
              disabled={loading || !manualInput.trim()}
              className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-2xl text-sm transition-all disabled:opacity-30 flex items-center justify-center gap-2"
            >
              {loading && <Loader2 className="w-4 h-4 animate-spin" />}
              Valider
            </button>
          </div>
        )}

        {/* Hint caméra */}
        {tab === 'camera' && !cameraErr && (
          <p className="text-[10px] text-white/30 text-center font-medium">
            Pointez la caméra vers le QR code du billet
          </p>
        )}
      </div>

      {/* ── Overlay de résultat (plein écran) ───────────── */}
      {result && (
        <div
          className="fixed inset-0 z-50 flex flex-col items-center justify-center p-8 text-center"
          style={{ backgroundColor: overlayBg[result.status] ?? '#7f1d1d' }}
        >
          <div className="space-y-6 animate-in zoom-in-95 duration-200">

            {/* Icône */}
            <div className="w-24 h-24 bg-white/15 rounded-full flex items-center justify-center mx-auto shadow-2xl">
              {result.status === 'success'
                ? <CheckCircle className="w-14 h-14 text-white" />
                : <XCircle className="w-14 h-14 text-white" />}
            </div>

            {/* Contenu selon statut */}
            {result.status === 'success' && (
              <>
                <div className="space-y-1">
                  <span className="inline-block px-4 py-1 bg-white/10 rounded-full text-[10px] font-black uppercase tracking-[0.3em]">
                    ✓ Accès Autorisé
                  </span>
                </div>
                <div>
                  <h2 className="text-4xl font-black uppercase font-mono leading-tight">
                    {result.holderName}
                  </h2>
                  <p className="text-white/70 text-lg font-semibold mt-2">{result.ticketType}</p>
                  <p className="text-white/40 font-mono text-xs mt-1">#{result.ticketNumber}</p>
                </div>
              </>
            )}

            {result.status === 'already_used' && (
              <>
                <span className="inline-block px-4 py-1 bg-white/10 rounded-full text-[10px] font-black uppercase tracking-[0.3em]">
                  ⚠ Déjà Scanné
                </span>
                <div>
                  <h2 className="text-3xl font-black uppercase font-mono">Billet Utilisé</h2>
                  {result.scannedAt && (
                    <p className="text-white/60 text-sm mt-2 font-medium">
                      Validé le {new Date(result.scannedAt).toLocaleDateString('fr-FR', {
                        day: '2-digit', month: 'long', year: 'numeric',
                        hour: '2-digit', minute: '2-digit',
                      })}
                    </p>
                  )}
                </div>
              </>
            )}

            {result.status === 'cancelled' && (
              <>
                <span className="inline-block px-4 py-1 bg-white/10 rounded-full text-[10px] font-black uppercase tracking-[0.3em]">
                  ✕ Annulé
                </span>
                <h2 className="text-3xl font-black uppercase font-mono">Billet Annulé</h2>
              </>
            )}

            {result.status === 'error' && (
              <>
                <span className="inline-block px-4 py-1 bg-white/10 rounded-full text-[10px] font-black uppercase tracking-[0.3em]">
                  ✕ Refusé
                </span>
                <h2 className="text-2xl font-black font-mono">{result.message ?? 'QR code invalide'}</h2>
              </>
            )}
          </div>

          {/* Bouton de réinitialisation */}
          <button
            onClick={dismiss}
            className="absolute bottom-12 px-10 py-4 bg-white text-black font-bold rounded-2xl text-sm uppercase tracking-widest shadow-xl active:scale-95 transition-all hover:bg-white/90"
          >
            Prochain billet
          </button>
        </div>
      )}

      {/* Keyframe du laser */}
      <style>{`
        @keyframes scanLaser {
          0%, 100% { top: 10%; opacity: 0.4; }
          50%       { top: 82%; opacity: 0.9; }
        }
      `}</style>
    </div>
  );
}
