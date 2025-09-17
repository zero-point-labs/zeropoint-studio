import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

// GET /api/leads/supabase/stats - Get comprehensive lead statistics
export async function GET() {
  try {
    // Get all leads with minimal data for stats calculation
    const { data: leads, error } = await supabase
      .from('leads')
      .select('id, status, source_type, priority, estimated_value, created_at, lead_score')

    if (error) {
      console.error('Supabase error:', error)
      return NextResponse.json(
        { success: false, error: error.message },
        { status: 500 }
      )
    }

    if (!leads) {
      return NextResponse.json({
        success: true,
        stats: {
          total: 0,
          today: 0,
          thisWeek: 0,
          thisMonth: 0,
          byStatus: {},
          bySource: {},
          byPriority: {},
          totalValue: 0,
          averageScore: 0,
          conversionRate: 0,
          trends: {
            daily: [],
            weekly: []
          }
        }
      })
    }

    const now = new Date()
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
    const weekAgo = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000)
    const monthAgo = new Date(today.getTime() - 30 * 24 * 60 * 60 * 1000)

    // Initialize stats
    const stats = {
      total: leads.length,
      today: 0,
      thisWeek: 0,
      thisMonth: 0,
      byStatus: {} as Record<string, number>,
      bySource: {} as Record<string, number>,
      byPriority: {} as Record<string, number>,
      totalValue: 0,
      averageScore: 0,
      conversionRate: 0,
      trends: {
        daily: [] as Array<{ date: string; count: number }>,
        weekly: [] as Array<{ week: string; count: number }>
      }
    }

    // Daily trends for last 30 days
    const dailyCounts: Record<string, number> = {}
    for (let i = 29; i >= 0; i--) {
      const date = new Date(today.getTime() - i * 24 * 60 * 60 * 1000)
      const dateStr = date.toISOString().split('T')[0]
      dailyCounts[dateStr] = 0
    }

    let totalScore = 0
    let scoreCount = 0

    // Process each lead
    leads.forEach(lead => {
      const createdAt = new Date(lead.created_at)
      const createdDate = createdAt.toISOString().split('T')[0]

      // Time-based counts
      if (createdAt >= today) {
        stats.today++
      }
      if (createdAt >= weekAgo) {
        stats.thisWeek++
      }
      if (createdAt >= monthAgo) {
        stats.thisMonth++
        // Add to daily trends if within last 30 days
        if (dailyCounts.hasOwnProperty(createdDate)) {
          dailyCounts[createdDate]++
        }
      }

      // Status breakdown
      stats.byStatus[lead.status] = (stats.byStatus[lead.status] || 0) + 1

      // Source breakdown
      stats.bySource[lead.source_type] = (stats.bySource[lead.source_type] || 0) + 1

      // Priority breakdown
      stats.byPriority[lead.priority] = (stats.byPriority[lead.priority] || 0) + 1

      // Value calculation
      if (lead.estimated_value) {
        stats.totalValue += lead.estimated_value
      }

      // Score calculation
      if (lead.lead_score !== null && lead.lead_score !== undefined) {
        totalScore += lead.lead_score
        scoreCount++
      }
    })

    // Calculate averages and rates
    stats.averageScore = scoreCount > 0 ? Math.round(totalScore / scoreCount) : 0
    const wonLeads = stats.byStatus.won || 0
    stats.conversionRate = stats.total > 0 ? Math.round((wonLeads / stats.total) * 100 * 100) / 100 : 0

    // Build daily trends
    stats.trends.daily = Object.entries(dailyCounts).map(([date, count]) => ({
      date,
      count
    }))

    // Build weekly trends (last 12 weeks)
    const weeklyCounts: Record<string, number> = {}
    for (let i = 11; i >= 0; i--) {
      const weekStart = new Date(today.getTime() - i * 7 * 24 * 60 * 60 * 1000)
      const weekEnd = new Date(weekStart.getTime() + 7 * 24 * 60 * 60 * 1000)
      const weekKey = `${weekStart.toISOString().split('T')[0]}_${weekEnd.toISOString().split('T')[0]}`
      weeklyCounts[weekKey] = 0
    }

    leads.forEach(lead => {
      const createdAt = new Date(lead.created_at)
      if (createdAt >= new Date(today.getTime() - 12 * 7 * 24 * 60 * 60 * 1000)) {
        // Find which week this belongs to
        for (let i = 11; i >= 0; i--) {
          const weekStart = new Date(today.getTime() - i * 7 * 24 * 60 * 60 * 1000)
          const weekEnd = new Date(weekStart.getTime() + 7 * 24 * 60 * 60 * 1000)
          if (createdAt >= weekStart && createdAt < weekEnd) {
            const weekKey = `${weekStart.toISOString().split('T')[0]}_${weekEnd.toISOString().split('T')[0]}`
            weeklyCounts[weekKey]++
            break
          }
        }
      }
    })

    stats.trends.weekly = Object.entries(weeklyCounts).map(([week, count]) => ({
      week: week.split('_')[0], // Use start date as week identifier
      count
    }))

    return NextResponse.json({
      success: true,
      stats,
      lastUpdated: new Date().toISOString()
    })

  } catch (error) {
    console.error('API error:', error)
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    )
  }
}
