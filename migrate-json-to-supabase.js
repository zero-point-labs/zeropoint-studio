#!/usr/bin/env node

/**
 * Migration Script: JSON Leads to Supabase
 * 
 * This script migrates existing JSON leads from your VPS server to Supabase.
 * Run this after setting up your Supabase database.
 * 
 * Usage:
 *   node migrate-json-to-supabase.js
 * 
 * Prerequisites:
 *   1. Supabase project set up with leads table
 *   2. Environment variables configured in .env.local
 *   3. VPS server accessible (or JSON files available locally)
 */

import { createClient } from '@supabase/supabase-js'
import dotenv from 'dotenv'
import fs from 'fs'
import path from 'path'

// Load environment variables
dotenv.config({ path: '.env.local' })

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY

if (!supabaseUrl || !supabaseServiceKey) {
  console.error('❌ Missing Supabase environment variables')
  console.error('Make sure NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are set in .env.local')
  process.exit(1)
}

const supabase = createClient(supabaseUrl, supabaseServiceKey)

/**
 * Fetch leads from VPS JSON server
 */
async function fetchJsonLeads() {
  try {
    console.log('📡 Fetching leads from VPS JSON server...')
    
    const response = await fetch('http://91.108.113.61:3001/leads', {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    })

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }

    const data = await response.json()
    
    if (data.success) {
      console.log(`✅ Found ${data.leads.length} leads from JSON server`)
      return data.leads
    } else {
      throw new Error(data.error || 'Failed to fetch leads')
    }
  } catch (error) {
    console.error('❌ Failed to fetch from VPS server:', error.message)
    console.log('💡 Trying to read from local backup files...')
    return await readLocalJsonLeads()
  }
}

/**
 * Read leads from local JSON files (fallback)
 */
async function readLocalJsonLeads() {
  try {
    // This would be the path where n8n saves JSON files
    // Adjust this path based on your n8n configuration
    const leadsDir = '/tmp/n8n-leads' // Update this path
    
    if (!fs.existsSync(leadsDir)) {
      console.log('📁 No local leads directory found')
      return []
    }

    const files = fs.readdirSync(leadsDir)
    const jsonFiles = files.filter(file => file.endsWith('.json'))
    
    console.log(`📁 Found ${jsonFiles.length} JSON files locally`)
    
    const leads = []
    
    for (const file of jsonFiles) {
      try {
        const filePath = path.join(leadsDir, file)
        const fileContent = fs.readFileSync(filePath, 'utf8')
        const leadData = JSON.parse(fileContent)
        
        // Add file metadata
        const stats = fs.statSync(filePath)
        leadData.filename = file
        leadData.file_created = stats.birthtime.toISOString()
        leadData.file_modified = stats.mtime.toISOString()
        
        leads.push(leadData)
      } catch (fileError) {
        console.warn(`⚠️ Error reading file ${file}:`, fileError.message)
      }
    }
    
    console.log(`✅ Successfully read ${leads.length} leads from local files`)
    return leads
  } catch (error) {
    console.error('❌ Failed to read local JSON files:', error.message)
    return []
  }
}

/**
 * Transform JSON lead data to Supabase format
 */
function transformLead(jsonLead) {
  return {
    // Use existing ID if available, otherwise generate new UUID
    id: jsonLead.id || undefined, // Let Supabase generate UUID if not present
    
    // Basic info
    name: jsonLead.name || 'Unknown',
    email: jsonLead.email || '',
    phone: jsonLead.phone || null,
    company: jsonLead.company || null,
    
    // Lead categorization
    source_type: jsonLead.source_type || 'website',
    source_details: jsonLead.source_details || {},
    
    // Lead qualification
    status: jsonLead.status || 'new',
    priority: jsonLead.priority || 'medium',
    lead_score: jsonLead.lead_score || 0,
    
    // Business context
    industry: jsonLead.industry || null,
    company_size: jsonLead.company_size || null,
    estimated_value: jsonLead.estimated_value || null,
    budget_range: jsonLead.budget_range || null,
    timeline: jsonLead.timeline || null,
    
    // Tracking
    created_at: jsonLead.created_at || jsonLead.file_created || new Date().toISOString(),
    updated_at: jsonLead.updated_at || jsonLead.file_modified || new Date().toISOString(),
    last_contact_at: jsonLead.last_contact_at || null,
    
    // Additional data
    notes: jsonLead.notes || null,
    tags: jsonLead.tags || [],
    custom_fields: {
      ...jsonLead.custom_fields,
      // Preserve original file info for reference
      original_filename: jsonLead.filename,
      migration_date: new Date().toISOString()
    }
  }
}

/**
 * Insert leads into Supabase
 */
async function insertLeadsToSupabase(leads) {
  console.log(`📤 Migrating ${leads.length} leads to Supabase...`)
  
  let successCount = 0
  let errorCount = 0
  const errors = []
  
  // Process in batches to avoid overwhelming the database
  const batchSize = 10
  
  for (let i = 0; i < leads.length; i += batchSize) {
    const batch = leads.slice(i, i + batchSize)
    const transformedBatch = batch.map(transformLead)
    
    console.log(`📦 Processing batch ${Math.floor(i / batchSize) + 1}/${Math.ceil(leads.length / batchSize)}...`)
    
    try {
      const { data, error } = await supabase
        .from('leads')
        .insert(transformedBatch)
        .select()
      
      if (error) {
        console.error(`❌ Batch error:`, error.message)
        errors.push({
          batch: Math.floor(i / batchSize) + 1,
          error: error.message,
          leads: batch.map(l => ({ name: l.name, email: l.email }))
        })
        errorCount += batch.length
      } else {
        console.log(`✅ Successfully inserted ${data.length} leads`)
        successCount += data.length
      }
    } catch (error) {
      console.error(`❌ Unexpected error in batch:`, error.message)
      errors.push({
        batch: Math.floor(i / batchSize) + 1,
        error: error.message,
        leads: batch.map(l => ({ name: l.name, email: l.email }))
      })
      errorCount += batch.length
    }
    
    // Small delay between batches
    await new Promise(resolve => setTimeout(resolve, 500))
  }
  
  return { successCount, errorCount, errors }
}

/**
 * Verify migration results
 */
async function verifyMigration() {
  console.log('🔍 Verifying migration...')
  
  try {
    const { data, error, count } = await supabase
      .from('leads')
      .select('*', { count: 'exact' })
      .limit(5)
    
    if (error) {
      console.error('❌ Verification failed:', error.message)
      return false
    }
    
    console.log(`✅ Verification successful: ${count} leads in database`)
    console.log('📋 Sample leads:')
    data.forEach((lead, index) => {
      console.log(`  ${index + 1}. ${lead.name} (${lead.email}) - ${lead.status}`)
    })
    
    return true
  } catch (error) {
    console.error('❌ Verification error:', error.message)
    return false
  }
}

/**
 * Main migration function
 */
async function migrate() {
  console.log('🚀 Starting JSON to Supabase migration...')
  console.log('=' .repeat(50))
  
  try {
    // Step 1: Fetch JSON leads
    const jsonLeads = await fetchJsonLeads()
    
    if (jsonLeads.length === 0) {
      console.log('ℹ️ No leads found to migrate')
      return
    }
    
    // Step 2: Check if leads already exist in Supabase
    const { count } = await supabase
      .from('leads')
      .select('*', { count: 'exact' })
      .limit(1)
    
    if (count > 0) {
      console.log(`⚠️ Found ${count} existing leads in Supabase`)
      console.log('💡 This migration will add new leads alongside existing ones')
      
      // You might want to add a confirmation prompt here
      // For now, we'll continue with the migration
    }
    
    // Step 3: Insert leads
    const { successCount, errorCount, errors } = await insertLeadsToSupabase(jsonLeads)
    
    // Step 4: Report results
    console.log('=' .repeat(50))
    console.log('📊 Migration Results:')
    console.log(`✅ Successfully migrated: ${successCount} leads`)
    console.log(`❌ Failed to migrate: ${errorCount} leads`)
    
    if (errors.length > 0) {
      console.log('\n❌ Errors encountered:')
      errors.forEach((error, index) => {
        console.log(`  ${index + 1}. Batch ${error.batch}: ${error.error}`)
        error.leads.forEach(lead => {
          console.log(`     - ${lead.name} (${lead.email})`)
        })
      })
    }
    
    // Step 5: Verify migration
    if (successCount > 0) {
      await verifyMigration()
    }
    
    console.log('\n🎉 Migration completed!')
    console.log('💡 Next steps:')
    console.log('  1. Test the Supabase leads in your admin dashboard')
    console.log('  2. Update your n8n workflow to use Supabase')
    console.log('  3. Monitor both systems for a few days')
    console.log('  4. Remove the JSON system when confident')
    
  } catch (error) {
    console.error('💥 Migration failed:', error.message)
    process.exit(1)
  }
}

// Run migration if this file is executed directly
if (import.meta.url === `file://${process.argv[1]}`) {
  migrate()
}

export { migrate, fetchJsonLeads, transformLead, insertLeadsToSupabase }
