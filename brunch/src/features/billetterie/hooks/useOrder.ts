import { useState } from 'react';
import { toPng } from 'html-to-image';
import toast from 'react-hot-toast';
import { ticketService } from '@/services/ticket.service';

export function useOrder() {
  const [isOrdered, setIsOrdered] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [ticketId, setTicketId] = useState("");

  const handleOrder = async (
    data: any,
    selectedId: string,
    quantity: number
  ) => {
    if (!data.lastName || !data.email) {
      toast.error("Veuillez remplir vos informations");
      return;
    }

    setIsLoading(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));

      const response = await ticketService.createOrder({
        ...data,
        ticketTypeId: selectedId,
        quantity,
        transactionId: "SIMULATED_" + Date.now(),
      });
      
      setTicketId((response as any).orderId || "");
      setIsOrdered(true);
      toast.success("Ticket généré avec succès !");
    } catch (error) {
      console.error("Erreur lors de la réservation", error);
      toast.error("Une erreur est survenue lors de la réservation.");
    } finally {
      setIsLoading(false);
    }
  };

  const downloadTicket = async (ticketRef: React.MutableRefObject<HTMLDivElement | null>) => {
    if (ticketRef.current === null) return;
    const loadToast = toast.loading("Préparation de votre ticket...");
    try {
      const dataUrl = await toPng(ticketRef.current, {
        cacheBust: true,
        backgroundColor: "#f9f7f4",
        pixelRatio: 2,
      });
      const link = document.createElement("a");
      link.download = `ticket-brunch.png`;
      link.href = dataUrl;
      link.click();
      toast.success("Téléchargement lancé !", { id: loadToast });
    } catch (err) {
      console.error("Erreur lors du téléchargement du ticket", err);
      toast.error("Erreur de génération", { id: loadToast });
    }
  };

  return {
    isOrdered,
    isLoading,
    ticketId,
    handleOrder,
    downloadTicket,
  };
}
