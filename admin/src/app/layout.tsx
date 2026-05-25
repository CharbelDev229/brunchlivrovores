'use client';

import { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import {
  Home, Calendar, Ticket, ScanLine, Users,
  TrendingUp, Settings, User, LogOut, Globe, MessageSquare,
} from 'lucide-react';
import { Geist, Geist_Mono } from 'next/font/google';
import { ReduxProvider } from '@/providers/ReduxProvider';
import { useAppDispatch, useAppSelector } from '@/hooks/useRedux';
import {
  selectAgent,
  selectIsAuthenticated,
  logout,
  loginThunk,
} from '@/redux/slices/authSlice';
import './globals.css';
import logoSoxami from '../../public/LOGO SOXAMI log.png';

// ─── Fonts ────────────────────────────────────────────────────────────────────

const geistSans = Geist({ variable: '--font-geist-sans', subsets: ['latin'] });
const geistMono = Geist_Mono({ variable: '--font-geist-mono', subsets: ['latin'] });

// ─── Navigation config ────────────────────────────────────────────────────────

const MAIN_MENU = [
  { href: '/dashboard', label: 'Dashboard', icon: Home },
  { href: '/events', label: 'Événements', icon: Calendar },
  {
    href: '/tickets',
    label: 'Billetterie',
    icon: Ticket,
    subItems: [
      { href: '/tickets', label: 'Gestion Types' },
      { href: '/tickets/payments', label: 'Liste Paiements' },
    ],
  },
  { href: '/scans',        label: 'Scans & Contrôle', icon: ScanLine },
  { href: '/users',        label: 'Utilisateurs',     icon: Users },
  { href: '/transactions', label: 'Transactions',     icon: TrendingUp },
  { href: '/settings',         label: 'Paramètres',       icon: Settings },
  { href: '/site-content',     label: 'Contenu du Site',  icon: Globe },
  { href: '/contact-reviews',  label: 'Contacts & Avis',  icon: MessageSquare },
];

const OTHERS_MENU = [{ href: '/profile', label: 'Profil Admin', icon: User }];

// ─── Inner layout (needs Redux context) ──────────────────────────────────────

function AdminShell({ children }: { children: React.ReactNode }) {
  const router   = useRouter();
  const pathname = usePathname();
  const dispatch = useAppDispatch();
  const agent    = useAppSelector(selectAgent);
  const isAuth   = useAppSelector(selectIsAuthenticated);
  const [ready, setReady]   = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  useEffect(() => {
    setReady(true);
    // Redirige vers /login si non authentifié sur une page protégée
    if (!isAuth && pathname !== '/login') {
      router.replace('/login');
    }
  }, [isAuth, pathname, router]);

  const handleLogout = () => {
    dispatch(logout());
    router.push('/login');
  };

  const isLoginPage = pathname === '/login';

  if (!ready) return null;

  if (isLoginPage) return <>{children}</>;

  return (
    <div className="flex h-screen overflow-hidden">
      {/* ── Sidebar ── */}
      <aside className="w-64 shrink-0 flex flex-col h-full bg-[#f8f9fa] border-r border-gray-200">
        {/* Brand */}
        <div className="px-8 py-8 flex items-center gap-2">
          <div className="text-blue-600 font-bold text-2xl flex items-center">
            {/* Logo de soxami */}
            <img src={logoSoxami.src} width={50} height={50} alt="Logo de soxami" />
            <span className="text-gray-900 tracking-tight">SƆ́ XÁ MÌ</span>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex-1 overflow-y-auto mt-2">
          <div className="px-4 mb-2">
            <p className="px-4 text-[11px] font-semibold text-gray-400 uppercase tracking-widest mb-3">MENU PRINCIPAL</p>
            <nav className="space-y-1">
              {MAIN_MENU.map((item) => {
                const isActive = pathname === item.href || (item.subItems && pathname.startsWith(item.href));
                return (
                  <div key={item.label}>
                    <Link
                      href={item.href}
                      className={`flex items-center gap-4 px-4 py-3 rounded-lg text-sm font-medium transition-all relative ${
                        isActive ? 'bg-blue-100/50 text-blue-600' : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100/50'
                      }`}
                    >
                      {isActive && <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1.5 h-8 bg-blue-600 rounded-r-md" />}
                      <item.icon className={`w-5 h-5 ${isActive ? 'text-blue-600' : 'text-gray-500'}`} />
                      {item.label}
                    </Link>
                    {isActive && item.subItems && (
                      <div className="ml-9 mt-1 space-y-1">
                        {item.subItems.map((sub) => {
                          const isSubActive = pathname === sub.href;
                          return (
                            <Link
                              key={sub.label}
                              href={sub.href}
                              className={`block px-4 py-2 text-xs font-medium rounded-md transition-all ${
                                isSubActive ? 'text-blue-600 bg-blue-50/50' : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'
                              }`}
                            >
                              {sub.label}
                            </Link>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
            </nav>
          </div>

          <div className="px-4 mt-8 mb-6">
            <p className="px-4 text-[11px] font-semibold text-gray-400 uppercase tracking-widest mb-3">AUTRES</p>
            <nav className="space-y-1">
              {OTHERS_MENU.map((item) => {
                const isActive = pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    className={`flex items-center gap-4 px-4 py-3 rounded-lg text-sm font-medium transition-all relative ${
                      isActive ? 'bg-blue-100/50 text-blue-600' : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100/50'
                    }`}
                  >
                    {isActive && <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1.5 h-8 bg-blue-600 rounded-r-md" />}
                    <item.icon className={`w-5 h-5 ${isActive ? 'text-blue-600' : 'text-gray-500'}`} />
                    {item.label}
                  </Link>
                );
              })}

            </nav>
          </div>
        </div>
      </aside>

      {/* ── Main content ── */}
      <div className="flex-1 flex flex-col h-full overflow-hidden">
        {/* Global Header */}
        <header className="h-16 shrink-0 bg-white border-b border-gray-200 px-8 flex items-center justify-between z-30">
          <div className="flex items-center gap-4">
            <span className="text-gray-700 font-semibold text-lg tracking-tight capitalize">
              {pathname === '/dashboard' ? 'Tableau de Bord' : 
               pathname.startsWith('/events') ? 'Événements' : 
               pathname.startsWith('/tickets') ? 'Billetterie' :
               pathname.startsWith('/scans') ? 'Contrôle des Accès' :
               pathname.startsWith('/users') ? 'Utilisateurs' :
               pathname.startsWith('/transactions') ? 'Transactions' :
               pathname.startsWith('/settings') ? 'Paramètres' :
               pathname.startsWith('/site-content')    ? 'Contenu du Site' :
               pathname.startsWith('/contact-reviews') ? 'Contacts & Avis' :
               pathname.startsWith('/profile') ? 'Mon Profil' : 'Administration'}
            </span>
          </div>

          {/* User Profile + Dropdown */}
          {agent && (
            <div className="relative">
              <button 
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="flex items-center gap-3 p-1.5 hover:bg-gray-100 rounded-lg transition-all focus:outline-none"
              >
                <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                  <span className="text-xs font-bold text-white">
                    {agent.name.charAt(0).toUpperCase()}
                  </span>
                </div>
                <div className="text-left hidden sm:block">
                  <p className="text-xs font-bold text-gray-700 leading-tight">{agent.name}</p>
                  <p className="text-[10px] text-gray-400 uppercase tracking-wider leading-none">{agent.role}</p>
                </div>
                <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {dropdownOpen && (
                <>
                  {/* Backdrop to close dropdown */}
                  <div className="fixed inset-0 z-40" onClick={() => setDropdownOpen(false)} />
                  
                  {/* Dropdown Menu */}
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-lg border border-gray-100 py-1 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                    <Link
                      href="/profile"
                      onClick={() => setDropdownOpen(false)}
                      className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-all"
                    >
                      <User className="w-4 h-4 text-gray-400" />
                      Mon Profil
                    </Link>
                    <hr className="my-1 border-gray-100" />
                    <button
                      onClick={() => {
                        setDropdownOpen(false);
                        handleLogout();
                      }}
                      className="w-full flex items-center gap-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-all text-left"
                    >
                      <LogOut className="w-4 h-4 text-red-500" />
                      Déconnexion
                    </button>
                  </div>
                </>
              )}
            </div>
          )}
        </header>

        {/* Scrollable Children */}
        <main className="flex-1 overflow-auto bg-[#f5f7fa]">
          {children}
        </main>
      </div>
    </div>
  );
}

// ─── Root layout ──────────────────────────────────────────────────────────────

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="fr"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col text-gray-800 font-sans" style={{ backgroundColor: '#f5f7fa' }}>
        <ReduxProvider>
          <AdminShell>{children}</AdminShell>
        </ReduxProvider>
      </body>
    </html>
  );
}
