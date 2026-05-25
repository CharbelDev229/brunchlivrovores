'use client';

import { useState } from 'react';
import {
  Globe, Layout, Image as ImageIcon,
  Save, CheckCircle, Loader2, Edit3,
} from 'lucide-react';
import { useSiteContent } from '@/features/site-content/hooks/useSiteContent';

export default function SiteContentPage() {
  const [activeSection, setActiveSection] = useState('hero');
  const {
    siteContents,
    setSiteContents,
    loading,
    initialLoading,
    success,
    error,
    handleSave,
  } = useSiteContent();

  if (initialLoading) {
    return (
      <div className="flex items-center justify-center h-full">
        <Loader2 className="w-10 h-10 animate-spin text-blue-600" />
      </div>
    );
  }

  return (
    <div className="p-8 max-w-[1200px] mx-auto">
      {/* Toasts */}
      {success && (
        <div className="fixed top-8 right-8 z-50 animate-in fade-in slide-in-from-top-4 duration-300">
          <div className="bg-green-600 text-white px-6 py-4 rounded-2xl flex items-center gap-3">
            <CheckCircle className="w-6 h-6" />
            <span className="font-bold">{success}</span>
          </div>
        </div>
      )}

      <div className="mb-10">
        <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Contenu du Site Web</h1>
        <p className="text-gray-500 mt-1 font-medium">Modifiez les textes et images visibles par vos clients.</p>
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Navigation Sidebar */}
        <div className="w-full md:w-64 space-y-1">
          {[
            { id: 'hero', label: 'Section Hero', icon: Layout },
            { id: 'thematic', label: 'Thématiques', icon: Globe },
            { id: 'concept', label: 'Concept', icon: Edit3 },
            { id: 'images', label: 'Images & Assets', icon: ImageIcon },
          ].map((sec) => (
            <button
              key={sec.id}
              onClick={() => setActiveSection(sec.id)}
              className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-2xl text-sm font-bold transition-all ${
                activeSection === sec.id 
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-100' 
                  : 'text-gray-500 hover:bg-gray-100 hover:text-gray-900'
              }`}
            >
              <sec.icon className="w-5 h-5" />
              {sec.label}
            </button>
          ))}
        </div>

        {/* Content Area */}
        <div className="flex-1 bg-white rounded-[32px] p-8 min-h-[600px] border border-gray-100">
          
          {activeSection === 'hero' && siteContents.hero && (
            <div className="space-y-8 animate-in fade-in duration-300">
              <div className="flex justify-between items-center border-b border-gray-50 pb-4">
                <h2 className="text-xl font-bold text-gray-900 text-black">Section Hero (Accueil)</h2>
                <button 
                  onClick={() => handleSave('hero')}
                  disabled={loading}
                  className="px-6 py-2 bg-blue-600 text-white font-bold rounded-xl flex items-center gap-2 hover:bg-blue-700 transition-all"
                >
                  {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                  Sauvegarder
                </button>
              </div>

              <div className="space-y-6">
                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 ml-1">Grand Titre</label>
                  <input 
                    type="text"
                    value={siteContents.hero.title}
                    onChange={(e) => setSiteContents({...siteContents, hero: {...siteContents.hero, title: e.target.value}})}
                    className="w-full px-5 py-3 bg-gray-50 border border-gray-100 rounded-2xl focus:bg-white focus:border-blue-500 outline-none transition-all font-bold text-black"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 ml-1">Description (Sous-titre)</label>
                  <textarea 
                    rows={4}
                    value={siteContents.hero.description}
                    onChange={(e) => setSiteContents({...siteContents, hero: {...siteContents.hero, description: e.target.value}})}
                    className="w-full px-5 py-3 bg-gray-50 border border-gray-100 rounded-2xl focus:bg-white focus:border-blue-500 outline-none transition-all font-bold text-black resize-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 ml-1">Édition (ex: 3ème)</label>
                    <input 
                      type="text"
                      value={siteContents.hero.edition}
                      onChange={(e) => setSiteContents({...siteContents, hero: {...siteContents.hero, edition: e.target.value}})}
                      className="w-full px-5 py-3 bg-gray-50 border border-gray-100 rounded-2xl focus:bg-white focus:border-blue-500 outline-none transition-all font-bold text-black"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 ml-1">Bouton Principal</label>
                    <input 
                      type="text"
                      value={siteContents.hero.cta_primary}
                      onChange={(e) => setSiteContents({...siteContents, hero: {...siteContents.hero, cta_primary: e.target.value}})}
                      className="w-full px-5 py-3 bg-gray-50 border border-gray-100 rounded-2xl focus:bg-white focus:border-blue-500 outline-none transition-all font-bold text-black"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeSection === 'thematic' && siteContents.thematic && (
            <div className="space-y-8 animate-in fade-in duration-300">
              <div className="flex justify-between items-center border-b border-gray-50 pb-4">
                <h2 className="text-xl font-bold text-gray-900 text-black">Section Thématiques</h2>
                <button 
                  onClick={() => handleSave('thematic')}
                  disabled={loading}
                  className="px-6 py-2 bg-blue-600 text-white font-bold rounded-xl flex items-center gap-2 hover:bg-blue-700 transition-all"
                >
                  {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                  Sauvegarder
                </button>
              </div>

              <div className="space-y-6">
                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 ml-1 text-black">Titre de la section</label>
                  <input 
                    type="text"
                    value={siteContents.thematic.title}
                    onChange={(e) => setSiteContents({...siteContents, thematic: {...siteContents.thematic, title: e.target.value}})}
                    className="w-full px-5 py-3 bg-gray-50 border border-gray-100 rounded-2xl focus:bg-white focus:border-blue-500 outline-none transition-all font-bold text-black"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 ml-1 text-black">Thème principal</label>
                  <input 
                    type="text"
                    value={siteContents.thematic.subtitle}
                    onChange={(e) => setSiteContents({...siteContents, thematic: {...siteContents.thematic, subtitle: e.target.value}})}
                    className="w-full px-5 py-3 bg-gray-50 border border-gray-100 rounded-2xl focus:bg-white focus:border-blue-500 outline-none transition-all font-bold text-black"
                  />
                </div>

                <div className="pt-4 space-y-4">
                  <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Piliers (Thèmes)</label>
                  {siteContents.thematic.items.map((item: any, idx: number) => (
                    <div key={idx} className="p-6 bg-gray-50 rounded-[24px] space-y-4 border border-gray-100">
                      <div className="grid grid-cols-2 gap-4">
                        <input 
                          type="text"
                          value={item.title}
                          onChange={(e) => {
                            const newItems = [...siteContents.thematic.items];
                            newItems[idx].title = e.target.value;
                            setSiteContents({...siteContents, thematic: {...siteContents.thematic, items: newItems}});
                          }}
                          placeholder="Titre du pilier"
                          className="w-full px-4 py-2.5 bg-white border border-gray-100 rounded-xl outline-none focus:border-blue-500 transition-all font-bold text-black"
                        />
                        <input 
                          type="text"
                          value={item.desc}
                          onChange={(e) => {
                            const newItems = [...siteContents.thematic.items];
                            newItems[idx].desc = e.target.value;
                            setSiteContents({...siteContents, thematic: {...siteContents.thematic, items: newItems}});
                          }}
                          placeholder="Description courte"
                          className="w-full px-4 py-2.5 bg-white border border-gray-100 rounded-xl outline-none focus:border-blue-500 transition-all font-bold text-black"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeSection === 'concept' && siteContents.concept && (
            <div className="space-y-8 animate-in fade-in duration-300">
              <div className="flex justify-between items-center border-b border-gray-50 pb-4">
                <h2 className="text-xl font-bold text-gray-900 text-black">Section Concept</h2>
                <button 
                  onClick={() => handleSave('concept')}
                  disabled={loading}
                  className="px-6 py-2 bg-blue-600 text-white font-bold rounded-xl flex items-center gap-2 hover:bg-blue-700 transition-all"
                >
                  {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                  Sauvegarder
                </button>
              </div>

              <div className="space-y-6">
                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 ml-1 text-black">Titre principal</label>
                  <input 
                    type="text"
                    value={siteContents.concept.title}
                    onChange={(e) => setSiteContents({...siteContents, concept: {...siteContents.concept, title: e.target.value}})}
                    className="w-full px-5 py-3 bg-gray-50 border border-gray-100 rounded-2xl focus:bg-white focus:border-blue-500 outline-none transition-all font-bold text-black"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 ml-1 text-black">Premier paragraphe</label>
                  <textarea 
                    rows={3}
                    value={siteContents.concept.p1}
                    onChange={(e) => setSiteContents({...siteContents, concept: {...siteContents.concept, p1: e.target.value}})}
                    className="w-full px-5 py-3 bg-gray-50 border border-gray-100 rounded-2xl focus:bg-white focus:border-blue-500 outline-none transition-all font-bold text-black resize-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 ml-1 text-black">Deuxième paragraphe</label>
                  <textarea 
                    rows={3}
                    value={siteContents.concept.p2}
                    onChange={(e) => setSiteContents({...siteContents, concept: {...siteContents.concept, p2: e.target.value}})}
                    className="w-full px-5 py-3 bg-gray-50 border border-gray-100 rounded-2xl focus:bg-white focus:border-blue-500 outline-none transition-all font-bold text-black resize-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-6 p-6 bg-blue-50 rounded-[24px]">
                  <div>
                    <label className="block text-xs font-bold text-blue-400 uppercase tracking-widest mb-2 ml-1">Valeur Stat (ex: +200)</label>
                    <input 
                      type="text"
                      value={siteContents.concept.stats.value}
                      onChange={(e) => setSiteContents({...siteContents, concept: {...siteContents.concept, stats: {...siteContents.concept.stats, value: e.target.value}}})}
                      className="w-full px-5 py-3 bg-white border border-transparent rounded-2xl focus:border-blue-500 outline-none transition-all font-bold text-black"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-blue-400 uppercase tracking-widest mb-2 ml-1">Label Stat (ex: Livres offerts)</label>
                    <input 
                      type="text"
                      value={siteContents.concept.stats.label}
                      onChange={(e) => setSiteContents({...siteContents, concept: {...siteContents.concept, stats: {...siteContents.concept.stats, label: e.target.value}}})}
                      className="w-full px-5 py-3 bg-white border border-transparent rounded-2xl focus:border-blue-500 outline-none transition-all font-bold text-black"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeSection === 'images' && (
            <div className="flex flex-col items-center justify-center h-[400px] text-center space-y-4">
              <div className="w-20 h-20 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mb-4">
                <ImageIcon className="w-10 h-10" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 text-black">Gestionnaire de Médias</h3>
              <p className="text-gray-500 max-w-sm font-medium">
                Cette fonctionnalité sera bientôt disponible. Elle vous permettra de télécharger directement vos images dans le cloud.
              </p>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
