import { NextRequest, NextResponse } from 'next/server'
import { LeadsService } from '@/lib/supabase'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    
    const filters = {
      status: searchParams.get('status') || undefined,
      source_type: searchParams.get('source_type') || undefined,
      priority: searchParams.get('priority') || undefined,
      search: searchParams.get('search') || undefined,
      limit: searchParams.get('limit') ? parseInt(searchParams.get('limit')!) : 50,
      offset: searchParams.get('offset') ? parseInt(searchParams.get('offset')!) : 0,
    }

    const leads = await LeadsService.getLeads(filters)
    
    return NextResponse.json({
      success: true,
      data: leads,
      count: leads.length
    })
  } catch (error) {
    console.error('Error fetching leads:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to fetch leads',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    // Validate required fields
    if (!body.name || !body.email) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'Name and email are required' 
        },
        { status: 400 }
      )
    }

    // Create the lead
    const leadData = {
      name: body.name,
      email: body.email,
      phone: body.phone || '',
      company: body.company || '',
      title: body.title || '',
      source_type: body.source_type || 'custom',
      source_details: body.source_details || {},
      status: body.status || 'new',
      priority: body.priority || 'medium',
      lead_score: body.lead_score || 0,
      industry: body.industry || '',
      company_size: body.company_size || '',
      estimated_value: body.estimated_value || null,
      budget_range: body.budget_range || '',
      timeline: body.timeline || '',
      notes: body.notes || '',
      tags: body.tags || [],
      custom_fields: body.custom_fields || {}
    }

    const lead = await LeadsService.createLead(leadData)

    // TODO: Trigger n8n webhook for lead created
    // await triggerN8nWebhook('lead-created', lead)

    return NextResponse.json({
      success: true,
      data: lead,
      message: 'Lead created successfully'
    }, { status: 201 })
  } catch (error) {
    console.error('Error creating lead:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to create lead',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    )
  }
}
