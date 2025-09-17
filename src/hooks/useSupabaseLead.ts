import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase'
import { SupabaseLead } from './useSupabaseLeads'

interface UseSupabaseLeadResult {
  lead: SupabaseLead | null
  loading: boolean
  error: string | null
  refetch: () => void
}

export function useSupabaseLead(id: string): UseSupabaseLeadResult {
  const [lead, setLead] = useState<SupabaseLead | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchLead = async () => {
    if (!id) {
      setError('Lead ID is required')
      setLoading(false)
      return
    }

    try {
      setLoading(true)
      setError(null)

      const { data, error: fetchError } = await supabase
        .from('leads')
        .select('*')
        .eq('id', id)
        .single()

      if (fetchError) {
        throw fetchError
      }

      // Transform Supabase data to match expected structure
      const transformedLead: SupabaseLead = {
        ...data,
        source_details: data.source_details || {},
        tags: data.tags || [],
        custom_fields: data.custom_fields || {}
      }

      setLead(transformedLead)
    } catch (err) {
      console.error('Error fetching lead from Supabase:', err)
      if (err instanceof Error && err.message.includes('No rows')) {
        setError('Lead not found')
      } else {
        setError(err instanceof Error ? err.message : 'Unknown error occurred')
      }
      setLead(null)
    } finally {
      setLoading(false)
    }
  }

  const refetch = () => {
    fetchLead()
  }

  useEffect(() => {
    fetchLead()
  }, [id])

  return {
    lead,
    loading,
    error,
    refetch
  }
}
