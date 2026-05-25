"use client";

import React, { useState, useRef } from "react";
import { Toaster } from "react-hot-toast";

// Feature Imports
import { partnerPacks } from "../features/partenaires/data/packs";
import { usePartnerForm } from "../features/partenaires/hooks/usePartnerForm";
import { PageHeader } from "../features/partenaires/components/PageHeader";
import { PackList } from "../features/partenaires/components/PackList";
import { PartnerForm } from "../features/partenaires/components/PartnerForm";

export default function PartenairesPage() {
  // Shared UI State
  const [activePack, setActivePack] = useState<number | null>(null);
  const formRef = useRef<HTMLDivElement>(null);

  // Business Logic Hook
  const partnerForm = usePartnerForm(formRef);

  return (
    <div className="min-h-screen bg-white pt-40 pb-24 font-sans antialiased">
      <Toaster position="top-center" />
      
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        {/* 1. Header Section */}
        <PageHeader />

        {/* 2. Interactive Pack List */}
        <PackList 
          packs={partnerPacks} 
          activePack={activePack} 
          setActivePack={setActivePack} 
          onSelect={partnerForm.handlePackSelection} 
        />

        {/* 3. Conversion Form Section */}
        <div ref={formRef} className="mt-32 max-w-5xl mx-auto animate-in fade-in slide-in-from-bottom-8 duration-700">
          <PartnerForm 
            form={partnerForm} 
            onSubmit={partnerForm.onSubmit} 
            isSubmitting={partnerForm.isSubmitting} 
            packs={partnerPacks} 
          />
        </div>
      </div>
    </div>
  );
}
