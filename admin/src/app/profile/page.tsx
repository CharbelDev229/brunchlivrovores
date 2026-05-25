'use client';

import { useState, useEffect } from 'react';
import { 
  User, Mail, Shield, Calendar, 
  Edit2, Save, Camera, LogOut,
  CheckCircle, Loader2
} from 'lucide-react';

export default function ProfilePage() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState<string | null>(null);
  const [adminData, setAdminData] = useState({
    name: 'Super Admin',
    username: 'admin',
    role: 'Administrateur',
    email: 'admin@soxami.com',
    joinDate: 'Janvier 2025'
  });

  useEffect(() => {
    const name = sessionStorage.getItem('admin_name');
    if (name) setAdminData(prev => ({ ...prev, name }));
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    setLoading(false);
    setSuccess("Profil mis à jour !");
    setTimeout(() => setSuccess(null), 3000);
  };

  return (
    <div className="p-8 max-w-[1000px] mx-auto">
      {/* Toast Notification */}
      {success && (
        <div className="fixed top-8 right-8 z-50 animate-in fade-in slide-in-from-top-4 duration-300">
          <div className="bg-green-600 text-white px-6 py-4 rounded-2xl flex items-center gap-3">
            <CheckCircle className="w-6 h-6" />
            <span className="font-bold">{success}</span>
          </div>
        </div>
      )}

      <div className="mb-10">
        <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Mon Profil Admin</h1>
        <p className="text-gray-500 mt-1 font-medium">Gérez vos informations personnelles et votre rôle.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Avatar & Quick Info */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white rounded-[32px] p-8 border border-gray-100 flex flex-col items-center text-center">
            <div className="relative group mb-6">
              <div className="w-32 h-32 bg-blue-50 rounded-full flex items-center justify-center border-4 border-white shadow-sm overflow-hidden">
                <User className="w-16 h-16 text-blue-600" />
              </div>
              <button className="absolute bottom-0 right-0 p-2.5 bg-white border border-gray-100 rounded-xl text-gray-600 hover:text-blue-600 transition-all opacity-0 group-hover:opacity-100">
                <Camera className="w-4 h-4" />
              </button>
            </div>

            <h2 className="text-xl font-bold text-gray-900">{adminData.name}</h2>
            <p className="text-sm text-blue-600 font-bold bg-blue-50 px-4 py-1 rounded-full mt-2 uppercase tracking-wider">
              {adminData.role}
            </p>

            <div className="w-full mt-8 pt-8 border-t border-gray-50 space-y-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-400 font-medium">Username</span>
                <span className="text-gray-900 font-bold">@{adminData.username}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-400 font-medium">Membre depuis</span>
                <span className="text-gray-900 font-bold">{adminData.joinDate}</span>
              </div>
            </div>
          </div>

          <div className="bg-[#1e1b4b] rounded-[32px] p-8 text-white">
            <Shield className="w-8 h-8 mb-4 opacity-50" />
            <h3 className="font-bold text-lg mb-2">Accès Sécurisé</h3>
            <p className="text-sm text-blue-100/70 font-medium leading-relaxed">
              Votre compte bénéficie des permissions maximales. Veillez à ne jamais partager vos identifiants.
            </p>
          </div>
        </div>

        {/* Right Column: Edit Form */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-[32px] p-8 border border-gray-100">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-lg font-bold text-gray-900">Informations Personnelles</h3>
              <Edit2 className="w-5 h-5 text-gray-300" />
            </div>

            <form onSubmit={handleSave} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 ml-1">Nom Complet</label>
                  <input 
                    type="text"
                    value={adminData.name}
                    onChange={(e) => setAdminData({...adminData, name: e.target.value})}
                    className="w-full px-5 py-3.5 bg-gray-50 border border-transparent rounded-2xl focus:bg-white focus:border-blue-500 outline-none transition-all font-medium"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 ml-1">Nom d'utilisateur</label>
                  <input 
                    type="text"
                    disabled
                    value={adminData.username}
                    className="w-full px-5 py-3.5 bg-gray-50 border border-transparent rounded-2xl font-medium opacity-50 cursor-not-allowed"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 ml-1">Email Professionnel</label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input 
                      type="email"
                      value={adminData.email}
                      onChange={(e) => setAdminData({...adminData, email: e.target.value})}
                      className="w-full pl-11 pr-4 py-3.5 bg-gray-50 border border-transparent rounded-2xl focus:bg-white focus:border-blue-500 outline-none transition-all font-medium"
                    />
                  </div>
                </div>
              </div>

              <div className="pt-8 border-t border-gray-50 flex justify-end">
                <button 
                  type="submit"
                  disabled={loading}
                  className="px-10 py-4 bg-blue-600 text-white font-bold rounded-2xl hover:bg-blue-700 transition-all flex items-center gap-2 shadow-lg shadow-blue-100"
                >
                  {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Save className="w-5 h-5" />}
                  Mettre à jour le profil
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
