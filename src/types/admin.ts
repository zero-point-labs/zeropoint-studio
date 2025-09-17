export interface Lead {
  id: number;
  name: string;
  email: string;
  phone: string;
  source: string;
  status: 'New' | 'Contacted' | 'Qualified' | 'Proposal' | 'Won' | 'Lost';
  createdAt: string;
  notes?: string;
}

export interface Client {
  id: number;
  name: string;
  contact: string;
  email: string;
  phone: string;
  industry: string;
  status: 'Active' | 'Inactive';
  projects: number;
  revenue: string;
  createdAt?: string;
  notes?: string;
}

export interface Project {
  id: number;
  clientId: number;
  title: string;
  status: 'Discovery' | 'In Progress' | 'Review' | 'Live' | 'Completed';
  repoUrl?: string;
  createdAt: string;
  completedAt?: string;
  description?: string;
}

export interface Task {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  clientId: number;
  clientName: string;
  projectId: number;
  projectTitle: string;
  priority: 'low' | 'medium' | 'high';
  dueDate?: Date;
  reminderDate?: Date;
  createdAt: Date;
  completedAt?: Date;
  attachments?: string[];
}

export interface DashboardStats {
  totalLeads: number;
  activeClients: number;
  totalRevenue: string;
  conversionRate: string;
}

export type LeadStatus = Lead['status'];
export type ClientStatus = Client['status'];
export type ProjectStatus = Project['status'];
