const fs = require('fs');

const svgPath = 'c:/Users/DELL/Downloads/JAWA/Projet/soxami/apps/brunch/public/svg/BL3 JS.svg';
const outputPath = 'c:/Users/DELL/Downloads/JAWA/Projet/soxami/apps/brunch/src/components/BrunchPosterCustomizer.tsx';

const svgContent = fs.readFileSync(svgPath, 'utf8');

// 1. Extraire la balise d'ouverture SVG
const svgOpenTag = svgContent.match(/^(<svg[^>]*>)/)[1];

// 2. Extraire la section <defs> (elle est à la fin pour les SVG Illustrator)
const defsSection = svgContent.match(/<defs>[\s\S]*<\/defs>/)[0];

// 3. Extraire le body entre <svg...> et </svg>, sans les defs
let body = svgContent.slice(svgOpenTag.length, svgContent.lastIndexOf('</svg>'));
body = body.replace(defsSection, '');

// 4. Trouver l'élément <use> qui référence _Image7 dans le body
const useImage7Regex = /<use[^>]+xlink:href="#_Image7"[^>]*\/>/;
const useMatch = body.match(useImage7Regex);
if (!useMatch) { console.error('use#_Image7 non trouvé'); process.exit(1); }

const splitIdx = body.indexOf(useMatch[0]);
const part1Body = body.slice(0, splitIdx);
const part2Body = body.slice(splitIdx + useMatch[0].length);

// 5. Construire chaque SVG complet (avec les defs dans les deux)
// Part1 = background + éléments AVANT la photo
// Part2 = texte "J'Y SERAI" + éléments APRÈS la photo (fond transparent)
const buildSvg = (bodyPart) =>
  `${svgOpenTag}${defsSection}${bodyPart}</svg>`;

const svg1 = buildSvg(part1Body);
const svg2 = buildSvg(part2Body);

// 6. Échapper pour l'insertion dans template literal
const esc = (s) => s.replace(/`/g, '\\`').replace(/\$/g, '\\$');

const componentCode = `
'use client';

import React, { useState, useRef, ChangeEvent } from 'react';
import * as htmlToImage from 'html-to-image';

/**
 * Composant J'y Serai – Affiche personnalisable
 * Architecture: 3 couches superposées
 *   1. SVG fond (avant _Image7)
 *   2. Photo utilisateur (positionnée aux coordonnées de _Image7)
 *   3. SVG texte/déco (après _Image7, fond transparent)
 *
 * Coordonnées _Image7 dans viewBox 1080×1080 :
 * transform="matrix(1.13071,0,0,0.88433,208.422268,14.088843)" x=42 y=29.42 w=666 h=849
 * left  = (1.13071*42 + 208.42) / 1080 ≈ 23.7%
 * top   = (0.88433*29.42 + 14.09) / 1080 ≈  3.7%
 * width = (666 * 1.13071)        / 1080 ≈ 69.7%
 * height= (849 * 0.88433)        / 1080 ≈ 69.5%
 */
export const BrunchPosterCustomizer: React.FC = () => {
  const [userPhoto, setUserPhoto] = useState<string | null>(null);
  const [isDownloading, setIsDownloading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const posterRef = useRef<HTMLDivElement>(null);

  const handleImageChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (userPhoto?.startsWith('blob:')) URL.revokeObjectURL(userPhoto);
    setUserPhoto(URL.createObjectURL(file));
  };

  const handleDownload = async () => {
    if (!posterRef.current) return;
    setIsDownloading(true);
    try {
      const dataUrl = await htmlToImage.toPng(posterRef.current, {
        quality: 1,
        pixelRatio: 2,
        backgroundColor: '#000',
      });
      const a = document.createElement('a');
      a.download = \`affiche-brunch-\${Date.now()}.png\`;
      a.href = dataUrl;
      a.click();
    } catch (err) {
      console.error('Erreur PNG:', err);
      alert("Erreur lors du téléchargement.");
    } finally {
      setIsDownloading(false);
    }
  };

  const svg1 = \`${esc(svg1)}\`;
  const svg2 = \`${esc(svg2)}\`;

  return (
    <div className="flex flex-col lg:flex-row min-h-screen bg-[#0f172a] text-white pt-20">

      {/* ===== COLONNE GAUCHE : CONTRÔLES ===== */}
      <div className="w-full lg:w-2/5 flex flex-col justify-center items-center p-8 lg:p-12 gap-8 order-2 lg:order-1">

        <div className="w-full max-w-sm">
          <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-green-400">
            Générateur d&apos;affiche
          </span>
          <h2 className="text-3xl font-black mt-2 leading-tight">
            Affichez votre<br/>présence
          </h2>
          <p className="text-slate-400 text-sm mt-3 leading-relaxed">
            Ajoutez votre photo et téléchargez votre affiche personnalisée pour le Brunch des Livrovores 2026.
          </p>
        </div>

        {/* Zone upload */}
        <div className="w-full max-w-sm">
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleImageChange}
            accept="image/*"
            className="hidden"
          />
          <button
            onClick={() => fileInputRef.current?.click()}
            className={\`relative w-full h-48 rounded-2xl border-2 border-dashed cursor-pointer flex flex-col items-center justify-center gap-3 transition-all duration-300 overflow-hidden
              \${userPhoto ? 'border-green-400 bg-green-400/10' : 'border-slate-600 hover:border-green-400/60 hover:bg-white/5'}\`}
          >
            {userPhoto ? (
              <>
                <img src={userPhoto} alt="Votre photo" className="absolute inset-0 w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                  <span className="text-white font-bold text-sm bg-black/50 px-4 py-2 rounded-full">
                    ✓ Changer la photo
                  </span>
                </div>
              </>
            ) : (
              <>
                <svg className="w-10 h-10 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <div className="text-center">
                  <p className="font-bold text-white text-sm">Cliquez pour ajouter votre photo</p>
                  <p className="text-slate-500 text-xs mt-1">JPG, PNG, WEBP</p>
                </div>
              </>
            )}
          </button>
        </div>

        {/* Bouton téléchargement */}
        <div className="w-full max-w-sm">
          <button
            onClick={handleDownload}
            disabled={isDownloading || !userPhoto}
            className="w-full py-4 bg-green-500 hover:bg-green-400 disabled:bg-slate-700 disabled:text-slate-500 disabled:cursor-not-allowed text-black font-black rounded-2xl transition-all shadow-lg shadow-green-500/20 flex items-center justify-center gap-3 active:scale-95 uppercase tracking-tight text-sm"
          >
            {isDownloading ? (
              <><div className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" />Génération...</>
            ) : (
              <><svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>Télécharger mon affiche</>
            )}
          </button>
          {!userPhoto && (
            <p className="text-xs text-center text-slate-600 mt-2">
              * Ajoutez votre photo pour activer le téléchargement
            </p>
          )}
        </div>

      </div>

      {/* ===== COLONNE DROITE : APERÇU AFFICHE ===== */}
      <div className="w-full lg:w-3/5 flex items-center justify-center p-6 lg:p-10 order-1 lg:order-2">
        <div className="w-full max-w-[500px]">
          {/*
            Conteneur 3 couches superposées :
            [1] SVG fond (arrière-plan vert, logo, date…)
            [2] Photo utilisateur (position exacte de _Image7)
            [3] SVG texte (J'Y SERAI, prix, etc. — transparent)
          */}
          <div
            ref={posterRef}
            className="relative w-full aspect-square rounded-2xl overflow-hidden shadow-[0_40px_80px_-12px_rgba(0,0,0,0.6)]"
          >
            {/* COUCHE 1 : SVG fond */}
            <div
              className="absolute inset-0 w-full h-full"
              dangerouslySetInnerHTML={{ __html: svg1 }}
            />

            {/* COUCHE 2 : Photo utilisateur à la position exacte de _Image7 */}
            {userPhoto && (
              <img
                src={userPhoto}
                alt="Votre photo sur l'affiche"
                style={{
                  position: 'absolute',
                  left: '23.7%',
                  top: '3.7%',
                  width: '69.7%',
                  height: '69.5%',
                  objectFit: 'cover',
                  objectPosition: 'center top',
                  zIndex: 1,
                }}
              />
            )}

            {/* COUCHE 3 : SVG texte/déco par-dessus la photo */}
            <div
              className="absolute inset-0 w-full h-full pointer-events-none"
              style={{ zIndex: 2 }}
              dangerouslySetInnerHTML={{ __html: svg2 }}
            />
          </div>

          <p className="text-center text-slate-600 text-[10px] mt-3 uppercase tracking-widest">
            {userPhoto ? "✓ Votre photo intégrée dans l'affiche" : "Aperçu — ajoutez votre photo"}
          </p>
        </div>
      </div>

    </div>
  );
};
`;

fs.writeFileSync(outputPath, componentCode);
console.log('Composant généré avec succès — architecture 3 couches.');
