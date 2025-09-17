import { NextRequest, NextResponse } from 'next/server'
import { LeadsService } from '@/lib/supabase'

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { lead, activities } = await LeadsService.getLead(params.id)
    
    return NextResponse.json({
      success: true,
      data: {
        lead,
        activities
      }
    })
  } catch (error) {
    console.error('Error fetching lead:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to fetch lead',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    )
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json()
    
    // Remove fields that shouldn't be updated directly
    const { id, created_at, updated_at, ...updates } = body
    
    const lead = await LeadsService.updateLead(params.id, updates)

    // TODO: Trigger n8n webhook for lead updated
    // await triggerN8nWebhook('lead-updated', lead)

    return NextResponse.json({
      success: true,
      data: lead,
      message: 'Lead updated successfully'
    })
  } catch (error) {
    console.error('Error updating lead:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to update lead',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    )
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await LeadsService.deleteLead(params.id)

    return NextResponse.json({
      success: true,
      message: 'Lead deleted successfully'
    })
  } catch (error) {
    console.error('Error deleting lead:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to delete lead',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    )
  }
}
