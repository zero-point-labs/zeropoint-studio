import { useState, useEffect, useCallback } from 'react'
import { Lead, LeadActivity, LeadsService } from '@/lib/supabase'

interface UseLeadsOptions {
  status?: string
  source_type?: string
  priority?: string
  search?: string
  limit?: number
  autoRefresh?: boolean
}

interface UseLeadsReturn {
  leads: Lead[]
  loading: boolean
  error: string | null
  stats: any
  createLead: (leadData: Omit<Lead, 'id' | 'created_at' | 'updated_at'>) => Promise<Lead>
  updateLead: (id: string, updates: Partial<Lead>) => Promise<Lead>
  deleteLead: (id: string) => Promise<void>
  refreshLeads: () => Promise<void>
  addActivity: (leadId: string, activity: Omit<LeadActivity, 'id' | 'lead_id' | 'created_at' | 'updated_at'>) => Promise<LeadActivity>
}

export function useLeads(options: UseLeadsOptions = {}): UseLeadsReturn {
  const [leads, setLeads] = useState<Lead[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [stats, setStats] = useState<any>({})

  const fetchLeads = useCallback(async () => {
    try {
      setLoading(true)
      setError(null)

      const filters = {
        status: options.status !== 'all' ? options.status : undefined,
        source_type: options.source_type !== 'all' ? options.source_type : undefined,
        priority: options.priority !== 'all' ? options.priority : undefined,
        search: options.search || undefined,
        limit: options.limit || 50
      }

      const response = await fetch(`/api/leads?${new URLSearchParams(
        Object.entries(filters).reduce((acc, [key, value]) => {
          if (value !== undefined) acc[key] = value.toString()
          return acc
        }, {} as Record<string, string>)
      )}`)

      if (!response.ok) {
        throw new Error('Failed to fetch leads')
      }

      const data = await response.json()
      if (data.success) {
        setLeads(data.data)
      } else {
        throw new Error(data.error || 'Failed to fetch leads')
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error')
      console.error('Error fetching leads:', err)
    } finally {
      setLoading(false)
    }
  }, [options.status, options.source_type, options.priority, options.search, options.limit])

  const fetchStats = useCallback(async () => {
    try {
      const response = await fetch('/api/leads/stats')
      if (response.ok) {
        const data = await response.json()
        if (data.success) {
          setStats(data.data)
        }
      }
    } catch (err) {
      console.error('Error fetching stats:', err)
    }
  }, [])

  const createLead = useCallback(async (leadData: Omit<Lead, 'id' | 'created_at' | 'updated_at'>): Promise<Lead> => {
    try {
      const response = await fetch('/api/leads', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(leadData),
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || 'Failed to create lead')
      }

      const data = await response.json()
      if (data.success) {
        // Add the new lead to the current list
        setLeads(prev => [data.data, ...prev])
        // Refresh stats
        fetchStats()
        return data.data
      } else {
        throw new Error(data.error || 'Failed to create lead')
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Unknown error'
      setError(errorMessage)
      throw new Error(errorMessage)
    }
  }, [fetchStats])

  const updateLead = useCallback(async (id: string, updates: Partial<Lead>): Promise<Lead> => {
    try {
      const response = await fetch(`/api/leads/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(updates),
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || 'Failed to update lead')
      }

      const data = await response.json()
      if (data.success) {
        // Update the lead in the current list
        setLeads(prev => prev.map(lead => 
          lead.id === id ? { ...lead, ...data.data } : lead
        ))
        // Refresh stats if status changed
        if (updates.status) {
          fetchStats()
        }
        return data.data
      } else {
        throw new Error(data.error || 'Failed to update lead')
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Unknown error'
      setError(errorMessage)
      throw new Error(errorMessage)
    }
  }, [fetchStats])

  const deleteLead = useCallback(async (id: string): Promise<void> => {
    try {
      const response = await fetch(`/api/leads/${id}`, {
        method: 'DELETE',
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || 'Failed to delete lead')
      }

      const data = await response.json()
      if (data.success) {
        // Remove the lead from the current list
        setLeads(prev => prev.filter(lead => lead.id !== id))
        // Refresh stats
        fetchStats()
      } else {
        throw new Error(data.error || 'Failed to delete lead')
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Unknown error'
      setError(errorMessage)
      throw new Error(errorMessage)
    }
  }, [fetchStats])

  const addActivity = useCallback(async (
    leadId: string, 
    activityData: Omit<LeadActivity, 'id' | 'lead_id' | 'created_at' | 'updated_at'>
  ): Promise<LeadActivity> => {
    try {
      const response = await fetch(`/api/leads/${leadId}/activities`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(activityData),
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || 'Failed to add activity')
      }

      const data = await response.json()
      if (data.success) {
        return data.data
      } else {
        throw new Error(data.error || 'Failed to add activity')
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Unknown error'
      setError(errorMessage)
      throw new Error(errorMessage)
    }
  }, [])

  const refreshLeads = useCallback(async () => {
    await Promise.all([fetchLeads(), fetchStats()])
  }, [fetchLeads, fetchStats])

  // Initial load
  useEffect(() => {
    fetchLeads()
    fetchStats()
  }, [fetchLeads, fetchStats])

  // Auto-refresh if enabled
  useEffect(() => {
    if (options.autoRefresh) {
      const interval = setInterval(() => {
        fetchLeads()
        fetchStats()
      }, 30000) // Refresh every 30 seconds

      return () => clearInterval(interval)
    }
  }, [options.autoRefresh, fetchLeads, fetchStats])

  return {
    leads,
    loading,
    error,
    stats,
    createLead,
    updateLead,
    deleteLead,
    refreshLeads,
    addActivity
  }
}
