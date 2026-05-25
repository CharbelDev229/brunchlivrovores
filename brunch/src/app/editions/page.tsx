import { Metadata } from 'next';
import EditionsPage from '@/pages/EditionsPage';

export const metadata: Metadata = {
  title: 'Éditions Passées - Brunch des Livrovores',
  description: 'Découvrez les éditions précédentes du Brunch des Livrovores. Retrouvez en images les moments forts, les rencontres littéraires et l\'ambiance unique de nos précédents événements.',
};

export default function Page() {
  return <EditionsPage />;
}
