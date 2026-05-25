import { useDispatch, useSelector } from 'react-redux';
import type { AppDispatch, RootState } from '../redux/store';

/**
 * useAppDispatch — version typée de useDispatch.
 * Utiliser TOUJOURS ce hook à la place de useDispatch() brut
 * pour bénéficier de l'auto-completion sur les thunks.
 */
export const useAppDispatch = () => useDispatch<AppDispatch>();

/**
 * useAppSelector — version typée de useSelector.
 * Utiliser TOUJOURS ce hook à la place de useSelector() brut
 * pour que TypeScript infère RootState automatiquement.
 */
export const useAppSelector = <T>(selector: (state: RootState) => T): T =>
  useSelector<RootState, T>(selector);
