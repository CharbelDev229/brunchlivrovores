'use client';

import { useState, useEffect } from 'react';
import { contentService } from '@/services/content.service';

export default function useSiteContent() {
  const [content, setContent] = useState<any>(null);
  const [settings, setSettings] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    async function load() {
      try {
        const [c, s] = await Promise.all([
          contentService.getAllSiteContent(),
          contentService.getSettings()
        ]);
        if (isMounted) {
          setContent(c);
          setSettings(s);
        }
      } catch (err) {
        console.error("Failed to load site content", err);
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }
    load();
    return () => { isMounted = false; };
  }, []);

  return { content, settings, loading };
}
