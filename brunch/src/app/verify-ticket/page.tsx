import { Suspense } from 'react';
import VerifyTicketPage from "@/pages/VerifyTicketPage";

export default function Page() {
  return (
    <Suspense fallback={<div>Chargement...</div>}>
      <VerifyTicketPage />
    </Suspense>
  );
}
