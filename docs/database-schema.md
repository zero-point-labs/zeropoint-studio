# Database Schema Design - Zeropoint Studio CRM

## Overview
This schema is designed to be scalable, starting with leads management and expanding to a full CRM system. Built for Supabase with PostgreSQL.

## Phase 1: Core Lead Management (MVP)

### 1. Leads Table
```sql
CREATE TABLE leads (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(50),
  company VARCHAR(255),
  title VARCHAR(255),
  
  -- Lead categorization
  source_type VARCHAR(50) NOT NULL CHECK (source_type IN ('ai_bot', 'website', 'social', 'custom', 'cold_outreach')),
  source_details JSONB, -- Flexible storage for source-specific data
  
  -- Lead qualification
  status VARCHAR(50) NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'contacted', 'qualified', 'proposal', 'won', 'lost', 'nurturing')),
  priority VARCHAR(20) DEFAULT 'medium' CHECK (priority IN ('low', 'medium', 'high', 'urgent')),
  lead_score INTEGER DEFAULT 0 CHECK (lead_score >= 0 AND lead_score <= 100),
  
  -- Business context
  industry VARCHAR(100),
  company_size VARCHAR(50),
  estimated_value DECIMAL(12,2),
  budget_range VARCHAR(100),
  timeline VARCHAR(100),
  
  -- Tracking
  assigned_to UUID, -- Will reference users table when implemented
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  last_contact_at TIMESTAMP WITH TIME ZONE,
  
  -- Additional data
  notes TEXT,
  tags TEXT[], -- Array of tags for flexible categorization
  custom_fields JSONB -- For future extensibility
);

-- Indexes for performance
CREATE INDEX idx_leads_email ON leads(email);
CREATE INDEX idx_leads_status ON leads(status);
CREATE INDEX idx_leads_source_type ON leads(source_type);
CREATE INDEX idx_leads_created_at ON leads(created_at);
CREATE INDEX idx_leads_assigned_to ON leads(assigned_to);
```

### 2. Lead Activities Table
```sql
CREATE TABLE lead_activities (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  lead_id UUID NOT NULL REFERENCES leads(id) ON DELETE CASCADE,
  
  activity_type VARCHAR(50) NOT NULL CHECK (activity_type IN ('email', 'call', 'meeting', 'note', 'status_change', 'follow_up')),
  title VARCHAR(255) NOT NULL,
  description TEXT,
  
  -- Activity metadata
  metadata JSONB, -- Store email content, call duration, etc.
  
  -- Scheduling (for follow-ups)
  scheduled_at TIMESTAMP WITH TIME ZONE,
  completed_at TIMESTAMP WITH TIME ZONE,
  is_completed BOOLEAN DEFAULT FALSE,
  
  -- Tracking
  created_by UUID, -- Will reference users table
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_lead_activities_lead_id ON lead_activities(lead_id);
CREATE INDEX idx_lead_activities_type ON lead_activities(activity_type);
CREATE INDEX idx_lead_activities_scheduled ON lead_activities(scheduled_at);
```

### 3. Source-Specific Tables (Optional - for complex data)

#### AI Bot Conversations
```sql
CREATE TABLE ai_bot_conversations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  lead_id UUID NOT NULL REFERENCES leads(id) ON DELETE CASCADE,
  
  conversation_summary TEXT,
  detected_intent TEXT[],
  pain_points TEXT[],
  ai_lead_score INTEGER CHECK (ai_lead_score >= 1 AND ai_lead_score <= 10),
  
  -- Raw conversation data
  conversation_data JSONB, -- Store full conversation
  
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

#### Website Form Submissions
```sql
CREATE TABLE website_submissions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  lead_id UUID NOT NULL REFERENCES leads(id) ON DELETE CASCADE,
  
  form_page_source VARCHAR(255),
  services_interested TEXT[],
  current_website_url VARCHAR(500),
  project_timeline VARCHAR(100),
  how_heard_about_us VARCHAR(255),
  inquiry_message TEXT,
  
  -- Form metadata
  ip_address INET,
  user_agent TEXT,
  referrer VARCHAR(500),
  
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

#### Social Media Leads
```sql
CREATE TABLE social_leads (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  lead_id UUID NOT NULL REFERENCES leads(id) ON DELETE CASCADE,
  
  platform VARCHAR(50) NOT NULL CHECK (platform IN ('linkedin', 'facebook', 'instagram', 'twitter')),
  engagement_type VARCHAR(50),
  social_profile_url VARCHAR(500),
  post_or_ad_id VARCHAR(255),
  campaign_name VARCHAR(255),
  audience_segment VARCHAR(255),
  social_following_size VARCHAR(50),
  
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

## Phase 2: CRM Expansion (Future)

### 4. Users/Team Management
```sql
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) UNIQUE NOT NULL,
  name VARCHAR(255) NOT NULL,
  role VARCHAR(50) DEFAULT 'user' CHECK (role IN ('admin', 'manager', 'user')),
  
  -- Auth (if not using Supabase Auth)
  password_hash VARCHAR(255),
  
  -- Profile
  avatar_url VARCHAR(500),
  timezone VARCHAR(100) DEFAULT 'UTC',
  
  -- Status
  is_active BOOLEAN DEFAULT TRUE,
  last_login_at TIMESTAMP WITH TIME ZONE,
  
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### 5. Clients Table (When leads convert)
```sql
CREATE TABLE clients (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  
  -- Convert from leads
  original_lead_id UUID REFERENCES leads(id),
  
  -- Client info
  name VARCHAR(255) NOT NULL,
  contact_person VARCHAR(255),
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(50),
  company VARCHAR(255),
  
  -- Business details
  industry VARCHAR(100),
  company_size VARCHAR(50),
  website VARCHAR(500),
  
  -- Status
  status VARCHAR(50) DEFAULT 'active' CHECK (status IN ('active', 'inactive', 'prospect')),
  
  -- Financial
  total_revenue DECIMAL(12,2) DEFAULT 0,
  
  -- Tracking
  assigned_to UUID REFERENCES users(id),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  
  -- Additional
  notes TEXT,
  tags TEXT[]
);
```

### 6. Projects Table
```sql
CREATE TABLE projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  client_id UUID NOT NULL REFERENCES clients(id) ON DELETE CASCADE,
  
  title VARCHAR(255) NOT NULL,
  description TEXT,
  
  -- Project details
  status VARCHAR(50) DEFAULT 'discovery' CHECK (status IN ('discovery', 'in_progress', 'review', 'live', 'completed', 'cancelled')),
  project_type VARCHAR(100), -- website, app, branding, etc.
  
  -- Financial
  budget DECIMAL(12,2),
  hourly_rate DECIMAL(8,2),
  total_hours INTEGER DEFAULT 0,
  
  -- Timeline
  start_date DATE,
  estimated_completion DATE,
  actual_completion DATE,
  
  -- Repository
  repo_url VARCHAR(500),
  live_url VARCHAR(500),
  staging_url VARCHAR(500),
  
  -- Team
  assigned_to UUID REFERENCES users(id),
  team_members UUID[], -- Array of user IDs
  
  -- Tracking
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  
  -- Additional
  notes TEXT,
  tags TEXT[]
);
```

### 7. Tasks Table
```sql
CREATE TABLE tasks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  
  -- Relationships
  client_id UUID REFERENCES clients(id),
  project_id UUID REFERENCES projects(id),
  lead_id UUID REFERENCES leads(id), -- Tasks can be for leads too
  
  -- Task details
  title VARCHAR(255) NOT NULL,
  description TEXT,
  
  -- Status & Priority
  status VARCHAR(50) DEFAULT 'pending' CHECK (status IN ('pending', 'in_progress', 'completed', 'cancelled')),
  priority VARCHAR(20) DEFAULT 'medium' CHECK (priority IN ('low', 'medium', 'high', 'urgent')),
  
  -- Scheduling
  due_date TIMESTAMP WITH TIME ZONE,
  reminder_date TIMESTAMP WITH TIME ZONE,
  estimated_hours INTEGER,
  actual_hours INTEGER,
  
  -- Assignment
  assigned_to UUID REFERENCES users(id),
  created_by UUID REFERENCES users(id),
  
  -- Tracking
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  completed_at TIMESTAMP WITH TIME ZONE,
  
  -- Additional
  attachments TEXT[], -- URLs to files
  tags TEXT[]
);
```

## Phase 3: Advanced Features (Later)

### 8. Email Campaigns (n8n Integration)
```sql
CREATE TABLE email_campaigns (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  
  name VARCHAR(255) NOT NULL,
  subject VARCHAR(255) NOT NULL,
  content TEXT NOT NULL,
  
  -- Campaign settings
  campaign_type VARCHAR(50) CHECK (campaign_type IN ('cold_outreach', 'follow_up', 'newsletter', 'nurture')),
  status VARCHAR(50) DEFAULT 'draft' CHECK (status IN ('draft', 'scheduled', 'sending', 'sent', 'paused')),
  
  -- Scheduling
  scheduled_at TIMESTAMP WITH TIME ZONE,
  sent_at TIMESTAMP WITH TIME ZONE,
  
  -- Targeting
  target_criteria JSONB, -- Flexible lead filtering
  
  -- Stats
  total_sent INTEGER DEFAULT 0,
  total_opened INTEGER DEFAULT 0,
  total_clicked INTEGER DEFAULT 0,
  total_replied INTEGER DEFAULT 0,
  
  -- n8n integration
  n8n_workflow_id VARCHAR(255),
  
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE email_sends (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  campaign_id UUID NOT NULL REFERENCES email_campaigns(id) ON DELETE CASCADE,
  lead_id UUID NOT NULL REFERENCES leads(id) ON DELETE CASCADE,
  
  -- Send status
  status VARCHAR(50) DEFAULT 'pending' CHECK (status IN ('pending', 'sent', 'delivered', 'opened', 'clicked', 'replied', 'bounced', 'failed')),
  
  -- Tracking
  sent_at TIMESTAMP WITH TIME ZONE,
  delivered_at TIMESTAMP WITH TIME ZONE,
  opened_at TIMESTAMP WITH TIME ZONE,
  clicked_at TIMESTAMP WITH TIME ZONE,
  replied_at TIMESTAMP WITH TIME ZONE,
  
  -- Email provider data
  provider_message_id VARCHAR(255),
  provider_data JSONB,
  
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

## Row Level Security (RLS) for Multi-tenancy

```sql
-- Enable RLS on all tables
ALTER TABLE leads ENABLE ROW LEVEL SECURITY;
ALTER TABLE lead_activities ENABLE ROW LEVEL SECURITY;
-- ... etc for all tables

-- Example policy for leads (assuming user_id in JWT)
CREATE POLICY "Users can only access their assigned leads" ON leads
  FOR ALL USING (assigned_to = auth.uid() OR auth.uid() IN (
    SELECT id FROM users WHERE role IN ('admin', 'manager')
  ));
```

## Triggers for Automation

```sql
-- Update updated_at timestamp automatically
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_leads_updated_at 
  BEFORE UPDATE ON leads 
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Auto-create activity when lead status changes
CREATE OR REPLACE FUNCTION log_lead_status_change()
RETURNS TRIGGER AS $$
BEGIN
    IF OLD.status != NEW.status THEN
        INSERT INTO lead_activities (lead_id, activity_type, title, description, created_at)
        VALUES (
            NEW.id,
            'status_change',
            'Status changed from ' || OLD.status || ' to ' || NEW.status,
            'Automatic status change log',
            NOW()
        );
    END IF;
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER log_lead_status_changes
  AFTER UPDATE ON leads
  FOR EACH ROW EXECUTE FUNCTION log_lead_status_change();
```

## Integration Points

### n8n Webhooks
- Lead creation webhook: `POST /api/webhooks/lead-created`
- Lead status change: `POST /api/webhooks/lead-status-changed`
- Website form submission: `POST /api/webhooks/website-form`

### API Endpoints Structure
```
/api/leads
  GET    /           - List leads with filtering
  POST   /           - Create new lead
  GET    /:id        - Get single lead
  PUT    /:id        - Update lead
  DELETE /:id        - Delete lead
  
  POST   /:id/activities  - Add activity to lead
  GET    /:id/activities  - Get lead activities
  
/api/webhooks
  POST   /website-form    - Handle website form submissions
  POST   /ai-bot-conversation - Handle AI bot conversations
```

## Migration Strategy

1. **Start with leads table** - Core functionality
2. **Add lead_activities** - Track interactions
3. **Add source-specific tables** - As needed for rich data
4. **Expand to clients/projects** - When converting leads
5. **Add automation tables** - For email campaigns

This schema is designed to:
- ✅ Start simple with just leads
- ✅ Scale to full CRM naturally
- ✅ Support your n8n integration
- ✅ Handle all your current UI requirements
- ✅ Be flexible with JSONB for future needs
- ✅ Support multi-user/team scenarios
