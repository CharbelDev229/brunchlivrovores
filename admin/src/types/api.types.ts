export interface ApiResponse<T> {
  data: T;
  message: string;
  success: boolean;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export interface ApiError {
  message: string;
  statusCode: number;
  errors?: Record<string, string[]>;
}

// ── Review ────────────────────────────────────────────────────────────────────

export interface Review {
  id: string;
  /** Some DB schemas store the name in 'name' rather than 'author' */
  author?: string | null;
  name?: string | null;
  rating?: number | null;   // 1-5
  content?: string | null;
  is_approved?: boolean | null;
  created_at: string;
}

// ── Contact ───────────────────────────────────────────────────────────────────

export type ContactStatus = 'unread' | 'read' | 'resolved';

export interface Contact {
  id: string;
  name: string;
  email: string;
  phone?: string | null;
  message: string;
  status: ContactStatus;
  created_at: string;
}
