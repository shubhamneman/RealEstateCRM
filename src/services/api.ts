import mockData from '../../mock/data.json';
import { Lead, LeadFilters, PaginatedResponse, CreateLeadPayload, Project, Agent, StatusOption } from '../types';

const MOCK_OTP = '1234';
const MOCK_TOKEN = 'mock_auth_token_12345';

class MockApiService {
  private leads: Lead[] = mockData.leads as Lead[];

  async login(email: string, otp: string): Promise<{ token: string }> {
    await this.delay(800);
    if (otp === MOCK_OTP) {
      return { token: MOCK_TOKEN };
    }
    throw new Error('Invalid OTP');
  }

  async getLeads(filters: LeadFilters = {}): Promise<PaginatedResponse<Lead>> {
    await this.delay(500);
    
    let filteredLeads = [...this.leads];

    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      filteredLeads = filteredLeads.filter(lead =>
        lead.client.name.toLowerCase().includes(searchLower) ||
        lead.client.mobile_number.includes(searchLower)
      );
    }

    if (filters.status) {
      filteredLeads = filteredLeads.filter(lead => lead.status === filters.status);
    }

    if (filters.sort_by === 'created_at') {
      filteredLeads.sort((a, b) => {
        const dateA = new Date(a.created_at).getTime();
        const dateB = new Date(b.created_at).getTime();
        return filters.sort_order === 'asc' ? dateA - dateB : dateB - dateA;
      });
    }

    const page = filters.page || 1;
    const perPage = filters.per_page || 20;
    const startIndex = (page - 1) * perPage;
    const endIndex = startIndex + perPage;
    const paginatedData = filteredLeads.slice(startIndex, endIndex);
    const totalPages = Math.ceil(filteredLeads.length / perPage);

    return {
      data: paginatedData,
      pagination: {
        current_page: page,
        total_pages: totalPages,
        total_count: filteredLeads.length,
        next_page: page < totalPages ? page + 1 : null,
        prev_page: page > 1 ? page - 1 : null,
      },
    };
  }

  async getLeadById(id: number): Promise<Lead> {
    await this.delay(300);
    const lead = this.leads.find(l => l.id === id);
    if (!lead) throw new Error('Lead not found');
    return lead;
  }

  async updateLeadStatus(id: number, status: Lead['status']): Promise<Lead> {
    await this.delay(500);
    const leadIndex = this.leads.findIndex(l => l.id === id);
    if (leadIndex === -1) throw new Error('Lead not found');
    
    this.leads[leadIndex] = {
      ...this.leads[leadIndex],
      status,
      updated_at: new Date().toISOString(),
    };
    return this.leads[leadIndex];
  }

  async addLeadComment(id: number, comment: string): Promise<Lead> {
    await this.delay(400);
    const leadIndex = this.leads.findIndex(l => l.id === id);
    if (leadIndex === -1) throw new Error('Lead not found');
    
    this.leads[leadIndex] = {
      ...this.leads[leadIndex],
      comments: comment,
      updated_at: new Date().toISOString(),
    };
    return this.leads[leadIndex];
  }

  async createLead(payload: CreateLeadPayload): Promise<Lead> {
    await this.delay(600);
    
    const project = mockData.projects.find(p => p.id === payload.project_id);
    const agent = mockData.agents.find(a => a.email === payload.assignee_email);
    
    if (!project || !agent) throw new Error('Invalid project or agent');

    const newLead: Lead = {
      id: this.leads.length + 1,
      status: 'new',
      sub_status: 'new',
      source: payload.source as Lead['source'],
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      client: {
        id: this.leads.length + 1,
        name: payload.client_name,
        email: payload.email || null,
        mobile_number: payload.mobile_number,
        dial_code: payload.dial_code,
      },
      project,
      agent,
      comments: null,
    };

    this.leads.unshift(newLead);
    return newLead;
  }

  getProjects(): Project[] {
    return mockData.projects;
  }

  getAgents(): Agent[] {
    return mockData.agents;
  }

  getSources(): string[] {
    return mockData.sources;
  }

  getStatuses(): StatusOption[] {
    return mockData.statuses;
  }

  private delay(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
}

export default new MockApiService();
