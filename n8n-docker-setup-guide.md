# n8n Docker Setup Guide for VPS

This guide covers the complete setup of Docker and n8n on an Ubuntu 24.04 LTS VPS for CRM automation backend.

## Server Information
- **VPS IP**: 91.108.113.61
- **OS**: Ubuntu 24.04 LTS
- **Server Location**: France - Paris
- **Access**: SSH root@91.108.113.61

## Prerequisites
- Ubuntu 24.04 LTS VPS with root access
- Basic command line knowledge
- Domain name (optional, for SSL setup)

## Step 1: System Update

First, update your system packages:

```bash
sudo apt update
sudo apt upgrade -y
```

**Note**: During the upgrade, you may encounter SSH configuration prompts. Choose option "2" to keep the local version currently installed.

## Step 2: Install Docker

Install Docker with the official method:

```bash
# Install required packages
sudo apt install apt-transport-https ca-certificates curl software-properties-common -y

# Add Docker's official GPG key
curl -fsSL https://download.docker.com/linux/ubuntu/gpg | sudo gpg --dearmor -o /usr/share/keyrings/docker-archive-keyring.gpg

# Add Docker repository for Ubuntu 24.04
echo "deb [arch=amd64 signed-by=/usr/share/keyrings/docker-archive-keyring.gpg] https://download.docker.com/linux/ubuntu $(lsb_release -cs) stable" | sudo tee /etc/apt/sources.list.d/docker.list > /dev/null

# Update package list and install Docker
sudo apt update
sudo apt install docker-ce docker-ce-cli containerd.io -y

# Start and enable Docker
sudo systemctl start docker
sudo systemctl enable docker

# Add your user to docker group (to run docker without sudo)
sudo usermod -aG docker $USER
```

Verify Docker installation:
```bash
docker --version
```

## Step 3: Install Docker Compose

```bash
# Install Docker Compose
sudo apt install docker-compose -y

# Verify installation
docker-compose --version
```

## Step 4: Set Up n8n with Docker Compose

Create a directory for n8n:
```bash
mkdir ~/n8n && cd ~/n8n
```

Create the Docker Compose configuration file:
```bash
nano docker-compose.yml
```

Add the following configuration:

```yaml
version: '3.8'

services:
  n8n:
    image: n8nio/n8n:latest
    restart: always
    ports:
      - "5678:5678"
    environment:
      - N8N_BASIC_AUTH_ACTIVE=true
      - N8N_BASIC_AUTH_USER=admin
      - N8N_BASIC_AUTH_PASSWORD=MyPassword123!
      - N8N_HOST=91.108.113.61
      - N8N_PORT=5678
      - N8N_PROTOCOL=http
      - WEBHOOK_URL=http://91.108.113.61/
      - GENERIC_TIMEZONE=UTC
      - N8N_LOG_LEVEL=info
      - DB_TYPE=sqlite
      - N8N_SECURE_COOKIE=false
    volumes:
      - ~/.n8n:/home/node/.n8n
      - /var/run/docker.sock:/var/run/docker.sock:ro
    networks:
      - n8n-network

networks:
  n8n-network:
    driver: bridge
```

**Customizable Values:**
- `N8N_BASIC_AUTH_USER`: Your desired admin username
- `N8N_BASIC_AUTH_PASSWORD`: Your secure password
- `N8N_HOST`: Your domain or IP address (91.108.113.61)
- `WEBHOOK_URL`: Your webhook base URL

## Step 5: Set Proper Permissions

Create the n8n directory with correct permissions:
```bash
mkdir -p ~/.n8n
sudo chown -R 1000:1000 ~/.n8n
sudo chmod -R 755 ~/.n8n
```

## Step 6: Start n8n

Start the n8n container:
```bash
docker-compose up -d
```

Verify it's running:
```bash
docker ps
```

You should see the n8n container with status "Up".

## Step 7: Access n8n

Open your web browser and navigate to:
```
http://91.108.113.61:5678
```

You'll see the n8n setup page where you can create your owner account.

## Troubleshooting

### Check Container Logs
If n8n isn't working properly:
```bash
docker logs n8n_n8n_1
```

### Restart Container
```bash
docker-compose down
docker-compose up -d
```

### Permission Issues
If you encounter permission errors:
```bash
sudo chown -R 1000:1000 ~/.n8n
sudo chmod -R 755 ~/.n8n
docker-compose restart
```

## Optional: Production Setup with SSL

For production use with a domain name, you can set up SSL:

### Install Nginx and Certbot
```bash
sudo apt install nginx certbot python3-certbot-nginx -y
```

### Create Nginx Configuration
```bash
sudo nano /etc/nginx/sites-available/n8n
```

Add:
```nginx
server {
    listen 80;
    server_name your-domain.com;
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl http2;
    server_name your-domain.com;

    location / {
        proxy_pass http://localhost:5678;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        
        # WebSocket support for n8n
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
        
        # Increase timeouts for long-running workflows
        proxy_connect_timeout 60s;
        proxy_send_timeout 60s;
        proxy_read_timeout 60s;
    }
}
```

### Enable SSL
```bash
sudo ln -s /etc/nginx/sites-available/n8n /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx
sudo certbot --nginx -d your-domain.com
```

### Update Docker Compose for SSL
Update the environment variables in docker-compose.yml:
```yaml
environment:
  - N8N_HOST=your-domain.com
  - N8N_PROTOCOL=https
  - WEBHOOK_URL=https://your-domain.com/
  - N8N_SECURE_COOKIE=true
```

## Firewall Configuration

Configure UFW firewall:
```bash
sudo ufw allow 22/tcp    # SSH
sudo ufw allow 80/tcp    # HTTP
sudo ufw allow 443/tcp   # HTTPS
sudo ufw allow 5678/tcp  # n8n (if not using reverse proxy)
sudo ufw enable
```

## CRM Integration Ideas

With n8n set up, you can create workflows for:

1. **Lead Processing**: Webhook triggers from your CRM forms
2. **Email Automation**: Automated email sequences
3. **Data Synchronization**: Sync data between systems
4. **Follow-up Reminders**: Scheduled follow-up tasks
5. **Customer Onboarding**: Multi-step onboarding flows
6. **API Integrations**: Connect to external services
7. **Notifications**: Slack, Discord, or email notifications

## Maintenance Commands

### View Logs
```bash
docker logs n8n_n8n_1 -f
```

### Update n8n
```bash
cd ~/n8n
docker-compose pull
docker-compose up -d
```

### Backup Data
```bash
tar -czf n8n-backup-$(date +%Y%m%d).tar.gz ~/.n8n
```

### Stop/Start Services
```bash
# Stop
docker-compose down

# Start
docker-compose up -d

# Restart
docker-compose restart
```

## Final Notes

- **Access URL**: http://91.108.113.61:5678
- **Data Location**: ~/.n8n (backed up regularly)
- **Container Name**: n8n_n8n_1
- **Network**: n8n_n8n-network

Your n8n instance is now ready to serve as a powerful automation backend for your CRM system!
