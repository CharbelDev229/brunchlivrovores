import { useEffect, useState } from 'react';
import { useAppDispatch, useAppSelector } from '@/hooks/useRedux';
import { selectTicketCatalog, selectCatalogIsStale, setTicketTypes } from '@/redux/slices/ticketCatalogSlice';
import { ticketService } from '@/services/ticket.service';

export function useTicketCatalog() {
  const dispatch = useAppDispatch();
  const catalog = useAppSelector(selectTicketCatalog);
  const isStale = useAppSelector(selectCatalogIsStale);
  const [loading, setLoading] = useState(isStale);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (isStale) {
      setLoading(true);
      ticketService.getTicketTypes()
        .then((data) => {
          dispatch(setTicketTypes(data.filter((t) => t.is_active)));
          setLoading(false);
        })
        .catch((err) => {
          setError(err.message || 'Erreur lors du chargement des tickets');
          setLoading(false);
        });
    } else {
      setLoading(false);
    }
  }, [isStale, dispatch]);

  return { catalog, loading, error };
}
