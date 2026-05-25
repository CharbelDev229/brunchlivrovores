// types/billetterie.ts
export type TicketTheme = 'green' | 'gold' | 'bordeaux';

export interface TicketType {
  id: string;
  name: string;
  price: number;
  description: string | null;
  theme: TicketTheme | null;
  max_qty: number;
  sold_qty: number;
  available_qty: number;
  is_sold_out: boolean;
  is_active: boolean;
}
