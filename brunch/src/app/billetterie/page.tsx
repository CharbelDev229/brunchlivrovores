import { Suspense } from 'react';
import BilletteriePage from "@/pages/BilletteriePage";

export default function Page() {
  return (
    <Suspense fallback={<div>Chargement...</div>}>
      <BilletteriePage />
    </Suspense>
  );
}
