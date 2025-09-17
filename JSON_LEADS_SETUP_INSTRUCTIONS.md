# JSON Leads Setup Instructions

## 🎯 Overview
This setup allows your contact form submissions to flow through n8n and be stored as JSON files on your VPS, then displayed in your admin dashboard.

**Flow:** Website Form → n8n Webhook → JSON File Storage → Admin Dashboard

## 🚀 Setup Steps

### 1. Setup VPS File Storage

SSH into your VPS and create the leads directory:

```bash
ssh root@91.108.113.61
mkdir -p /var/www/leads
chmod 755 /var/www/leads
```

### 2. Upload and Start the Leads API Server

Upload the `vps-leads-server.js` file to your VPS:

```bash
# On your VPS
cd ~
# Upload the vps-leads-server.js file here

# Install Node.js if not already installed
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Start the leads API server
node vps-leads-server.js
```

The server will run on port 3001 and provide these endpoints:
- `GET http://91.108.113.61:3001/leads` - Get all leads
- `GET http://91.108.113.61:3001/health` - Health check  
- `GET http://91.108.113.61:3001/stats` - Get statistics

### 3. Update n8n Workflow

1. **Open n8n:** `http://91.108.113.61:5678`
2. **Edit your existing contact form workflow**
3. **Add a "Write Binary File" node** after your webhook node
4. **Configure the Write Binary File node:**

**Settings:**
- **File Name:** `lead_{{ DateTime.now().toFormat('yyyy-MM-dd_HH-mm-ss') }}_{{ $json.email.replace('@', '_at_').replace('.', '_') }}.json`
- **File Path:** `/var/www/leads/`
- **Data (JSON):**

```json
{
  "id": "{{ $json.timestamp.replace(/[^0-9]/g, '') }}{{ Math.floor(Math.random() * 1000) }}",
  "name": "{{ $json.name }}",
  "email": "{{ $json.email }}",
  "source_type": "website",
  "source_details": {
    "projectType": "{{ $json.projectType }}",
    "projectDetails": "{{ $json.projectDetails }}",
    "userAgent": "{{ $json.userAgent }}",
    "timestamp": "{{ $json.timestamp }}"
  },
  "status": "new",
  "priority": "medium",
  "lead_score": 0,
  "created_at": "{{ DateTime.now().toISO() }}",
  "updated_at": "{{ DateTime.now().toISO() }}",
  "tags": ["website-form"],
  "notes": "Lead from website contact form"
}
```

5. **Connect the nodes:** Webhook → Write Binary File → Respond to Webhook
6. **Save and Activate** the workflow

### 4. Add JSON Leads Viewer to Admin Dashboard

Add the JsonLeadsViewer component to your admin dashboard:

```typescript
// In your admin dashboard page (e.g., src/app/admin/page.tsx)
import { JsonLeadsViewer } from '@/components/admin/JsonLeadsViewer'

// Add this to your dashboard:
<JsonLeadsViewer />
```

### 5. Open Firewall Port (if needed)

```bash
# On your VPS
sudo ufw allow 3001/tcp
```

## 🧪 Testing the Complete Flow

### Test 1: Submit a Contact Form

1. Go to your website
2. Fill out and submit the contact form
3. Check that the form submission was successful

### Test 2: Verify n8n Processing

1. Open n8n: `http://91.108.113.61:5678`
2. Check the workflow executions
3. Verify the workflow ran successfully

### Test 3: Check JSON File Creation

```bash
# SSH into VPS
ssh root@91.108.113.61
ls -la /var/www/leads/
cat /var/www/leads/lead_*.json
```

You should see JSON files with your form data.

### Test 4: Test API Server

```bash
# Test the leads API
curl http://91.108.113.61:3001/health
curl http://91.108.113.61:3001/leads
curl http://91.108.113.61:3001/stats
```

### Test 5: Check Admin Dashboard

1. Go to your admin dashboard
2. Navigate to the leads section
3. You should see your form submissions displayed as leads

## 📊 Expected Results

After a successful form submission, you should see:

1. ✅ **n8n execution** - Workflow runs successfully
2. ✅ **JSON file created** - File appears in `/var/www/leads/`
3. ✅ **API responds** - Leads API returns the data
4. ✅ **Dashboard shows lead** - Lead appears in admin dashboard

## 🔧 Troubleshooting

### n8n Not Creating Files

**Check:**
- n8n workflow is active
- Write Binary File node is configured correctly
- Directory permissions: `chmod 755 /var/www/leads`

### API Server Not Working

**Check:**
- Server is running: `ps aux | grep node`
- Port is open: `sudo ufw status`
- Test directly: `curl http://91.108.113.61:3001/health`

### Dashboard Not Showing Data

**Check:**
- API server is running
- Browser console for errors
- Network tab for failed requests

### Common Issues

1. **Permission Denied**: Run `chmod 755 /var/www/leads`
2. **Port Blocked**: Run `sudo ufw allow 3001/tcp`
3. **Node.js Not Installed**: Install Node.js 18+
4. **CORS Issues**: The API server includes CORS headers

## 🚀 Running in Production

To run the API server permanently:

```bash
# Install PM2 for process management
npm install -g pm2

# Start the server with PM2
pm2 start vps-leads-server.js --name "leads-api"

# Save PM2 configuration
pm2 save
pm2 startup
```

## 📈 Monitoring

Monitor your lead flow:

```bash
# Check API server logs
pm2 logs leads-api

# Check file count
ls /var/www/leads/ | wc -l

# Check recent files
ls -lt /var/www/leads/ | head -5
```

## 🎉 Success Indicators

When everything is working:
- ✅ Contact form submissions create JSON files
- ✅ API server serves lead data
- ✅ Admin dashboard displays leads in real-time
- ✅ Stats show accurate counts
- ✅ New leads appear within 30 seconds

## 🔄 Next Steps

Once this is working, you can:
1. **Add lead scoring** based on project type
2. **Implement lead status updates** 
3. **Add email notifications** for new leads
4. **Export to CSV** functionality
5. **Upgrade to database storage** (Supabase)

Your JSON-based lead management system is now ready! 🎉
