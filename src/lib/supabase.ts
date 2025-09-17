import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Database Types
export interface Lead {
  id: string
  name: string
  email: string
  phone?: string
  company?: string
  title?: string
  
  // Lead categorization
  source_type: 'ai_bot' | 'website' | 'social' | 'custom' | 'cold_outreach'
  form_type?: string
  source_details?: any
  
  // Lead qualification
  status: 'new' | 'contacted' | 'qualified' | 'proposal' | 'won' | 'lost' | 'nurturing'
  priority: 'low' | 'medium' | 'high' | 'urgent'
  lead_score?: number
  
  // Business context
  industry?: string
  company_size?: string
  estimated_value?: number
  budget_range?: string
  timeline?: string
  
  // Tracking
  assigned_to?: string
  created_at: string
  updated_at: string
  last_contact_at?: string
  
  // Additional data
  notes?: string
  tags?: string[]
  custom_fields?: any
}

export interface LeadActivity {
  id: string
  lead_id: string
  
  activity_type: 'email' | 'call' | 'meeting' | 'note' | 'status_change' | 'follow_up'
  title: string
  description?: string
  
  // Activity metadata
  metadata?: any
  
  // Scheduling (for follow-ups)
  scheduled_at?: string
  completed_at?: string
  is_completed: boolean
  
  // Tracking
  created_by?: string
  created_at: string
  updated_at: string
}

export interface AiBotConversation {
  id: string
  lead_id: string
  
  conversation_summary?: string
  detected_intent?: string[]
  pain_points?: string[]
  ai_lead_score?: number
  
  // Raw conversation data
  conversation_data?: any
  
  created_at: string
}

export interface WebsiteSubmission {
  id: string
  lead_id: string
  
  form_page_source?: string
  services_interested?: string[]
  current_website_url?: string
  project_timeline?: string
  how_heard_about_us?: string
  inquiry_message?: string
  
  // Form metadata
  ip_address?: string
  user_agent?: string
  referrer?: string
  
  created_at: string
}

export interface SocialLead {
  id: string
  lead_id: string
  
  platform: 'linkedin' | 'facebook' | 'instagram' | 'twitter'
  engagement_type?: string
  social_profile_url?: string
  post_or_ad_id?: string
  campaign_name?: string
  audience_segment?: string
  social_following_size?: string
  
  created_at: string
}

// Helper functions for database operations
export class LeadsService {
  // Get all leads with filtering and pagination
  static async getLeads(filters?: {
    status?: string
    source_type?: string
    priority?: string
    search?: string
    limit?: number
    offset?: number
  }) {
    let query = supabase
      .from('leads')
      .select('*')
      .order('created_at', { ascending: false })

    if (filters?.status && filters.status !== 'all') {
      query = query.eq('status', filters.status)
    }

    if (filters?.source_type && filters.source_type !== 'all') {
      query = query.eq('source_type', filters.source_type)
    }

    if (filters?.priority && filters.priority !== 'all') {
      query = query.eq('priority', filters.priority)
    }

    if (filters?.search) {
      query = query.or(`name.ilike.%${filters.search}%,email.ilike.%${filters.search}%,company.ilike.%${filters.search}%`)
    }

    if (filters?.limit) {
      query = query.limit(filters.limit)
    }

    if (filters?.offset) {
      query = query.range(filters.offset, filters.offset + (filters.limit || 10) - 1)
    }

    const { data, error } = await query

    if (error) throw error
    return data as Lead[]
  }

  // Get single lead with activities
  static async getLead(id: string) {
    const { data: lead, error: leadError } = await supabase
      .from('leads')
      .select('*')
      .eq('id', id)
      .single()

    if (leadError) throw leadError

    const { data: activities, error: activitiesError } = await supabase
      .from('lead_activities')
      .select('*')
      .eq('lead_id', id)
      .order('created_at', { ascending: false })

    if (activitiesError) throw activitiesError

    return {
      lead: lead as Lead,
      activities: activities as LeadActivity[]
    }
  }

  // Create new lead
  static async createLead(leadData: Omit<Lead, 'id' | 'created_at' | 'updated_at'>) {
    const { data, error } = await supabase
      .from('leads')
      .insert([{
        ...leadData,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      }])
      .select()
      .single()

    if (error) throw error
    return data as Lead
  }

  // Update lead
  static async updateLead(id: string, updates: Partial<Lead>) {
    const { data, error } = await supabase
      .from('leads')
      .update({
        ...updates,
        updated_at: new Date().toISOString()
      })
      .eq('id', id)
      .select()
      .single()

    if (error) throw error
    return data as Lead
  }

  // Delete lead
  static async deleteLead(id: string) {
    const { error } = await supabase
      .from('leads')
      .delete()
      .eq('id', id)

    if (error) throw error
  }

  // Add activity to lead
  static async addActivity(activityData: Omit<LeadActivity, 'id' | 'created_at' | 'updated_at'>) {
    const { data, error } = await supabase
      .from('lead_activities')
      .insert([{
        ...activityData,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      }])
      .select()
      .single()

    if (error) throw error
    return data as LeadActivity
  }

  // Get lead statistics
  static async getLeadStats() {
    const { data: allLeads, error } = await supabase
      .from('leads')
      .select('status, source_type, estimated_value')

    if (error) throw error

    const stats = {
      total: allLeads.length,
      byStatus: {} as Record<string, number>,
      bySource: {} as Record<string, number>,
      totalValue: 0,
      conversionRate: 0
    }

    allLeads.forEach(lead => {
      // Count by status
      stats.byStatus[lead.status] = (stats.byStatus[lead.status] || 0) + 1
      
      // Count by source
      stats.bySource[lead.source_type] = (stats.bySource[lead.source_type] || 0) + 1
      
      // Sum estimated value
      if (lead.estimated_value) {
        stats.totalValue += lead.estimated_value
      }
    })

    // Calculate conversion rate
    const wonLeads = stats.byStatus.won || 0
    stats.conversionRate = stats.total > 0 ? (wonLeads / stats.total) * 100 : 0

    return stats
  }
}

// Helper functions for AI Bot conversations
export class AiBotService {
  static async createConversation(conversationData: Omit<AiBotConversation, 'id' | 'created_at'>) {
    const { data, error } = await supabase
      .from('ai_bot_conversations')
      .insert([{
        ...conversationData,
        created_at: new Date().toISOString()
      }])
      .select()
      .single()

    if (error) throw error
    return data as AiBotConversation
  }

  static async getConversation(leadId: string) {
    const { data, error } = await supabase
      .from('ai_bot_conversations')
      .select('*')
      .eq('lead_id', leadId)
      .single()

    if (error) throw error
    return data as AiBotConversation
  }
}

// Helper functions for Website submissions
export class WebsiteService {
  static async createSubmission(submissionData: Omit<WebsiteSubmission, 'id' | 'created_at'>) {
    const { data, error } = await supabase
      .from('website_submissions')
      .insert([{
        ...submissionData,
        created_at: new Date().toISOString()
      }])
      .select()
      .single()

    if (error) throw error
    return data as WebsiteSubmission
  }

  static async getSubmission(leadId: string) {
    const { data, error } = await supabase
      .from('website_submissions')
      .select('*')
      .eq('lead_id', leadId)
      .single()

    if (error) throw error
    return data as WebsiteSubmission
  }
}

// Helper functions for Social leads
export class SocialService {
  static async createSocialLead(socialData: Omit<SocialLead, 'id' | 'created_at'>) {
    const { data, error } = await supabase
      .from('social_leads')
      .insert([{
        ...socialData,
        created_at: new Date().toISOString()
      }])
      .select()
      .single()

    if (error) throw error
    return data as SocialLead
  }

  static async getSocialLead(leadId: string) {
    const { data, error } = await supabase
      .from('social_leads')
      .select('*')
      .eq('lead_id', leadId)
      .single()

    if (error) throw error
    return data as SocialLead
  }
}
