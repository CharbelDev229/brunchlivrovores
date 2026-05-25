'use client';

import React, { useState, useRef, ChangeEvent, useCallback } from 'react';
import * as htmlToImage from 'html-to-image';
import Cropper from 'react-easy-crop';

// ─── Helpers ────────────────────────────────────────────────────────────────

const readFileAsDataUrl = (file: File): Promise<string> =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = () => reject(new Error('Impossible de lire le fichier'));
    reader.readAsDataURL(file);
  });

/**
 * Génère l'image recadrée sous forme de Base64 en utilisant un Canvas HTML
 */
const getCroppedImg = (imageSrc: string, pixelCrop: { x: number; y: number; width: number; height: number }): Promise<string> => {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.src = imageSrc;
    image.crossOrigin = 'anonymous';
    image.onload = () => {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      if (!ctx) return reject(new Error('Context 2D introuvable'));

      // Rendu propre adapté au ratio du cadre photo
      canvas.width = 753;
      canvas.height = 751;

      ctx.drawImage(
        image,
        pixelCrop.x,
        pixelCrop.y,
        pixelCrop.width,
        pixelCrop.height,
        0,
        0,
        canvas.width,
        canvas.height
      );

      resolve(canvas.toDataURL('image/jpeg', 0.95));
    };
    image.onerror = (error) => reject(error);
  });
};

// ─── Composant principal ─────────────────────────────────────────────────────

export const BrunchPosterCustomizer: React.FC = () => {
  const [imageSrc, setImageSrc] = useState<string | null>(null); // Image brute originale
  const [userPhoto, setUserPhoto] = useState<string | null>(null); // Image finale coupée
  const [isDownloading, setIsDownloading] = useState(false);
  
  // États pour le Cropper
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState<any>(null);
  const [isCropping, setIsCropping] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const posterRef = useRef<HTMLDivElement>(null);

  const handleImageChange = useCallback(async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const dataUrl = await readFileAsDataUrl(file);
      setImageSrc(dataUrl); // On stocke la photo originale
      setIsCropping(true);  // On ouvre le mode édition/recadrage
      setUserPhoto(null);
    } catch (err) {
      console.error(err);
    }
  }, []);

  const onCropComplete = useCallback((croppedArea: any, croppedAreaPixels: any) => {
    setCroppedAreaPixels(croppedAreaPixels);
  }, []);

  const saveCroppedImage = async () => {
    if (!imageSrc || !croppedAreaPixels) return;
    try {
      const croppedResult = await getCroppedImg(imageSrc, croppedAreaPixels);
      setUserPhoto(croppedResult); // On injecte le résultat recadré dans l'affiche
      setIsCropping(false);        // On ferme le mode édition
    } catch (e) {
      console.error(e);
    }
  };

  const handleDownload = async () => {
    if (!posterRef.current) return;
    try {
      setIsDownloading(true);
      const dataUrl = await htmlToImage.toPng(posterRef.current, {
        quality: 1,
        pixelRatio: 2, // Pour garder une super qualité PNG
        backgroundColor: '#FFFFFF',
      });
      const link = document.createElement('a');
      link.download = `affiche-brunch-${Date.now()}.png`;
      link.href = dataUrl;
      link.click();
    } catch (err) {
      console.error(err);
      alert("Erreur lors de la création de l'affiche.");
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <div className="flex flex-col lg:flex-row min-h-screen bg-green text-white font-sans pt-24">
      
      {/* ====== COLONNE GAUCHE : CONTRÔLES ====== */}
      <div className="w-full lg:w-2/5 flex flex-col justify-center items-center p-8 lg:p-12 gap-8">
        <div className="w-full max-w-sm text-center lg:text-left">
                  <h2 className="text-[14px] font-bold tracking-[0.2em] text-[#9a9a9a] uppercase mb-4 font-['Montserrat']">
          J'y serai
        </h2>
          <h1 className="text-[44px] md:text-[50px] md:items-start font-bold leading-[1.05] text-[#1a1a1a] font-['Petrov_Sans'] uppercase tracking-tight">
            Créez votre affiche perso
          </h1>
          <p className="text-slate-400 text-sm mt-3">
            Ajoutez votre photo sur l&apos;affiche officielle du Brunch des Livrovores 2026.
          </p>
        </div>

        {/* Zone d'upload / Contrôles */}
        <div className="w-full max-w-sm">
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleImageChange}
            accept="image/*"
            className="hidden"
          />
          
          {isCropping ? (
            <div className="w-full bg-black/20 border border-green-500/30 rounded-2xl p-6 text-center shadow-lg">
              <p className="font-bold text-white mb-2">Ajustez votre photo</p>
              <p className="text-slate-400 text-xs mb-6">Utilisez l'aperçu de l'affiche à droite pour glisser et zoomer votre photo afin qu'elle s'intègre parfaitement.</p>
              <button
                type="button"
                onClick={saveCroppedImage}
                className="w-full py-3 bg-green-500 text-black font-black rounded-xl hover:bg-green-400 transition-all shadow-md uppercase tracking-wider text-sm"
              >
                Valider le cadrage
              </button>
            </div>
          ) : (
            <label
              onClick={() => fileInputRef.current?.click()}
              className={`relative w-full aspect-[2/1] max-h-40 rounded-2xl border-2 border-dashed cursor-pointer flex flex-col items-center justify-center gap-3 transition-all duration-300
                ${userPhoto ? 'border-green-400 bg-green-400/10' : 'border-slate-600 hover:border-green-400/50 hover:bg-white/5'}`}
            >
              <svg className="w-10 h-10 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <div className="text-center">
                <p className="font-bold text-white text-sm">{userPhoto ? 'Changer la photo' : 'Cliquez pour ajouter une photo'}</p>
                <p className="text-slate-500 text-xs mt-1">JPG, PNG, WEBP</p>
              </div>
            </label>
          )}
        </div>

        {/* Bouton de téléchargement */}
        <div className="w-full max-w-sm">
          <button
            onClick={handleDownload}
            disabled={isDownloading || !userPhoto || isCropping}
            className="w-full py-4 bg-green-500 hover:bg-green-400 disabled:bg-slate-700 disabled:text-slate-500 disabled:cursor-not-allowed text-black font-black rounded-2xl text-sm uppercase tracking-tight"
          >
            {isDownloading ? 'Génération...' : 'Télécharger mon affiche'}
          </button>
        </div>
      </div>

      {/* ====== COLONNE DROITE : L'ASTUCE DES CALQUES CSS ====== */}
      <div className="w-full lg:w-3/5 flex items-center justify-center p-6 lg:p-12 bg-white">
        <div className="w-full max-w-[520px]">
          
          {/* Le conteneur magique que html-to-image va transformer en photo finale */}
          <div
            ref={posterRef}
            className="relative w-full aspect-[1/1] bg-white overflow-hidden shadow-2xl"
          >
            
            {/* CALQUE 1 (En-dessous) : La photo de l'utilisateur (ou le Cropper) */}
            {(imageSrc || userPhoto) && (
              <div
                className="absolute"
                style={{
                  left: '23.69556%',  // Pourcentages exacts calculés d'après la viewBox SVG
                  top: '3.71352%',
                  width: '69.72685%',
                  height: '69.51852%',
                  zIndex: 1,      // Derrière l'affiche PNG
                }}
              >
                {isCropping && imageSrc ? (
                  <Cropper
                    image={imageSrc}
                    crop={crop}
                    zoom={zoom}
                    aspect={753.05 / 750.8}
                    onCropChange={setCrop}
                    onCropComplete={onCropComplete}
                    onZoomChange={setZoom}
                    showGrid={false} // Optionnel : cache la grille pour un rendu plus pur
                    restrictPosition={false} // Permet de déplacer l'image "n'importe comment" librement
                    style={{ containerStyle: { width: '100%', height: '100%' } }}
                  />
                ) : (
                  userPhoto && <img src={userPhoto} alt="Photo recadrée" className="w-full h-full object-cover" />
                )}
              </div>
            )}

            {/* CALQUE 2 (Au-dessus) : Le modèle PNG transparent de ton affiche */}
            <img
              src="/assets/affiche-premier-plan.png"
              alt="Modèle Affiche"
              className="absolute top-0 left-0 w-full h-full object-contain"
              style={{ zIndex: 2, pointerEvents: 'none' }} // Repasse obligatoirement par-dessus la photo !
            />

            {/* Message d'attente si pas de photo */}
            {!imageSrc && !userPhoto && (
              <div className="absolute inset-0 bg-black/5 backdrop-blur-[2px] flex items-center justify-center text-black font-bold z-30">
                <span className="bg-white px-4 py-2 rounded-xl shadow">Ajoutez votre photo pour prévisualiser</span>
              </div>
            )}

          </div>

        </div>
      </div>

    </div>
  );
};