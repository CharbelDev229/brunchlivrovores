'use client';

import { useState } from 'react';
import {
  Key, Shield, Bell,
  Save, Globe, Mail, Phone,
  Eye, EyeOff, CheckCircle,
  AlertTriangle, Loader2,
} from 'lucide-react';
import { useSettings } from '@/features/settings/hooks/useSettings';

export default function SettingsPage() {
  const {
    settings,
    setSettings,
    loading,
    initialLoading,
    success,
    error,
    handleSave,
  } = useSettings();

  const [showKeys, setShowKeys] = useState(false);

  const tabs = [
    { id: 'general',       label: 'Général',        icon: Globe },
    { id: 'payments',      label: 'Paiements',      icon: Key },
    { id: 'security',      label: 'Sécurité',       icon: Shield },
    { id: 'notifications', label: 'Notifications',  icon: Bell },
  ];

  const [activeTab, setActiveTab] = useState('general');

  if (initialLoading) {
    return (
      <div className="flex items-center justify-center h-full">
        <Loader2 className="w-10 h-10 animate-spin text-blue-600" />
      </div>
    );
  }

  return (
    <div className="p-8 max-w-[1200px] mx-auto">
      {/* Toast Notifications */}
      {success && (
        <div className="fixed top-8 right-8 z-50 animate-in fade-in slide-in-from-top-4 duration-300">
          <div className="bg-green-600 text-white px-6 py-4 rounded-2xl flex items-center gap-3">
            <CheckCircle className="w-6 h-6" />
            <span className="font-bold">{success}</span>
          </div>
        </div>
      )}

      {error && (
        <div className="fixed top-8 right-8 z-50 animate-in fade-in slide-in-from-top-4 duration-300">
          <div className="bg-red-600 text-white px-6 py-4 rounded-2xl flex items-center gap-3">
            <AlertTriangle className="w-6 h-6" />
            <span className="font-bold">{error}</span>
          </div>
        </div>
      )}

      <div className="mb-10">
        <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Paramètres du Système</h1>
        <p className="text-gray-500 mt-1 font-medium">Gérez la configuration globale de votre plateforme de billetterie.</p>
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Navigation Sidebar */}
        <div className="w-full md:w-64 space-y-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-2xl text-sm font-bold transition-all ${
                activeTab === tab.id 
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-100' 
                  : 'text-gray-500 hover:bg-gray-100 hover:text-gray-900'
              }`}
            >
              <tab.icon className="w-5 h-5" />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content Area */}
        <div className="flex-1 bg-white rounded-[32px] p-8 min-h-[600px] border border-gray-100">
          <form onSubmit={handleSave} className="space-y-8">
            
            {activeTab === 'general' && (
              <div className="space-y-6 animate-in fade-in duration-300">
                <div className="border-b border-gray-100 pb-4">
                  <h2 className="text-xl font-bold text-gray-900">Configuration Générale</h2>
                  <p className="text-sm text-gray-500 font-medium">Informations visibles sur l'interface client.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 ml-1">Nom de l'application</label>
                    <div className="relative">
                      <Globe className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <input 
                        type="text"
                        value={settings.app_name}
                        onChange={(e) => setSettings({...settings, app_name: e.target.value})}
                        className="w-full pl-11 pr-4 py-3 bg-gray-50 border border-transparent rounded-2xl focus:bg-white focus:border-blue-500 outline-none transition-all font-bold text-black"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 ml-1">Titre de l'événement</label>
                    <input 
                      type="text"
                      value={settings.event_title}
                      onChange={(e) => setSettings({...settings, event_title: e.target.value})}
                      className="w-full px-5 py-3 bg-gray-50 border border-transparent rounded-2xl focus:bg-white focus:border-blue-500 outline-none transition-all font-bold text-black"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 ml-1">Email de contact</label>
                    <div className="relative">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <input 
                        type="email"
                        value={settings.contact_email}
                        onChange={(e) => setSettings({...settings, contact_email: e.target.value})}
                        className="w-full pl-11 pr-4 py-3 bg-gray-50 border border-transparent rounded-2xl focus:bg-white focus:border-blue-500 outline-none transition-all font-bold text-black"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 ml-1">Téléphone support</label>
                    <div className="relative">
                      <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <input 
                        type="text"
                        value={settings.contact_phone}
                        onChange={(e) => setSettings({...settings, contact_phone: e.target.value})}
                        className="w-full pl-11 pr-4 py-3 bg-gray-50 border border-transparent rounded-2xl focus:bg-white focus:border-blue-500 outline-none transition-all font-bold text-black"
                      />
                    </div>
                  </div>
                </div>

                <div className="p-6 bg-amber-50 rounded-[24px] border border-amber-100 flex items-start gap-4 mt-8">
                  <div className="p-3 bg-white rounded-xl text-amber-600">
                    <AlertTriangle className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-amber-900">Mode Maintenance</h3>
                    <p className="text-sm text-amber-700/80 mt-1 font-medium leading-relaxed">
                      L'activation de ce mode bloquera toutes les nouvelles réservations sur le site web. Les administrateurs garderont l'accès au dashboard.
                    </p>
                    <button 
                      type="button"
                      onClick={() => setSettings({...settings, maintenance_mode: !settings.maintenance_mode})}
                      className={`mt-4 px-6 py-2.5 rounded-xl font-bold text-sm transition-all ${
                        settings.maintenance_mode 
                          ? 'bg-amber-500 text-white' 
                          : 'bg-white text-amber-600 hover:bg-amber-100'
                      }`}
                    >
                      {settings.maintenance_mode ? 'Maintenance Active' : 'Activer maintenant'}
                    </button>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'payments' && (
              <div className="space-y-6 animate-in fade-in duration-300">
                <div className="border-b border-gray-100 pb-4 flex justify-between items-end">
                  <div>
                    <h2 className="text-xl font-bold text-gray-900">API Kkiapay</h2>
                    <p className="text-sm text-gray-500 font-medium">Configurez vos clés de paiement en ligne.</p>
                  </div>
                  <button 
                    type="button"
                    onClick={() => setShowKeys(!showKeys)}
                    className="text-sm font-bold text-blue-600 flex items-center gap-2 hover:underline"
                  >
                    {showKeys ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    {showKeys ? 'Masquer les clés' : 'Afficher les clés'}
                  </button>
                </div>

                <div className="grid grid-cols-1 gap-6">
                  <div>
                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 ml-1">Clé Publique (Public Key)</label>
                    <input 
                      type={showKeys ? 'text' : 'password'}
                      value={settings.kkiapay_public_key}
                      onChange={(e) => setSettings({...settings, kkiapay_public_key: e.target.value})}
                      className="w-full px-5 py-3 bg-gray-50 border border-transparent rounded-2xl focus:bg-white focus:border-blue-500 outline-none transition-all font-mono text-sm text-black font-bold"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 ml-1">Clé Privée (Private Key)</label>
                    <input 
                      type={showKeys ? 'text' : 'password'}
                      value={settings.kkiapay_private_key}
                      onChange={(e) => setSettings({...settings, kkiapay_private_key: e.target.value})}
                      className="w-full px-5 py-3 bg-gray-50 border border-transparent rounded-2xl focus:bg-white focus:border-blue-500 outline-none transition-all font-mono text-sm text-black font-bold"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 ml-1">Clé Secrète (Secret Key)</label>
                    <input 
                      type={showKeys ? 'text' : 'password'}
                      value={settings.kkiapay_secret_key}
                      onChange={(e) => setSettings({...settings, kkiapay_secret_key: e.target.value})}
                      className="w-full px-5 py-3 bg-gray-50 border border-transparent rounded-2xl focus:bg-white focus:border-blue-500 outline-none transition-all font-mono text-sm text-black font-bold"
                    />
                  </div>

                  <div className="pt-4 p-6 bg-blue-50 rounded-[24px] border border-blue-100">
                    <h3 className="font-bold text-blue-900 flex items-center gap-2 mb-2">
                      <Shield className="w-5 h-5" />
                      Environnement Sandbox
                    </h3>
                    <p className="text-sm text-blue-700/80 mb-4 font-medium">
                      Le mode Sandbox permet de tester les paiements sans débit réel. Désactivez-le uniquement pour la mise en production.
                    </p>
                    <label className="flex items-center gap-3 cursor-pointer select-none">
                      <div 
                        onClick={() => setSettings({...settings, kkiapay_is_sandbox: !settings.kkiapay_is_sandbox})}
                        className={`w-12 h-6 rounded-full relative transition-colors ${settings.kkiapay_is_sandbox ? 'bg-blue-600' : 'bg-gray-300'}`}
                      >
                        <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all ${settings.kkiapay_is_sandbox ? 'left-7' : 'left-1'}`} />
                      </div>
                      <span className="font-bold text-blue-900">Mode Sandbox Actif</span>
                    </label>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'security' && (
              <div className="space-y-6 animate-in fade-in duration-300">
                <div className="border-b border-gray-100 pb-4">
                  <h2 className="text-xl font-bold text-gray-900">Sécurité du Compte</h2>
                  <p className="text-sm text-gray-500 font-medium">Gérez votre mot de passe et l'accès à votre compte.</p>
                </div>

                <div className="max-w-md space-y-6">
                  <div>
                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 ml-1 text-black">Mot de passe actuel</label>
                    <input type="password" placeholder="••••••••" className="w-full px-5 py-3 bg-gray-50 border border-transparent rounded-2xl focus:bg-white focus:border-blue-500 outline-none transition-all text-black" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 ml-1 text-black">Nouveau mot de passe</label>
                    <input type="password" placeholder="••••••••" className="w-full px-5 py-3 bg-gray-50 border border-transparent rounded-2xl focus:bg-white focus:border-blue-500 outline-none transition-all text-black" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 ml-1 text-black">Confirmer le nouveau mot de passe</label>
                    <input type="password" placeholder="••••••••" className="w-full px-5 py-3 bg-gray-50 border border-transparent rounded-2xl focus:bg-white focus:border-blue-500 outline-none transition-all text-black" />
                  </div>
                </div>
              </div>
            )}

            {/* Footer Actions */}
            <div className="pt-8 border-t border-gray-100 flex justify-end gap-3">
              <button 
                type="button"
                className="px-8 py-3.5 bg-gray-50 text-gray-500 font-bold rounded-2xl hover:bg-gray-100 transition-all"
              >
                Réinitialiser
              </button>
              <button 
                type="submit"
                disabled={loading}
                className="px-10 py-3.5 bg-blue-600 text-white font-bold rounded-2xl hover:bg-blue-700 transition-all flex items-center gap-2"
              >
                {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Save className="w-5 h-5" />}
                Enregistrer les modifications
              </button>
            </div>

          </form>
        </div>
      </div>
    </div>
  );
}
