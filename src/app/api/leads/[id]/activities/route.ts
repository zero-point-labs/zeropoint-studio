import { NextRequest, NextResponse } from 'next/server'
import { LeadsService } from '@/lib/supabase'

export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json()
    
    // Validate required fields
    if (!body.activity_type || !body.title) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'Activity type and title are required' 
        },
        { status: 400 }
      )
    }

    const activityData = {
      lead_id: params.id,
      activity_type: body.activity_type,
      title: body.title,
      description: body.description || '',
      metadata: body.metadata || {},
      scheduled_at: body.scheduled_at || null,
      is_completed: body.is_completed || false,
      created_by: body.created_by || null
    }

    const activity = await LeadsService.addActivity(activityData)

    return NextResponse.json({
      success: true,
      data: activity,
      message: 'Activity added successfully'
    }, { status: 201 })
  } catch (error) {
    console.error('Error adding activity:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to add activity',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    )
  }
}
