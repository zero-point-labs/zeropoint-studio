# Zeropoint Studio CRM - Setup Guide

## Quick Start (MVP - Leads Management)

This guide will help you get the leads management system functional as a starting point. You can expand to the full CRM later.

### Phase 1: Supabase Database Setup (30 minutes)

#### 1. Create Supabase Project
1. Go to [supabase.com](https://supabase.com) and create an account
2. Create a new project
3. Wait for the project to be ready (2-3 minutes)
4. Go to Settings > API to get your keys

#### 2. Set Up Environment Variables
```bash
# Copy the example file
cp env.example .env.local

# Edit .env.local with your Supabase credentials
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
```

#### 3. Create Database Tables
In your Supabase dashboard, go to SQL Editor and run this script:

```sql
-- Create leads table
CREATE TABLE leads (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(50),
  company VARCHAR(255),
  title VARCHAR(255),
  
  -- Lead categorization
  source_type VARCHAR(50) NOT NULL CHECK (source_type IN ('ai_bot', 'website', 'social', 'custom', 'cold_outreach')),
  source_details JSONB DEFAULT '{}',
  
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
  assigned_to UUID,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  last_contact_at TIMESTAMP WITH TIME ZONE,
  
  -- Additional data
  notes TEXT,
  tags TEXT[] DEFAULT '{}',
  custom_fields JSONB DEFAULT '{}'
);

-- Create lead activities table
CREATE TABLE lead_activities (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  lead_id UUID NOT NULL REFERENCES leads(id) ON DELETE CASCADE,
  
  activity_type VARCHAR(50) NOT NULL CHECK (activity_type IN ('email', 'call', 'meeting', 'note', 'status_change', 'follow_up')),
  title VARCHAR(255) NOT NULL,
  description TEXT,
  
  -- Activity metadata
  metadata JSONB DEFAULT '{}',
  
  -- Scheduling (for follow-ups)
  scheduled_at TIMESTAMP WITH TIME ZONE,
  completed_at TIMESTAMP WITH TIME ZONE,
  is_completed BOOLEAN DEFAULT FALSE,
  
  -- Tracking
  created_by UUID,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create website submissions table
CREATE TABLE website_submissions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  lead_id UUID NOT NULL REFERENCES leads(id) ON DELETE CASCADE,
  
  form_page_source VARCHAR(255),
  services_interested TEXT[] DEFAULT '{}',
  current_website_url VARCHAR(500),
  project_timeline VARCHAR(100),
  how_heard_about_us VARCHAR(255),
  inquiry_message TEXT,
  
  -- Form metadata
  ip_address VARCHAR(45),
  user_agent TEXT,
  referrer VARCHAR(500),
  
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create AI bot conversations table
CREATE TABLE ai_bot_conversations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  lead_id UUID NOT NULL REFERENCES leads(id) ON DELETE CASCADE,
  
  conversation_summary TEXT,
  detected_intent TEXT[] DEFAULT '{}',
  pain_points TEXT[] DEFAULT '{}',
  ai_lead_score INTEGER CHECK (ai_lead_score >= 1 AND ai_lead_score <= 10),
  
  -- Raw conversation data
  conversation_data JSONB DEFAULT '{}',
  
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create social leads table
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

-- Create indexes for performance
CREATE INDEX idx_leads_email ON leads(email);
CREATE INDEX idx_leads_status ON leads(status);
CREATE INDEX idx_leads_source_type ON leads(source_type);
CREATE INDEX idx_leads_created_at ON leads(created_at);
CREATE INDEX idx_lead_activities_lead_id ON lead_activities(lead_id);
CREATE INDEX idx_lead_activities_type ON lead_activities(activity_type);
CREATE INDEX idx_lead_activities_scheduled ON lead_activities(scheduled_at);

-- Create trigger to update updated_at timestamp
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

CREATE TRIGGER update_lead_activities_updated_at 
  BEFORE UPDATE ON lead_activities 
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Create trigger to log status changes
CREATE OR REPLACE FUNCTION log_lead_status_change()
RETURNS TRIGGER AS $$
BEGIN
    IF OLD.status != NEW.status THEN
        INSERT INTO lead_activities (lead_id, activity_type, title, description, is_completed, created_at)
        VALUES (
            NEW.id,
            'status_change',
            'Status changed from ' || OLD.status || ' to ' || NEW.status,
            'Automatic status change log',
            true,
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

#### 4. Add Sample Data (Optional)
```sql
-- Insert sample leads for testing
INSERT INTO leads (name, email, phone, company, source_type, status, priority, notes, tags) VALUES
('John Smith', 'john.smith@example.com', '+1-555-0123', 'TechCorp Inc', 'website', 'new', 'medium', 'Interested in website redesign', ARRAY['website-form']),
('Sarah Johnson', 'sarah@startup.co', '+1-555-0124', 'StartupCo', 'ai_bot', 'qualified', 'high', 'High-value lead from AI bot', ARRAY['ai-bot', 'high-value']),
('Mike Wilson', 'mike@consulting.com', '+1-555-0125', 'Wilson Consulting', 'custom', 'contacted', 'medium', 'Met at conference', ARRAY['conference', 'networking']);
```

### Phase 2: Test the Application (15 minutes)

#### 1. Start the Development Server
```bash
npm run dev
```

#### 2. Access the Admin Dashboard
- Go to `http://localhost:3000/admin`
- Navigate to the Leads section
- You should see your sample data (if you added it)

#### 3. Test Lead Creation
- Go to the "Custom" tab in leads management
- Click "Add Custom Lead"
- Fill out the form and submit
- Verify the lead appears in the table

#### 4. Test API Endpoints
```bash
# Test getting leads
curl http://localhost:3000/api/leads

# Test creating a lead
curl -X POST http://localhost:3000/api/leads \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test Lead",
    "email": "test@example.com",
    "source_type": "custom",
    "status": "new"
  }'

# Test lead stats
curl http://localhost:3000/api/leads/stats
```

### Phase 3: Website Contact Form Integration (30 minutes)

#### 1. Create a Simple Contact Form
Create a basic contact form on your website that posts to `/api/webhooks/website-form`:

```html
<!-- Example contact form -->
<form id="contactForm" action="https://yourapp.com/api/webhooks/website-form" method="POST">
  <input type="text" name="name" placeholder="Full Name" required>
  <input type="email" name="email" placeholder="Email" required>
  <input type="tel" name="phone" placeholder="Phone">
  <input type="text" name="company" placeholder="Company">
  <textarea name="message" placeholder="Your message"></textarea>
  <input type="hidden" name="form_page" value="contact">
  <button type="submit">Send Message</button>
</form>

<script>
document.getElementById('contactForm').addEventListener('submit', async function(e) {
  e.preventDefault();
  
  const formData = new FormData(this);
  const data = Object.fromEntries(formData);
  
  try {
    const response = await fetch('/api/webhooks/website-form', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    
    if (response.ok) {
      alert('Thank you! We\'ll be in touch soon.');
      this.reset();
    } else {
      alert('Sorry, there was an error. Please try again.');
    }
  } catch (error) {
    alert('Sorry, there was an error. Please try again.');
  }
});
</script>
```

#### 2. Test the Form
- Submit the form with test data
- Check your admin dashboard to see the new lead
- Verify it appears in the "Website" tab

### Phase 4: Set Up Basic Email Notifications (Optional - 15 minutes)

Add email notification when leads are created by updating your `.env.local`:

```bash
# Add Mailgun credentials (or use another email service)
MAILGUN_API_KEY=your-mailgun-api-key
MAILGUN_DOMAIN=your-mailgun-domain
```

## Next Steps: VPS & n8n Setup

Once your basic leads system is working locally, you can:

1. **Deploy to Vercel/Netlify**: Deploy your Next.js app
2. **Set up VPS**: Follow the infrastructure plan to set up your VPS with n8n
3. **Create n8n workflows**: Set up automation for lead processing
4. **Connect everything**: Link your website, n8n, and CRM

## Troubleshooting

### Common Issues

#### 1. Supabase Connection Error
- Check your environment variables are correct
- Ensure your Supabase project is active
- Verify the API keys are not expired

#### 2. Database Permission Error
- Make sure you're using the service role key for server-side operations
- Check that RLS (Row Level Security) is properly configured

#### 3. API Route Not Working
- Check the console for errors
- Verify the API route file is in the correct location
- Test with curl to isolate frontend vs backend issues

#### 4. CORS Issues
- Make sure your website domain is added to Supabase allowed origins
- Check that your API routes are returning proper CORS headers

### Getting Help

1. Check the console logs for detailed error messages
2. Test API endpoints with curl or Postman
3. Verify database tables exist and have correct structure
4. Check Supabase dashboard for database logs

## Success Metrics

After setup, you should be able to:

✅ View leads in the admin dashboard  
✅ Create new leads manually  
✅ Receive leads from website forms  
✅ Update lead status and priority  
✅ View lead activities and history  
✅ See lead statistics  

## What's Next?

Once this MVP is working:

1. **Set up VPS infrastructure** (Week 2)
2. **Configure n8n workflows** (Week 3)
3. **Add email automation** (Week 4)
4. **Expand to full CRM** (Month 2+)

You now have a solid foundation that can grow into a complete CRM system!
