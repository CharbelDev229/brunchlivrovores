import { useEffect, useState } from 'react';
import { adminService } from '@/services/admin.service';

export function useSiteContent() {
  const [siteContents, setSiteContents]     = useState<Record<string, any>>({});
  const [loading, setLoading]               = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);
  const [success, setSuccess]               = useState<string | null>(null);
  const [error, setError]                   = useState<string | null>(null);

  useEffect(() => {
    const fetch = async () => {
      try {
        const data = await adminService.getAllSiteContent();
        const contentMap = (data as { key: string; content: any }[]).reduce<Record<string, any>>(
          (acc, item) => {
            acc[item.key] = item.content;
            return acc;
          },
          {},
        );
        setSiteContents(contentMap);
      } catch (err: unknown) {
        setError('Erreur lors du chargement des contenus');
      } finally {
        setInitialLoading(false);
      }
    };
    fetch();
  }, []);

  const handleSave = async (key: string) => {
    setLoading(true);
    setError(null);
    try {
      await adminService.updateSiteContent(key, siteContents[key]);
      setSuccess('Section mise à jour !');
      setTimeout(() => setSuccess(null), 3000);
    } catch (err: unknown) {
      setError((err as { message?: string }).message ?? "Erreur lors de l'enregistrement");
    } finally {
      setLoading(false);
    }
  };

  return {
    siteContents,
    setSiteContents,
    loading,
    initialLoading,
    success,
    error,
    handleSave,
  };
}
