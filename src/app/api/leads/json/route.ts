import { NextRequest, NextResponse } from 'next/server'
import { promises as fs } from 'fs'
import path from 'path'

// API endpoint to read leads from JSON files stored by n8n
export async function GET(request: NextRequest) {
  try {
    const VPS_IP = '91.108.113.61'
    const LEADS_DIR = '/var/www/leads'
    
    // For development, we'll simulate reading from VPS
    // In production, you'd use SSH or mount the directory
    
    // For now, let's create a mock response with sample data
    // This will be replaced with actual file reading once we test n8n
    const mockLeads = [
      {
        id: "sample_001",
        name: "John Doe",
        email: "john@example.com",
        source_type: "website",
        source_details: {
          projectType: "website",
          projectDetails: "Need a modern website for my business",
          timestamp: new Date().toISOString()
        },
        status: "new",
        priority: "medium",
        lead_score: 0,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
        tags: ["website-form"],
        notes: "Sample lead from website contact form"
      }
    ]

    // TODO: Replace with actual file reading from VPS
    // const files = await fs.readdir(LEADS_DIR)
    // const jsonFiles = files.filter(file => file.endsWith('.json'))
    // const leads = await Promise.all(
    //   jsonFiles.map(async (file) => {
    //     const filePath = path.join(LEADS_DIR, file)
    //     const fileContent = await fs.readFile(filePath, 'utf-8')
    //     return JSON.parse(fileContent)
    //   })
    // )

    return NextResponse.json({
      success: true,
      leads: mockLeads,
      count: mockLeads.length,
      message: "Mock data - will be replaced with actual JSON files from n8n"
    })

  } catch (error) {
    console.error('Error reading leads from JSON files:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to read leads from JSON files',
        leads: [],
        count: 0
      },
      { status: 500 }
    )
  }
}

// API endpoint to read leads directly from VPS via HTTP
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { action } = body

    if (action === 'read_from_vps') {
      // This would use SSH or HTTP to read files from VPS
      // For now, return mock data
      return NextResponse.json({
        success: true,
        message: "VPS file reading not implemented yet - use mock data for testing",
        leads: []
      })
    }

    return NextResponse.json({
      success: false,
      error: "Invalid action"
    }, { status: 400 })

  } catch (error) {
    console.error('Error in POST /api/leads/json:', error)
    return NextResponse.json(
      { success: false, error: 'Server error' },
      { status: 500 }
    )
  }
}
