/**
 * Common TypeScript types for the Disbursement System
 */

// API Response types
export interface ApiResponse<T> {
  data: T;
  message?: string;
  success: boolean;
}

export interface ApiError {
  detail: string;
  status_code: number;
}

// Health check types
export interface HealthStatus {
  status: 'healthy' | 'unhealthy';
  service: string;
  timestamp: string;
}

export interface ReadinessStatus {
  status: 'ready' | 'not_ready';
  checks: {
    database: 'connected' | 'disconnected';
    redis: 'connected' | 'disconnected';
  };
}

// User types (for future implementation)
export interface User {
  id: number;
  email: string;
  full_name: string;
  role: UserRole;
  is_active: boolean;
  created_at: string;
}

export type UserRole = 'requester' | 'manager' | 'finance' | 'admin';

// Request types (for future implementation)
export interface DisbursementRequest {
  id: number;
  title: string;
  note?: string;
  requester_id: number;
  requester?: User;
  status: RequestStatus;
  currency: string;
  total: number;
  threshold_at_submission?: number;
  current_approver_id?: number;
  current_approver?: User;
  reject_reason?: string;
  cancel_reason?: string;
  created_at: string;
  submitted_at?: string;
  decided_at?: string;
  paid_at?: string;
  line_items: LineItem[];
}

export type RequestStatus =
  | 'draft'
  | 'pending_manager'
  | 'pending_finance'
  | 'approved'
  | 'paid'
  | 'rejected'
  | 'cancelled';

export interface LineItem {
  id: number;
  request_id: number;
  position: number;
  description: string;
  quantity: number;
  unit_price: number;
  category: Category;
  line_total: number;
}

export type Category = 'travel' | 'equipment' | 'entertainment' | 'misc';

// Pagination types
export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  page_size: number;
  total_pages: number;
}

// Form types
export interface LoginCredentials {
  email: string;
  password: string;
}

export interface CreateRequestPayload {
  title: string;
  note?: string;
  line_items: CreateLineItemPayload[];
}

export interface CreateLineItemPayload {
  description: string;
  quantity: number;
  unit_price: number;
  category: Category;
}
