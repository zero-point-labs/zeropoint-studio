import { useState, useEffect, useMemo } from 'react'

export interface JsonLead {
  id: string
  name: string
  email: string
  phone?: string
  company?: string
  source_type: string
  source_details: {
    projectType?: string
    projectDetails?: string
    userAgent?: string
    timestamp?: string
  }
  status: string
  priority: string
  lead_score: number
  created_at: string
  updated_at: string
  tags: string[]
  notes?: string
  filename?: string
  file_created?: string
  file_modified?: string
}

interface UseJsonLeadsResult {
  leads: JsonLead[]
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

export function useJsonLeads(): UseJsonLeadsResult {
  const [leads, setLeads] = useState<JsonLead[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchLeads = async () => {
    try {
      setLoading(true)
      setError(null)

      // Try to fetch from VPS leads server first
      let response
      try {
        response = await fetch('http://91.108.113.61:3001/leads', {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
          },
        })
      } catch (vpsError) {
        console.log('VPS server not available, falling back to mock data')
        // Fallback to local API with mock data
        response = await fetch('/api/leads/json', {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
          },
        })
      }

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      const data = await response.json()
      
      if (data.success) {
        setLeads(data.leads || [])
      } else {
        throw new Error(data.error || 'Failed to fetch leads')
      }
    } catch (err) {
      console.error('Error fetching leads:', err)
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
    
    // Refresh every 30 seconds to get new leads
    const interval = setInterval(fetchLeads, 30000)
    
    return () => clearInterval(interval)
  }, [])

  // Calculate stats
  const stats = useMemo(() => {
    const today = new Date().toDateString()
    
    return {
      total: leads.length,
      today: leads.filter(lead => {
        const leadDate = new Date(lead.created_at || lead.file_created || '').toDateString()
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
