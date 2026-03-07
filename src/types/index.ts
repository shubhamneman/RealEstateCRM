export interface Client {
  id: number;
  name: string;
  email: string | null;
  mobile_number: string;
  dial_code: string;
}

export interface Project {
  id: number;
  name: string;
  builder: string;
}

export interface Agent {
  id: number;
  name: string;
  email: string;
}

export interface Lead {
  id: number;
  status: 'new' | 'contacted' | 'qualified' | 'meeting_scheduled' | 'meeting_done' | 'hot' | 'booking_done';
  sub_status: string;
  source: 'google' | 'facebook' | 'instagram' | 'referral' | 'direct';
  created_at: string;
  updated_at: string;
  client: Client;
  project: Project;
  agent: Agent;
  comments: string | null;
}

export interface LeadFilters {
  status?: string;
  search?: string;
  page?: number;
  per_page?: number;
  sort_by?: 'created_at' | 'client_name';
  sort_order?: 'asc' | 'desc';
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    current_page: number;
    total_pages: number;
    total_count: number;
    next_page: number | null;
    prev_page: number | null;
  };
}

export interface CreateLeadPayload {
  client_name: string;
  mobile_number: string;
  dial_code: string;
  email?: string;
  project_id: number;
  source: string;
  assignee_email: string;
}

export interface StatusOption {
  value: string;
  label: string;
}
