import { NextRequest, NextResponse } from 'next/server'
import { LeadsService, AiBotService } from '@/lib/supabase'

// Webhook to handle AI bot conversations
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    // Validate required fields
    if (!body.name || !body.email || !body.conversation) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'Name, email, and conversation are required' 
        },
        { status: 400 }
      )
    }

    // Create lead data
    const leadData = {
      name: body.name.trim(),
      email: body.email.toLowerCase().trim(),
      phone: body.phone || '',
      company: body.company || '',
      source_type: 'ai_bot' as const,
      source_details: {
        conversation_id: body.conversation_id || '',
        chat_platform: body.chat_platform || 'website',
        session_id: body.session_id || ''
      },
      status: 'new' as const,
      priority: body.ai_lead_score >= 8 ? 'high' : body.ai_lead_score >= 6 ? 'medium' : 'low',
      lead_score: body.ai_lead_score || 0,
      budget_range: body.budget_mentioned || '',
      timeline: body.timeline_mentioned || '',
      notes: `AI Bot conversation summary: ${body.conversation_summary || ''}`,
      tags: ['ai-bot', ...(body.detected_intent || [])]
    }

    // Create the lead
    const lead = await LeadsService.createLead(leadData)

    // Create AI bot conversation record
    const conversationData = {
      lead_id: lead.id,
      conversation_summary: body.conversation_summary || '',
      detected_intent: body.detected_intent || [],
      pain_points: body.pain_points || [],
      ai_lead_score: body.ai_lead_score || 0,
      conversation_data: {
        full_conversation: body.conversation,
        conversation_id: body.conversation_id,
        session_id: body.session_id,
        chat_platform: body.chat_platform,
        conversation_metadata: body.conversation_metadata || {}
      }
    }

    await AiBotService.createConversation(conversationData)

    // Add initial activity
    await LeadsService.addActivity({
      lead_id: lead.id,
      activity_type: 'note',
      title: 'AI Bot conversation completed',
      description: `Lead engaged with AI bot. Score: ${body.ai_lead_score}/10`,
      metadata: {
        ai_lead_score: body.ai_lead_score,
        detected_intent: body.detected_intent,
        pain_points: body.pain_points,
        conversation_summary: body.conversation_summary
      },
      is_completed: true
    })

    // If high-value lead, create follow-up activity
    if (body.ai_lead_score >= 8) {
      const followUpDate = new Date()
      followUpDate.setHours(followUpDate.getHours() + 2) // Follow up in 2 hours

      await LeadsService.addActivity({
        lead_id: lead.id,
        activity_type: 'follow_up',
        title: `High-value lead follow-up: ${body.name}`,
        description: `AI bot identified this as a high-value lead (score: ${body.ai_lead_score}/10). Immediate follow-up recommended.`,
        scheduled_at: followUpDate.toISOString(),
        is_completed: false,
        metadata: {
          priority: 'urgent',
          reason: 'high_ai_score'
        }
      })
    }

    return NextResponse.json({
      success: true,
      data: {
        lead_id: lead.id,
        ai_lead_score: body.ai_lead_score,
        priority: leadData.priority,
        message: 'AI bot conversation processed successfully'
      }
    }, { status: 201 })

  } catch (error) {
    console.error('Error processing AI bot conversation:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to process AI bot conversation',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    )
  }
}
