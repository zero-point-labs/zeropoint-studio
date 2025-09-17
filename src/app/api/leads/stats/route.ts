import { NextRequest, NextResponse } from 'next/server'
import { LeadsService } from '@/lib/supabase'

export async function GET(request: NextRequest) {
  try {
    const stats = await LeadsService.getLeadStats()
    
    return NextResponse.json({
      success: true,
      data: stats
    })
  } catch (error) {
    console.error('Error fetching lead stats:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to fetch lead statistics',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    )
  }
}
