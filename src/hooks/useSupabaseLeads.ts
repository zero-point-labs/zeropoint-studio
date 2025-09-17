import { useState, useEffect, useMemo } from 'react'
import { supabase, Lead } from '@/lib/supabase'

// Extended interface that matches the JSON lead structure for compatibility
export interface SupabaseLead extends Lead {
  // Additional fields that might come from JSON structure
  filename?: string
  file_created?: string
  file_modified?: string
  source_details: {
    projectType?: string
    projectDetails?: string
    userAgent?: string
    timestamp?: string
    [key: string]: any
  }
}

interface UseSupabaseLeadsOptions {
  filter?: {
    source_type?: string
    status?: string
    priority?: string
  }
  limit?: number
  realTimeUpdates?: boolean
}

interface UseSupabaseLeadsResult {
  leads: SupabaseLead[]
  loading: boolean
  error: string | null
  refresh: () => void
  stats: {
    total: number
    today: number
    new: number
    contacted: number
  }
}

export function useSupabaseLeads(options?: UseSupabaseLeadsOptions): UseSupabaseLeadsResult {
  const [leads, setLeads] = useState<SupabaseLead[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchLeads = async () => {
    try {
      setLoading(true)
      setError(null)

      let query = supabase
        .from('leads')
        .select('*')
        .order('created_at', { ascending: false })

      // Apply filters if provided
      if (options?.filter?.source_type) {
        query = query.eq('source_type', options.filter.source_type)
      }

      if (options?.filter?.status) {
        query = query.eq('status', options.filter.status)
      }

      if (options?.filter?.priority) {
        query = query.eq('priority', options.filter.priority)
      }

      if (options?.limit) {
        query = query.limit(options.limit)
      }

      const { data, error: fetchError } = await query

      if (fetchError) {
        throw fetchError
      }

      // Transform Supabase data to match expected structure
      const transformedLeads: SupabaseLead[] = (data || []).map(lead => ({
        ...lead,
        source_details: lead.source_details || {},
        tags: lead.tags || [],
        custom_fields: lead.custom_fields || {}
      }))

      setLeads(transformedLeads)
    } catch (err) {
      console.error('Error fetching leads from Supabase:', err)
      setError(err instanceof Error ? err.message : 'Unknown error occurred')
    } finally {
      setLoading(false)
    }
  }

  const refresh = () => {
    fetchLeads()
  }

  useEffect(() => {
    fetchLeads()
    
    // Set up real-time subscription for new leads (if enabled)
    if (options?.realTimeUpdates !== false) {
      let channelFilter = 'leads-changes'
      let postgresFilter: any = { event: '*', schema: 'public', table: 'leads' }
      
      // Add filter to real-time subscription if source_type is specified
      if (options?.filter?.source_type) {
        channelFilter = `leads-changes-${options.filter.source_type}`
        postgresFilter.filter = `source_type=eq.${options.filter.source_type}`
      }

      const subscription = supabase
        .channel(channelFilter)
        .on('postgres_changes', postgresFilter, (payload) => {
          console.log('Real-time lead update:', payload)
          // Refresh leads when changes occur
          fetchLeads()
        })
        .subscribe()

      return () => {
        subscription.unsubscribe()
      }
    }
  }, [options?.filter?.source_type, options?.filter?.status, options?.filter?.priority, options?.limit, options?.realTimeUpdates])

  // Calculate stats (same logic as JSON version)
  const stats = useMemo(() => {
    const today = new Date().toDateString()
    
    return {
      total: leads.length,
      today: leads.filter(lead => {
        const leadDate = new Date(lead.created_at).toDateString()
        return leadDate === today
      }).length,
      new: leads.filter(lead => lead.status === 'new').length,
      contacted: leads.filter(lead => lead.status === 'contacted').length,
    }
  }, [leads])

  return {
    leads,
    loading,
    error,
    refresh,
    stats
  }
}

// Additional helper functions for lead management
export const useSupabaseLeadActions = () => {
  const updateLeadStatus = async (leadId: string, status: Lead['status']) => {
    try {
      const { error } = await supabase
        .from('leads')
        .update({ 
          status,
          updated_at: new Date().toISOString()
        })
        .eq('id', leadId)

      if (error) throw error
      return true
    } catch (err) {
      console.error('Error updating lead status:', err)
      throw err
    }
  }

  const updateLeadPriority = async (leadId: string, priority: Lead['priority']) => {
    try {
      const { error } = await supabase
        .from('leads')
        .update({ 
          priority,
          updated_at: new Date().toISOString()
        })
        .eq('id', leadId)

      if (error) throw error
      return true
    } catch (err) {
      console.error('Error updating lead priority:', err)
      throw err
    }
  }

  const addLeadNote = async (leadId: string, note: string) => {
    try {
      // First get the current lead to append to existing notes
      const { data: currentLead, error: fetchError } = await supabase
        .from('leads')
        .select('notes')
        .eq('id', leadId)
        .single()

      if (fetchError) throw fetchError

      const existingNotes = currentLead?.notes || ''
      const timestamp = new Date().toISOString()
      const newNote = `[${timestamp}] ${note}`
      const updatedNotes = existingNotes 
        ? `${existingNotes}\n\n${newNote}`
        : newNote

      const { error } = await supabase
        .from('leads')
        .update({ 
          notes: updatedNotes,
          updated_at: timestamp
        })
        .eq('id', leadId)

      if (error) throw error
      return true
    } catch (err) {
      console.error('Error adding lead note:', err)
      throw err
    }
  }

  return {
    updateLeadStatus,
    updateLeadPriority,
    addLeadNote
  }
}
