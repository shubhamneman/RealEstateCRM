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
