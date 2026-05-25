"use client";

import React from 'react';

const ReflectionHub = () => {
  const panels = [
    {
      id: 'panel-1',
      date: '30 Mai',
      title: 'Plume, Écran & Équité',
      description: 'Déconstruire les stéréotypes pour construire une société équitable par la plume et l\'écran.',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-brunch-green">
          <path d="M17 6.1H3" /><path d="M21 12.1H3" /><path d="M15.1 18H3" />
        </svg>
      ),
      tag: 'Hybride • Live Stream',
      position: 'top-right'
    },
    {
      id: 'panel-2',
      date: '27 Juin',
      title: 'Le Manuscrit de l\'autonomie',
      description: 'Comment la lecture donne un accès vital à l\'information sur la santé sexuelle.',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-brunch-green">
          <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
        </svg>
      ),
      tag: 'Hybride • Inscription Zoom',
      position: 'top-left'
    },
    {
      id: 'panel-3',
      date: '12 Juillet',
      title: 'L\'Avenir au Pluriel',
      description: 'Tracer de nouvelles trajectoires économiques par la connaissance et le leadership.',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-brunch-green">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
        </svg>
      ),
      tag: 'Hybride • Live',
      position: 'bottom-left'
    },
    {
      id: 'panel-4',
      date: '26 Juillet',
      title: 'Le Grand Brunch',
      description: 'Événement final de rencontre, de partage et de célébration de la littérature.',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-brunch-gold">
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
      ),
      tag: 'Jour J • Présentiel',
      position: 'bottom-right'
    }
  ];

  return (
    <section className="relative py-24 bg-brunch-dark overflow-hidden min-h-[900px] lg:min-h-[800px] flex items-center">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,#17A34A22_0%,transparent_60%)]"></div>
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brunch-green/10 blur-[120px] rounded-full animate-pulse-slow"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-brunch-gold/10 blur-[120px] rounded-full animate-pulse-slow" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          
          {/* Left Content - Hero Style */}
          <div className="max-w-xl text-left">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-brunch-gold text-[10px] font-bold uppercase tracking-[0.2em] mb-8 animate-fade-in">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brunch-gold opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-brunch-gold"></span>
              </span>
              Une initiative de l&apos;Association SƆ́ XÁ MÌ
            </div>
            
            <h2 className="text-4xl md:text-7xl font-['Petrov_Sans'] text-white mb-8 uppercase leading-[1.1] animate-slide-up">
              Au cœur de <br />
              <span className="text-brunch-green">la réflexion</span>
            </h2>
            
            <p className="text-brunch-cream/60 text-lg md:text-xl mb-12 font-['Montserrat'] font-light leading-relaxed animate-slide-up" style={{ animationDelay: '0.1s' }}>
              Participez à nos cycles de réflexion où la littérature béninoise rencontre les grands enjeux du développement humain.
              Un espace dynamique d&apos;échanges pour sensibiliser sur l&apos;égalité et l&apos;autonomisation.
            </p>

            <div className="mt-16 pt-10 border-t border-white/5 animate-fade-in" style={{ animationDelay: '0.4s' }}>
              <div className="flex items-center gap-6">
                <div className="flex -space-x-4">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="w-12 h-12 rounded-full border-4 border-brunch-dark bg-brunch-green/20 flex items-center justify-center text-xs font-bold text-white backdrop-blur-sm">
                      {String.fromCharCode(64 + i)}
                    </div>
                  ))}
                </div>
                <p className="text-brunch-cream/40 text-sm font-['Montserrat'] leading-relaxed">
                  Plus de <span className="text-white font-bold">500</span> <br />
                  personnes sensibilisées
                </p>
              </div>
            </div>
          </div>

          {/* Right Content - The Hub Visual */}
          <div className="relative h-[500px] md:h-[650px] flex items-center justify-center mt-12 lg:mt-0">
            
            {/* Background Lines (Decorative) */}
            <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-brunch-green/20 to-transparent absolute"></div>
                <div className="h-full w-[1px] bg-gradient-to-b from-transparent via-brunch-green/20 to-transparent absolute"></div>
                <div className="w-[80%] h-[80%] border border-brunch-green/10 rounded-full absolute animate-pulse-slow"></div>
            </div>

            {/* Central Hub */}
            <div className="relative z-20 group cursor-pointer">
              <div className="absolute inset-0 bg-brunch-green/30 blur-[60px] group-hover:bg-brunch-green/50 transition-all duration-700"></div>
              <div className="relative w-28 h-28 md:w-36 md:h-36 bg-brunch-dark border-2 border-brunch-green/40 rounded-[2.5rem] flex items-center justify-center transform rotate-45 group-hover:rotate-[225deg] transition-all duration-1000 shadow-[0_0_60px_rgba(23,163,74,0.4)]">
                <div className="transform -rotate-45 group-hover:rotate-[-225deg] transition-all duration-1000">
                  <svg viewBox="0 0 24 24" className="w-12 h-12 md:w-16 md:h-16 text-brunch-green fill-current drop-shadow-[0_0_10px_rgba(23,163,74,0.8)]">
                    <path d="M13 10V3L4 14H11V21L20 10H13Z" />
                  </svg>
                </div>
              </div>
              
              {/* Pulsing rings around hub */}
              <div className="absolute inset-0 -m-10 border border-brunch-green/20 rounded-full animate-pulse-slow"></div>
              <div className="absolute inset-0 -m-20 border border-brunch-green/5 rounded-full animate-pulse-slow" style={{ animationDelay: '1s' }}></div>
            </div>

            {/* Connecting Lines (SVG) - Hidden on small mobile */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-40 hidden sm:block" viewBox="0 0 600 600">
              <defs>
                <linearGradient id="line-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#17A34A" stopOpacity="0" />
                  <stop offset="50%" stopColor="#17A34A" stopOpacity="1" />
                  <stop offset="100%" stopColor="#17A34A" stopOpacity="0" />
                </linearGradient>
              </defs>
              {/* Animated paths */}
              <path d="M300 300 L480 120" stroke="url(#line-grad)" strokeWidth="1" fill="none" className="animate-dash" style={{ strokeDasharray: '20, 10' }} />
              <path d="M300 300 L120 120" stroke="url(#line-grad)" strokeWidth="1" fill="none" className="animate-dash-reverse" style={{ strokeDasharray: '20, 10' }} />
              <path d="M300 300 L120 480" stroke="url(#line-grad)" strokeWidth="1" fill="none" className="animate-dash" style={{ strokeDasharray: '20, 10' }} />
              <path d="M300 300 L480 480" stroke="url(#line-grad)" strokeWidth="1" fill="none" className="animate-dash-reverse" style={{ strokeDasharray: '20, 10' }} />
            </svg>

            {/* Panel Boxes */}
            {panels.map((panel, idx) => {
              const positions = {
                'top-right': 'top-0 right-0 md:top-4 md:right-4',
                'top-left': 'top-0 left-0 md:top-4 md:left-4',
                'bottom-left': 'bottom-0 left-0 md:bottom-4 md:left-4',
                'bottom-right': 'bottom-0 right-0 md:bottom-4 md:right-4'
              };
              
              return (
                <div 
                  key={panel.id}
                  className={`absolute ${positions[panel.position as keyof typeof positions]} w-56 md:w-64 z-30 transition-all duration-500 hover:-translate-y-2`}
                  style={{ transitionDelay: `${idx * 100}ms` }}
                >
                  <div className="bg-[#1a2234]/80 backdrop-blur-2xl border border-white/10 p-6 rounded-3xl shadow-2xl hover:border-brunch-green/50 hover:bg-[#1a2234] transition-all group/box">
                    <div className="flex items-center justify-between mb-5">
                      <div className="p-2.5 rounded-xl bg-brunch-green/10 border border-brunch-green/20 group-hover/box:bg-brunch-green/20 transition-colors">
                        {panel.icon}
                      </div>
                      <span className="text-[10px] font-black text-brunch-green uppercase tracking-[0.2em] bg-white/5 px-2.5 py-1 rounded-lg">
                        {panel.date}
                      </span>
                    </div>
                    <h4 className="text-white font-['Petrov_Sans'] text-sm md:text-base mb-3 group-hover/box:text-brunch-green transition-colors uppercase leading-tight">
                      {panel.title}
                    </h4>
                    <p className="text-brunch-cream/40 text-[11px] md:text-xs leading-relaxed font-['Montserrat'] font-medium">
                      {panel.description}
                    </p>
                    
                    {/* Tiny connector line/dot */}
                    <div className={`hidden md:block absolute w-8 h-[1px] bg-gradient-to-r from-brunch-green to-transparent 
                      ${panel.position === 'top-right' ? 'bottom-0 left-0 -translate-x-full translate-y-full rotate-[135deg] origin-top-right' : ''}
                      ${panel.position === 'top-left' ? 'bottom-0 right-0 translate-x-full translate-y-full rotate-45 origin-top-left' : ''}
                      ${panel.position === 'bottom-left' ? 'top-0 right-0 translate-x-full -translate-y-full rotate-[135deg] origin-bottom-left' : ''}
                      ${panel.position === 'bottom-right' ? 'top-0 left-0 -translate-x-full -translate-y-full rotate-45 origin-bottom-right' : ''}
                    `}></div>
                  </div>
                </div>
              );
            })}

          </div>
        </div>
      </div>
      
      <style jsx>{`
        @keyframes dash {
          to { stroke-dashoffset: -100; }
        }
        @keyframes dash-reverse {
          to { stroke-dashoffset: 100; }
        }
        .animate-dash {
          animation: dash 10s linear infinite;
        }
        .animate-dash-reverse {
          animation: dash-reverse 10s linear infinite;
        }
      `}</style>
    </section>
  );
};

export default ReflectionHub;

