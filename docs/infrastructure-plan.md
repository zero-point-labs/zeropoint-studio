# Infrastructure & Integration Plan - Zeropoint Studio

## Overview
Complete plan for hosting infrastructure, n8n automation, and integrations to make your CRM functional and scalable.

## Phase 1: VPS Setup & Docker Infrastructure

### VPS Requirements
**Recommended Specs (Start with this, scale up as needed):**
- **CPU:** 2-4 vCPUs
- **RAM:** 4-8 GB
- **Storage:** 50-100 GB SSD
- **OS:** Ubuntu 22.04 LTS
- **Provider Options:** DigitalOcean ($24/month), Linode ($24/month), Vultr ($24/month)

### Docker Infrastructure Setup

#### 1. Docker Compose Configuration
```yaml
# docker-compose.yml
version: '3.8'

services:
  # n8n - Automation Platform
  n8n:
    image: docker.n8n.io/n8nio/n8n:latest
    restart: unless-stopped
    ports:
      - "5678:5678"
    environment:
      - GENERIC_TIMEZONE=UTC
      - N8N_BASIC_AUTH_ACTIVE=true
      - N8N_BASIC_AUTH_USER=${N8N_USER}
      - N8N_BASIC_AUTH_PASSWORD=${N8N_PASSWORD}
      - N8N_HOST=${N8N_HOST}
      - N8N_PROTOCOL=https
      - N8N_PORT=5678
      - WEBHOOK_URL=https://${N8N_HOST}
      - N8N_ENCRYPTION_KEY=${N8N_ENCRYPTION_KEY}
    volumes:
      - n8n_data:/home/node/.n8n
      - /var/run/docker.sock:/var/run/docker.sock
    networks:
      - zeropoint-network
    labels:
      - "traefik.enable=true"
      - "traefik.http.routers.n8n.rule=Host(\`${N8N_HOST}\`)"
      - "traefik.http.routers.n8n.tls=true"
      - "traefik.http.routers.n8n.tls.certresolver=letsencrypt"

  # Traefik - Reverse Proxy & SSL
  traefik:
    image: traefik:v3.0
    restart: unless-stopped
    ports:
      - "80:80"
      - "443:443"
      - "8080:8080" # Dashboard
    command:
      - --api.dashboard=true
      - --providers.docker=true
      - --providers.docker.exposedbydefault=false
      - --entrypoints.web.address=:80
      - --entrypoints.websecure.address=:443
      - --certificatesresolvers.letsencrypt.acme.tlschallenge=true
      - --certificatesresolvers.letsencrypt.acme.email=${ACME_EMAIL}
      - --certificatesresolvers.letsencallenge.acme.storage=/letsencrypt/acme.json
    volumes:
      - /var/run/docker.sock:/var/run/docker.sock:ro
      - letsencrypt_data:/letsencrypt
    networks:
      - zeropoint-network
    labels:
      - "traefik.enable=true"
      - "traefik.http.routers.traefik.rule=Host(\`traefik.${DOMAIN}\`)"
      - "traefik.http.routers.traefik.tls=true"
      - "traefik.http.routers.traefik.tls.certresolver=letsencrypt"
      - "traefik.http.routers.traefik.service=api@internal"

  # Redis - For caching and sessions
  redis:
    image: redis:7-alpine
    restart: unless-stopped
    ports:
      - "6379:6379"
    volumes:
      - redis_data:/data
    networks:
      - zeropoint-network
    command: redis-server --requirepass ${REDIS_PASSWORD}

  # PostgreSQL - Local database (optional, if not using Supabase)
  postgres:
    image: postgres:15
    restart: unless-stopped
    environment:
      - POSTGRES_DB=${POSTGRES_DB}
      - POSTGRES_USER=${POSTGRES_USER}
      - POSTGRES_PASSWORD=${POSTGRES_PASSWORD}
    volumes:
      - postgres_data:/var/lib/postgresql/data
    ports:
      - "5432:5432"
    networks:
      - zeropoint-network

  # Watchtower - Auto-updates
  watchtower:
    image: containrrr/watchtower
    restart: unless-stopped
    volumes:
      - /var/run/docker.sock:/var/run/docker.sock
    command: --interval 30 --cleanup
    networks:
      - zeropoint-network

volumes:
  n8n_data:
  letsencrypt_data:
  redis_data:
  postgres_data:

networks:
  zeropoint-network:
    driver: bridge
```

#### 2. Environment Configuration
```bash
# .env file
DOMAIN=yourdomain.com
N8N_HOST=n8n.yourdomain.com
N8N_USER=admin
N8N_PASSWORD=your-secure-password
N8N_ENCRYPTION_KEY=your-32-char-encryption-key
ACME_EMAIL=your-email@domain.com

# Database (if using local PostgreSQL)
POSTGRES_DB=zeropoint
POSTGRES_USER=zeropoint
POSTGRES_PASSWORD=your-db-password

# Redis
REDIS_PASSWORD=your-redis-password

# Supabase (recommended)
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
```

### VPS Setup Script
```bash
#!/bin/bash
# setup-vps.sh

# Update system
apt update && apt upgrade -y

# Install Docker
curl -fsSL https://get.docker.com -o get-docker.sh
sh get-docker.sh
usermod -aG docker $USER

# Install Docker Compose
curl -L "https://github.com/docker/compose/releases/download/v2.23.0/docker-compose-$(uname -s)-$(uname -m)" -o /usr/local/bin/docker-compose
chmod +x /usr/local/bin/docker-compose

# Setup firewall
ufw allow 22/tcp
ufw allow 80/tcp
ufw allow 443/tcp
ufw --force enable

# Create project directory
mkdir -p /opt/zeropoint
cd /opt/zeropoint

# Download docker-compose.yml and .env
# (You'll upload these files)

# Start services
docker-compose up -d

echo "Setup complete! Access n8n at https://n8n.yourdomain.com"
```

## Phase 2: n8n Workflows for Lead Management

### Core Workflows to Create

#### 1. Website Contact Form Handler
```json
{
  "name": "Website Contact Form Handler",
  "nodes": [
    {
      "name": "Webhook",
      "type": "n8n-nodes-base.webhook",
      "parameters": {
        "path": "website-contact",
        "httpMethod": "POST"
      }
    },
    {
      "name": "Validate Data",
      "type": "n8n-nodes-base.function",
      "parameters": {
        "functionCode": "// Validate required fields\nconst data = $input.first().json;\n\nif (!data.name || !data.email) {\n  throw new Error('Name and email are required');\n}\n\n// Clean and structure data\nreturn [{\n  json: {\n    name: data.name.trim(),\n    email: data.email.toLowerCase().trim(),\n    phone: data.phone || '',\n    company: data.company || '',\n    message: data.message || '',\n    source_type: 'website',\n    source_details: {\n      form_page: data.form_page || 'contact',\n      services_interested: data.services || [],\n      budget_range: data.budget || '',\n      timeline: data.timeline || '',\n      how_heard: data.how_heard || ''\n    },\n    status: 'new',\n    priority: 'medium',\n    created_at: new Date().toISOString()\n  }\n}];"
      }
    },
    {
      "name": "Create Lead in Supabase",
      "type": "n8n-nodes-base.supabase",
      "parameters": {
        "operation": "insert",
        "table": "leads",
        "additionalFields": {
          "name": "={{ $json.name }}",
          "email": "={{ $json.email }}",
          "phone": "={{ $json.phone }}",
          "company": "={{ $json.company }}",
          "source_type": "={{ $json.source_type }}",
          "source_details": "={{ JSON.stringify($json.source_details) }}",
          "status": "={{ $json.status }}",
          "priority": "={{ $json.priority }}",
          "notes": "Website inquiry: {{ $json.message }}"
        }
      }
    },
    {
      "name": "Send Notification Email",
      "type": "n8n-nodes-base.emailSend",
      "parameters": {
        "fromEmail": "notifications@yourdomain.com",
        "toEmail": "your-email@yourdomain.com",
        "subject": "New Website Lead: {{ $('Create Lead in Supabase').item.json.name }}",
        "text": "New lead from website:\n\nName: {{ $('Create Lead in Supabase').item.json.name }}\nEmail: {{ $('Create Lead in Supabase').item.json.email }}\nCompany: {{ $('Create Lead in Supabase').item.json.company }}\nMessage: {{ $json.message }}"
      }
    },
    {
      "name": "Auto-Reply to Lead",
      "type": "n8n-nodes-base.emailSend",
      "parameters": {
        "fromEmail": "hello@yourdomain.com",
        "toEmail": "={{ $('Create Lead in Supabase').item.json.email }}",
        "subject": "Thanks for reaching out!",
        "html": "Hi {{ $('Create Lead in Supabase').item.json.name }},<br><br>Thanks for contacting us! We've received your inquiry and will get back to you within 24 hours.<br><br>Best regards,<br>Zeropoint Studio"
      }
    }
  ]
}
```

#### 2. Lead Follow-up Automation
```json
{
  "name": "Lead Follow-up Automation",
  "nodes": [
    {
      "name": "Schedule Trigger",
      "type": "n8n-nodes-base.cron",
      "parameters": {
        "rule": {
          "hour": 9,
          "minute": 0
        }
      }
    },
    {
      "name": "Get Leads Needing Follow-up",
      "type": "n8n-nodes-base.supabase",
      "parameters": {
        "operation": "select",
        "table": "leads",
        "filterType": "manual",
        "where": "status = 'contacted' AND last_contact_at < NOW() - INTERVAL '3 days'"
      }
    },
    {
      "name": "Create Follow-up Activities",
      "type": "n8n-nodes-base.function",
      "parameters": {
        "functionCode": "const leads = $input.all();\nconst activities = [];\n\nfor (const lead of leads) {\n  activities.push({\n    json: {\n      lead_id: lead.json.id,\n      activity_type: 'follow_up',\n      title: `Follow-up with ${lead.json.name}`,\n      description: `Automated follow-up - no contact in 3 days`,\n      scheduled_at: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),\n      created_at: new Date().toISOString()\n    }\n  });\n}\n\nreturn activities;"
      }
    },
    {
      "name": "Insert Follow-up Activities",
      "type": "n8n-nodes-base.supabase",
      "parameters": {
        "operation": "insert",
        "table": "lead_activities"
      }
    }
  ]
}
```

#### 3. AI Bot Integration (Future)
```json
{
  "name": "AI Bot Conversation Handler",
  "nodes": [
    {
      "name": "Webhook",
      "type": "n8n-nodes-base.webhook",
      "parameters": {
        "path": "ai-bot-conversation",
        "httpMethod": "POST"
      }
    },
    {
      "name": "Process Conversation",
      "type": "n8n-nodes-base.openAi",
      "parameters": {
        "operation": "message",
        "text": "Analyze this conversation and extract: lead score (1-10), detected intent, pain points, budget mentioned, timeline mentioned. Conversation: {{ $json.conversation }}"
      }
    },
    {
      "name": "Create AI Bot Lead",
      "type": "n8n-nodes-base.supabase",
      "parameters": {
        "operation": "insert",
        "table": "leads"
      }
    }
  ]
}
```

## Phase 3: Integration Architecture

### API Routes Structure (Next.js)
```typescript
// app/api/leads/route.ts
export async function GET(request: Request) {
  // Get leads with filtering, pagination
}

export async function POST(request: Request) {
  // Create new lead
  // Trigger n8n webhook for lead created
}

// app/api/leads/[id]/route.ts
export async function GET(request: Request, { params }: { params: { id: string } }) {
  // Get single lead with activities
}

export async function PUT(request: Request, { params }: { params: { id: string } }) {
  // Update lead
  // Trigger n8n webhook for lead updated
}

// app/api/webhooks/website-form/route.ts
export async function POST(request: Request) {
  // Validate webhook signature
  // Forward to n8n webhook
}
```

### Supabase Integration
```typescript
// lib/supabase.ts
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Database types
export interface Lead {
  id: string
  name: string
  email: string
  phone?: string
  company?: string
  source_type: 'ai_bot' | 'website' | 'social' | 'custom' | 'cold_outreach'
  source_details?: any
  status: 'new' | 'contacted' | 'qualified' | 'proposal' | 'won' | 'lost' | 'nurturing'
  priority: 'low' | 'medium' | 'high' | 'urgent'
  lead_score?: number
  created_at: string
  updated_at: string
  // ... other fields
}
```

### Website Contact Form Integration
```typescript
// components/ContactForm.tsx
export function ContactForm() {
  const handleSubmit = async (data: FormData) => {
    // Send to your Next.js API
    const response = await fetch('/api/webhooks/website-form', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    })
    
    // API forwards to n8n webhook
    // n8n processes and saves to Supabase
    // n8n sends notifications
  }
}
```

## Phase 4: Deployment & Monitoring

### Domain Setup
1. **Main App:** `app.yourdomain.com` (Next.js on Vercel)
2. **n8n:** `n8n.yourdomain.com` (VPS)
3. **API:** `api.yourdomain.com` (optional, for webhooks)

### SSL & Security
- Traefik handles SSL certificates automatically
- Basic auth for n8n dashboard
- Webhook signature validation
- Rate limiting on API endpoints

### Monitoring Setup
```yaml
# Add to docker-compose.yml
  grafana:
    image: grafana/grafana:latest
    ports:
      - "3000:3000"
    volumes:
      - grafana_data:/var/lib/grafana
    networks:
      - zeropoint-network
    labels:
      - "traefik.enable=true"
      - "traefik.http.routers.grafana.rule=Host(\`grafana.${DOMAIN}\`)"

  prometheus:
    image: prom/prometheus:latest
    ports:
      - "9090:9090"
    volumes:
      - ./prometheus.yml:/etc/prometheus/prometheus.yml
      - prometheus_data:/prometheus
    networks:
      - zeropoint-network
```

## Phase 5: Cost Breakdown

### Monthly Costs
- **VPS (4GB RAM):** $24/month
- **Supabase Pro:** $25/month (includes 8GB database)
- **Domain:** $12/year
- **Email (Mailgun):** $35/month (50k emails)
- **Total:** ~$84/month

### Alternative (Cheaper Start)
- **VPS (2GB RAM):** $12/month
- **Supabase Free:** $0 (500MB database, 2GB bandwidth)
- **Domain:** $12/year
- **Email (Mailgun):** Free tier (5k emails)
- **Total:** ~$12/month

## Getting Started Checklist

### Week 1: Infrastructure
- [ ] Purchase VPS and domain
- [ ] Set up DNS records
- [ ] Deploy Docker infrastructure
- [ ] Configure n8n
- [ ] Test webhook connectivity

### Week 2: Database & API
- [ ] Set up Supabase project
- [ ] Create database schema
- [ ] Build Next.js API routes
- [ ] Test lead creation flow

### Week 3: Integration
- [ ] Create n8n workflows
- [ ] Connect website contact form
- [ ] Test email notifications
- [ ] Set up monitoring

### Week 4: Testing & Launch
- [ ] End-to-end testing
- [ ] Performance optimization
- [ ] Documentation
- [ ] Go live!

This plan gives you:
- ✅ Free n8n hosting on your own VPS
- ✅ Scalable infrastructure that grows with you
- ✅ Full control and customization
- ✅ Professional automation workflows
- ✅ Cost-effective solution
- ✅ Easy to maintain and extend
