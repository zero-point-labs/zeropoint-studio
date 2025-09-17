#!/usr/bin/env node

/**
 * Simple HTTP server to serve lead JSON files from VPS
 * This runs on your VPS and provides an API to read the JSON files created by n8n
 */

const http = require('http');
const fs = require('fs').promises;
const path = require('path');
const url = require('url');

const PORT = 3001;
const LEADS_DIR = '/var/www/leads';

// CORS headers
const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
  'Content-Type': 'application/json'
};

async function readLeadsFromFiles() {
  try {
    // Ensure leads directory exists
    await fs.mkdir(LEADS_DIR, { recursive: true });
    
    const files = await fs.readdir(LEADS_DIR);
    const jsonFiles = files.filter(file => file.endsWith('.json'));
    
    const leads = await Promise.all(
      jsonFiles.map(async (file) => {
        try {
          const filePath = path.join(LEADS_DIR, file);
          const fileContent = await fs.readFile(filePath, 'utf-8');
          const leadData = JSON.parse(fileContent);
          
          // Add file metadata
          const stats = await fs.stat(filePath);
          leadData.file_created = stats.birthtime.toISOString();
          leadData.file_modified = stats.mtime.toISOString();
          leadData.filename = file;
          
          return leadData;
        } catch (err) {
          console.error(`Error reading file ${file}:`, err);
          return null;
        }
      })
    );
    
    // Filter out null values and sort by creation date
    return leads
      .filter(lead => lead !== null)
      .sort((a, b) => new Date(b.created_at || b.file_created) - new Date(a.created_at || a.file_created));
      
  } catch (error) {
    console.error('Error reading leads directory:', error);
    return [];
  }
}

const server = http.createServer(async (req, res) => {
  const parsedUrl = url.parse(req.url, true);
  const pathname = parsedUrl.pathname;
  
  // Handle CORS preflight
  if (req.method === 'OPTIONS') {
    res.writeHead(200, corsHeaders);
    res.end();
    return;
  }
  
  // Set CORS headers
  Object.keys(corsHeaders).forEach(key => {
    res.setHeader(key, corsHeaders[key]);
  });
  
  try {
    if (pathname === '/leads' && req.method === 'GET') {
      // Get all leads
      const leads = await readLeadsFromFiles();
      
      res.writeHead(200);
      res.end(JSON.stringify({
        success: true,
        leads: leads,
        count: leads.length,
        timestamp: new Date().toISOString()
      }));
      
    } else if (pathname === '/health' && req.method === 'GET') {
      // Health check endpoint
      res.writeHead(200);
      res.end(JSON.stringify({
        success: true,
        status: 'healthy',
        leadsDir: LEADS_DIR,
        timestamp: new Date().toISOString()
      }));
      
    } else if (pathname === '/stats' && req.method === 'GET') {
      // Get statistics
      const leads = await readLeadsFromFiles();
      const stats = {
        total_leads: leads.length,
        leads_today: leads.filter(lead => {
          const today = new Date().toDateString();
          return new Date(lead.created_at || lead.file_created).toDateString() === today;
        }).length,
        status_breakdown: leads.reduce((acc, lead) => {
          acc[lead.status || 'unknown'] = (acc[lead.status || 'unknown'] || 0) + 1;
          return acc;
        }, {}),
        source_breakdown: leads.reduce((acc, lead) => {
          acc[lead.source_type || 'unknown'] = (acc[lead.source_type || 'unknown'] || 0) + 1;
          return acc;
        }, {})
      };
      
      res.writeHead(200);
      res.end(JSON.stringify({
        success: true,
        stats: stats,
        timestamp: new Date().toISOString()
      }));
      
    } else {
      // 404 Not Found
      res.writeHead(404);
      res.end(JSON.stringify({
        success: false,
        error: 'Endpoint not found',
        available_endpoints: ['/leads', '/health', '/stats']
      }));
    }
    
  } catch (error) {
    console.error('Server error:', error);
    res.writeHead(500);
    res.end(JSON.stringify({
      success: false,
      error: 'Internal server error',
      message: error.message
    }));
  }
});

server.listen(PORT, () => {
  console.log(`🚀 Leads API server running on port ${PORT}`);
  console.log(`📂 Reading leads from: ${LEADS_DIR}`);
  console.log(`🔗 Endpoints:`);
  console.log(`   GET http://91.108.113.61:${PORT}/leads - Get all leads`);
  console.log(`   GET http://91.108.113.61:${PORT}/health - Health check`);
  console.log(`   GET http://91.108.113.61:${PORT}/stats - Get statistics`);
});

// Graceful shutdown
process.on('SIGINT', () => {
  console.log('\n🛑 Shutting down leads API server...');
  server.close(() => {
    console.log('✅ Server closed');
    process.exit(0);
  });
});

module.exports = server;
