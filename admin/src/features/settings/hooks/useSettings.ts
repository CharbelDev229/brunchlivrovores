import { useEffect, useState } from 'react';
import { adminService } from '@/services/admin.service';

export interface AdminSettings {
  app_name: string;
  event_title: string;
  contact_email: string;
  contact_phone: string;
  maintenance_mode: boolean;
  kkiapay_public_key: string;
  kkiapay_private_key: string;
  kkiapay_secret_key: string;
  kkiapay_is_sandbox: boolean;
}

const DEFAULT_SETTINGS: AdminSettings = {
  app_name: '',
  event_title: '',
  contact_email: '',
  contact_phone: '',
  maintenance_mode: false,
  kkiapay_public_key: '',
  kkiapay_private_key: '',
  kkiapay_secret_key: '',
  kkiapay_is_sandbox: true,
};

export function useSettings() {
  const [settings, setSettings]           = useState<AdminSettings>(DEFAULT_SETTINGS);
  const [loading, setLoading]             = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);
  const [success, setSuccess]             = useState<string | null>(null);
  const [error, setError]                 = useState<string | null>(null);

  useEffect(() => {
    const fetch = async () => {
      try {
        const data = await adminService.getSettings();
        if (data) {
          setSettings({
            app_name:            data.app_name            || '',
            event_title:         data.event_title         || '',
            contact_email:       data.contact_email       || '',
            contact_phone:       data.contact_phone       || '',
            maintenance_mode:    data.maintenance_mode    || false,
            kkiapay_public_key:  data.kkiapay_public_key  || '',
            kkiapay_private_key: data.kkiapay_private_key || '',
            kkiapay_secret_key:  data.kkiapay_secret_key  || '',
            kkiapay_is_sandbox:  data.kkiapay_is_sandbox  ?? true,
          });
        }
      } catch (err: unknown) {
        setError('Erreur lors du chargement des paramètres');
      } finally {
        setInitialLoading(false);
      }
    };
    fetch();
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      await adminService.updateSettings(settings);
      setSuccess('Paramètres enregistrés avec succès !');
      setTimeout(() => setSuccess(null), 3000);
    } catch (err: unknown) {
      setError((err as { message?: string }).message ?? "Erreur lors de l'enregistrement");
    } finally {
      setLoading(false);
    }
  };

  return {
    settings,
    setSettings,
    loading,
    initialLoading,
    success,
    error,
    handleSave,
  };
}
