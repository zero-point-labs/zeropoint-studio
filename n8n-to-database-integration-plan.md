# n8n to Database Integration Plan

## 🎯 Current Status
- ✅ n8n running on VPS (91.108.113.61:5678)
- ✅ Website contact form → n8n webhook working
- ✅ Database schema designed for Supabase
- ✅ Supabase client configured in codebase
- ❌ Database not created yet
- ❌ n8n not connected to database

## 🚀 Plan Options (Choose Your Path)

### Option A: Quick Demo with JSON File Storage 
**⏱️ Time: 15 minutes | 💰 Cost: Free | 🔧 Complexity: Simple**

**What we'll do:**
1. Modify n8n workflow to save form data to JSON files on VPS
2. Create a simple API endpoint to read the JSON data
3. Display leads in your admin dashboard

**Pros:**
- See it working immediately
- No database setup needed
- Perfect for testing the flow

**Cons:**
- Not scalable
- Data stored as files
- No advanced querying

---

### Option B: SQLite Database (Local File)
**⏱️ Time: 30 minutes | 💰 Cost: Free | 🔧 Complexity: Medium**

**What we'll do:**
1. Set up SQLite database on your VPS
2. Create the leads table
3. Connect n8n to SQLite via HTTP Request node
4. Create API endpoints to read from SQLite

**Pros:**
- Real database functionality
- No external dependencies
- Good for development/testing

**Cons:**
- Single file database
- Limited concurrent users
- Harder to backup/scale

---

### Option C: Full Supabase Setup (Recommended)
**⏱️ Time: 45 minutes | 💰 Cost: Free tier available | 🔧 Complexity: Production-ready**

**What we'll do:**
1. Set up Supabase project
2. Create the leads table with full schema
3. Connect n8n to Supabase via API
4. Update your CRM dashboard to show real data

**Pros:**
- Production-ready
- Real-time subscriptions
- Built-in auth & API
- Scalable and reliable

**Cons:**
- Requires external service setup
- More complex initially

---

## 🎯 Recommended Path: Option C (Supabase)

Based on your existing schema and CRM plans, here's the detailed implementation:

### Phase 1: Database Setup (15 mins)

1. **Create Supabase Project**
   ```bash
   # Go to https://supabase.com
   # Create new project
   # Note down: Project URL, anon key, service_role key
   ```

2. **Create Tables**
   ```sql
   -- Execute in Supabase SQL Editor
   CREATE TABLE leads (
     id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
     name VARCHAR(255) NOT NULL,
     email VARCHAR(255) NOT NULL,
     phone VARCHAR(50),
     company VARCHAR(255),
     
     -- Lead categorization  
     source_type VARCHAR(50) NOT NULL DEFAULT 'website',
     source_details JSONB DEFAULT '{}',
     
     -- Lead qualification
     status VARCHAR(50) NOT NULL DEFAULT 'new',
     priority VARCHAR(20) DEFAULT 'medium',
     lead_score INTEGER DEFAULT 0,
     
     -- Tracking
     created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
     updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
     
     -- Additional data
     notes TEXT,
     tags TEXT[] DEFAULT '{}',
     custom_fields JSONB DEFAULT '{}'
   );
   ```

### Phase 2: n8n Integration (15 mins)

1. **Update n8n Workflow**
   - Add HTTP Request node after webhook
   - Configure Supabase API call:
     ```
     URL: https://YOUR-PROJECT.supabase.co/rest/v1/leads
     Method: POST
     Headers: 
       - apikey: YOUR_ANON_KEY
       - Authorization: Bearer YOUR_ANON_KEY
       - Content-Type: application/json
     ```

2. **Map Form Data to Database**
   ```json
   {
     "name": "{{$json.name}}",
     "email": "{{$json.email}}", 
     "source_type": "website",
     "source_details": {
       "form_data": "{{$json}}",
       "project_type": "{{$json.projectType}}",
       "project_details": "{{$json.projectDetails}}"
     },
     "status": "new",
     "priority": "medium"
   }
   ```

### Phase 3: Frontend Integration (15 mins)

1. **Update Environment Variables**
   ```bash
   # Add to .env.local
   NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
   ```

2. **Test Database Connection**
   ```typescript
   // Test in your admin dashboard
   const { data: leads, error } = await supabase
     .from('leads')
     .select('*')
     .order('created_at', { ascending: false })
   ```

### Phase 4: View Leads in Dashboard

Update your existing LeadsManagement component to fetch real data:

```typescript
// In src/components/admin/LeadsManagement.tsx
const [leads, setLeads] = useState([])

useEffect(() => {
  async function fetchLeads() {
    const { data, error } = await supabase
      .from('leads')
      .select('*')
      .order('created_at', { ascending: false })
    
    if (data) setLeads(data)
  }
  
  fetchLeads()
}, [])
```

## 🧪 Testing Flow

1. **Submit form on website** → Data goes to n8n
2. **n8n processes** → Saves to Supabase
3. **Admin dashboard** → Shows real leads
4. **Real-time updates** → New leads appear automatically

## 🎯 Expected Results

After implementation:
- ✅ Contact form submissions automatically become leads
- ✅ View all leads in your admin dashboard  
- ✅ Real-time lead notifications
- ✅ Lead scoring and categorization
- ✅ Full audit trail of all interactions

## 💡 Quick Win Alternative

If you want to see something working in **5 minutes**, I can:

1. **Add a simple HTTP Request node** in n8n that sends data to a webhook.site URL
2. **Show you the data flowing through** in real-time
3. **Then upgrade to database** once you see it working

## 🤔 What's Your Preference?

**Choose your path:**
- 🚀 **"Show me the quick demo"** → Option A (JSON files)
- 🔨 **"Let's build it properly"** → Option C (Supabase) 
- 🧪 **"Let me see it working first"** → Quick webhook.site demo

**Which option appeals to you most?** I can start implementing immediately!
