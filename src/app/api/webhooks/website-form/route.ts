import { NextRequest, NextResponse } from 'next/server'
import { LeadsService, WebsiteService } from '@/lib/supabase'

// Webhook to handle website contact form submissions
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    // Validate webhook (you can add signature validation here)
    // const signature = request.headers.get('x-webhook-signature')
    // if (!validateWebhookSignature(body, signature)) {
    //   return NextResponse.json({ error: 'Invalid signature' }, { status: 401 })
    // }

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

    // Extract client IP and user agent
    const ip = request.ip || request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip')
    const userAgent = request.headers.get('user-agent')
    const referrer = request.headers.get('referer')

    // Create lead data
    const leadData = {
      name: body.name.trim(),
      email: body.email.toLowerCase().trim(),
      phone: body.phone || '',
      company: body.company || '',
      source_type: 'website' as const,
      source_details: {
        form_page: body.form_page || 'contact',
        services_interested: body.services_interested || [],
        budget_range: body.budget_range || '',
        timeline: body.timeline || '',
        how_heard_about_us: body.how_heard_about_us || '',
        referrer: referrer
      },
      status: 'new' as const,
      priority: 'medium' as const,
      lead_score: 0,
      budget_range: body.budget_range || '',
      timeline: body.timeline || '',
      notes: body.message ? `Website inquiry: ${body.message}` : '',
      tags: ['website-form']
    }

    // Create the lead
    const lead = await LeadsService.createLead(leadData)

    // Create website submission record
    const submissionData = {
      lead_id: lead.id,
      form_page_source: body.form_page || 'contact',
      services_interested: body.services_interested || [],
      current_website_url: body.current_website_url || '',
      project_timeline: body.timeline || '',
      how_heard_about_us: body.how_heard_about_us || '',
      inquiry_message: body.message || '',
      ip_address: ip || '',
      user_agent: userAgent || '',
      referrer: referrer || ''
    }

    await WebsiteService.createSubmission(submissionData)

    // Add initial activity
    await LeadsService.addActivity({
      lead_id: lead.id,
      activity_type: 'note',
      title: 'Website form submission received',
      description: `Lead submitted contact form from ${body.form_page || 'contact'} page`,
      metadata: {
        form_data: body,
        ip_address: ip,
        user_agent: userAgent,
        referrer: referrer
      },
      is_completed: true
    })

    // TODO: Forward to n8n webhook for further processing (email notifications, etc.)
    // await forwardToN8n('website-contact', { lead, submission: submissionData })

    return NextResponse.json({
      success: true,
      data: {
        lead_id: lead.id,
        message: 'Form submission processed successfully'
      }
    }, { status: 201 })

  } catch (error) {
    console.error('Error processing website form:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to process form submission',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    )
  }
}

// Helper function to validate webhook signatures (implement based on your needs)
function validateWebhookSignature(body: any, signature: string | null): boolean {
  if (!signature || !process.env.N8N_WEBHOOK_SECRET) {
    return true // Skip validation if no secret is set (for development)
  }
  
  // Implement HMAC signature validation
  // const crypto = require('crypto')
  // const expectedSignature = crypto
  //   .createHmac('sha256', process.env.N8N_WEBHOOK_SECRET)
  //   .update(JSON.stringify(body))
  //   .digest('hex')
  
  // return signature === `sha256=${expectedSignature}`
  
  return true
}

// Helper function to forward to n8n (implement when n8n is set up)
async function forwardToN8n(event: string, data: any) {
  if (!process.env.N8N_WEBHOOK_URL) {
    console.log('n8n webhook URL not configured, skipping forward')
    return
  }

  try {
    const response = await fetch(`${process.env.N8N_WEBHOOK_URL}/${event}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Webhook-Secret': process.env.N8N_WEBHOOK_SECRET || ''
      },
      body: JSON.stringify(data)
    })

    if (!response.ok) {
      console.error('Failed to forward to n8n:', response.status, response.statusText)
    }
  } catch (error) {
    console.error('Error forwarding to n8n:', error)
  }
}
