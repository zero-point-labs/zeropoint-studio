# 🚀 Supabase Setup Guide for Lead Migration

This guide will help you set up Supabase to replace the JSON file system for lead management.

## 📋 Prerequisites

- A Supabase account (free tier available)
- Access to your n8n workflow
- Basic understanding of SQL

## 🎯 Step 1: Create Supabase Project

1. **Go to Supabase**
   - Visit https://supabase.com
   - Sign up or log in to your account

2. **Create New Project**
   - Click "New Project"
   - Choose your organization
   - Enter project details:
     - **Name**: `zeropoint-leads` (or your preferred name)
     - **Database Password**: Generate a strong password and save it
     - **Region**: Choose closest to your users
   - Click "Create new project"

3. **Wait for Setup**
   - Project creation takes 2-3 minutes
   - You'll see a dashboard when ready

## 🗄️ Step 2: Create Database Schema

1. **Open SQL Editor**
   - In your Supabase dashboard, go to "SQL Editor"
   - Click "New query"

2. **Run the Lead Table Creation Script**
   ```sql
   -- Create the leads table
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

   -- Create indexes for better performance
   CREATE INDEX idx_leads_email ON leads(email);
   CREATE INDEX idx_leads_status ON leads(status);
   CREATE INDEX idx_leads_source_type ON leads(source_type);
   CREATE INDEX idx_leads_created_at ON leads(created_at);
   CREATE INDEX idx_leads_priority ON leads(priority);

   -- Create updated_at trigger
   CREATE OR REPLACE FUNCTION update_updated_at_column()
   RETURNS TRIGGER AS $$
   BEGIN
       NEW.updated_at = NOW();
       RETURN NEW;
   END;
   $$ language 'plpgsql';

   CREATE TRIGGER update_leads_updated_at BEFORE UPDATE
       ON leads FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
   ```

3. **Create Lead Activities Table (Optional but Recommended)**
   ```sql
   -- Create lead activities table for tracking interactions
   CREATE TABLE lead_activities (
     id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
     lead_id UUID REFERENCES leads(id) ON DELETE CASCADE,
     activity_type VARCHAR(50) NOT NULL,
     title VARCHAR(255) NOT NULL,
     description TEXT,
     metadata JSONB DEFAULT '{}',
     scheduled_at TIMESTAMP WITH TIME ZONE,
     completed_at TIMESTAMP WITH TIME ZONE,
     is_completed BOOLEAN DEFAULT FALSE,
     created_by UUID,
     created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
     updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
   );

   CREATE INDEX idx_lead_activities_lead_id ON lead_activities(lead_id);
   CREATE INDEX idx_lead_activities_type ON lead_activities(activity_type);
   CREATE INDEX idx_lead_activities_created_at ON lead_activities(created_at);

   CREATE TRIGGER update_lead_activities_updated_at BEFORE UPDATE
       ON lead_activities FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
   ```

4. **Set Up Row Level Security (Optional)**
   ```sql
   -- Enable RLS for security
   ALTER TABLE leads ENABLE ROW LEVEL SECURITY;
   ALTER TABLE lead_activities ENABLE ROW LEVEL SECURITY;

   -- Create policies (adjust based on your auth needs)
   CREATE POLICY "Enable all operations for service role" ON leads
     FOR ALL USING (auth.role() = 'service_role');

   CREATE POLICY "Enable all operations for service role" ON lead_activities
     FOR ALL USING (auth.role() = 'service_role');
   ```

## 🔑 Step 3: Get API Keys

1. **Go to Project Settings**
   - Click the gear icon (⚙️) in the sidebar
   - Go to "API" section

2. **Copy Your Keys**
   - **Project URL**: `https://your-project-ref.supabase.co`
   - **Anon Public Key**: `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...`
   - **Service Role Key**: `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...` (keep this secret!)

3. **Save These Values**
   - You'll need them for environment variables
   - Store them securely

## 🔧 Step 4: Update Environment Variables

1. **Create `.env.local` file** (if it doesn't exist)
   ```bash
   cp env.example .env.local
   ```

2. **Update with your Supabase values**
   ```env
   # Replace with your actual Supabase values
   NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-public-key-here
   SUPABASE_SERVICE_ROLE_KEY=your-service-role-secret-key-here
   ```

## 🔄 Step 5: Update n8n Workflow

1. **Open your n8n workflow**
   - Go to your n8n instance (91.108.113.61:5678)
   - Open the contact form workflow

2. **Replace the "Save Lead to JSON File" node**

   **Option A: Use HTTP Request Node (Recommended)**
   - Add an "HTTP Request" node
   - Configure it as follows:
     - **Method**: POST
     - **URL**: `https://your-project-ref.supabase.co/rest/v1/leads`
     - **Headers**:
       ```json
       {
         "apikey": "your-service-role-key",
         "Authorization": "Bearer your-service-role-key",
         "Content-Type": "application/json",
         "Prefer": "return=minimal"
       }
       ```
     - **Body**: Use this JSON structure:
       ```json
       {
         "name": "{{ $json.name }}",
         "email": "{{ $json.email }}",
         "phone": "{{ $json.phone }}",
         "company": "{{ $json.company }}",
         "source_type": "website",
         "source_details": {
           "projectType": "{{ $json.projectType }}",
           "projectDetails": "{{ $json.projectDetails }}",
           "userAgent": "{{ $json.userAgent }}",
           "timestamp": "{{ $json.timestamp }}"
         },
         "status": "new",
         "priority": "medium",
         "lead_score": 0
       }
       ```

   **Option B: Use Supabase Node (if available)**
   - Add a "Supabase" node
   - Configure with your project URL and service role key
   - Set operation to "Insert"
   - Map the fields accordingly

3. **Test the workflow**
   - Send a test form submission
   - Check if data appears in your Supabase dashboard

## 🖥️ Step 6: Update Frontend Components

The frontend components are already prepared! Just update your leads page:

1. **Update the leads page** (`src/app/admin/leads/page.tsx`)
   ```typescript
   import React from "react";
   import { LeadsManagement } from "@/components/admin/LeadsManagement";
   import { JsonLeadsViewer } from "@/components/admin/JsonLeadsViewer";
   import { SupabaseLeadsViewer } from "@/components/admin/SupabaseLeadsViewer"; // New component
   import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
   import { Database, Users, Cloud } from "lucide-react";

   export default function LeadsPage() {
     return (
       <div className="space-y-6">
         <div className="flex items-center justify-between">
           <h1 className="text-3xl font-bold text-white">Leads Management</h1>
         </div>
         
         <Tabs defaultValue="supabase-leads" className="w-full"> {/* Changed default */}
           <TabsList className="grid w-full grid-cols-3 bg-gray-900/50 border-gray-700/50">
             <TabsTrigger 
               value="supabase-leads" 
               className="data-[state=active]:bg-blue-600 data-[state=active]:text-white text-gray-400"
             >
               <Cloud className="w-4 h-4 mr-2" />
               Supabase Leads
             </TabsTrigger>
             <TabsTrigger 
               value="json-leads" 
               className="data-[state=active]:bg-blue-600 data-[state=active]:text-white text-gray-400"
             >
               <Database className="w-4 h-4 mr-2" />
               JSON Leads (Legacy)
             </TabsTrigger>
             <TabsTrigger 
               value="leads-management" 
               className="data-[state=active]:bg-blue-600 data-[state=active]:text-white text-gray-400"
             >
               <Users className="w-4 h-4 mr-2" />
               Leads Management
             </TabsTrigger>
           </TabsList>
           
           <TabsContent value="supabase-leads" className="mt-6">
             <SupabaseLeadsViewer />
           </TabsContent>
           
           <TabsContent value="json-leads" className="mt-6">
             <JsonLeadsViewer />
           </TabsContent>
           
           <TabsContent value="leads-management" className="mt-6">
             <LeadsManagement />
           </TabsContent>
         </Tabs>
       </div>
     );
   }
   ```

## ✅ Step 7: Test Everything

1. **Test the database connection**
   - Start your development server: `npm run dev`
   - Go to `/admin/leads`
   - Check if the Supabase tab loads without errors

2. **Test form submissions**
   - Submit a test form from your website
   - Check if it appears in both:
     - Supabase dashboard (Database > leads table)
     - Your admin panel (Supabase Leads tab)

3. **Test real-time updates**
   - Keep the admin panel open
   - Submit another form
   - The new lead should appear instantly (no refresh needed)

## 🎉 Step 8: Migration Complete!

Once everything is working:

1. **Switch the default tab** to Supabase Leads
2. **Monitor both systems** for a few days to ensure reliability
3. **Remove JSON system** when confident:
   - Remove the JSON leads tab
   - Clean up old components
   - Remove VPS server dependencies

## 🔍 Troubleshooting

**Common Issues:**

1. **"Invalid API key" error**
   - Double-check your environment variables
   - Make sure you're using the service role key for n8n
   - Restart your development server after changing .env.local

2. **CORS errors**
   - Supabase should handle CORS automatically
   - Check if your domain is in the allowed origins (Project Settings > API)

3. **RLS policy errors**
   - If you enabled RLS, make sure your policies allow the operations
   - For development, you can disable RLS temporarily

4. **Real-time not working**
   - Check browser console for WebSocket errors
   - Ensure your Supabase project has real-time enabled

## 📊 Benefits You'll See

- ✅ **Instant lead updates** - No more 30-second refresh delays
- ✅ **Reliable storage** - No more file permission issues
- ✅ **Interactive management** - Update status/priority directly
- ✅ **Better performance** - Database queries vs file system
- ✅ **Scalability** - Handle thousands of leads
- ✅ **Professional setup** - Production-ready infrastructure

## 📞 Need Help?

If you encounter any issues:
1. Check the Supabase logs in your dashboard
2. Check browser console for errors
3. Verify all environment variables are correct
4. Test API endpoints directly in the Supabase API docs

---

**Ready to migrate? Follow these steps and you'll have a much more robust lead management system! 🚀**
