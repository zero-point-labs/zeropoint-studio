"use client"

import React, { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { 
  Send, 
  Paperclip, 
  MessageSquare, 
  Plus, 
  Bot, 
  User,
  FileText,
  Image as ImageIcon,
  File,
  X,
  Sparkles,
  Code,
  Lightbulb,
  Palette,
  TrendingUp,
  Search,
  MoreHorizontal,
  Star,
  Copy,
  ThumbsUp,
  ThumbsDown,
  RefreshCw,
  Download,
  Share2,
  Zap,
  Brain,
  Rocket,
  Target,
  Clock,
  CheckCircle,
  AlertCircle,
  DollarSign,
  UserPlus,
  FileSignature,
  SendHorizontal,
  Building,
  Phone,
  MapPin,
  Globe,
  Hash,
  CreditCard,
  Package,
  Briefcase,
  Mail,
  Calendar,
  Edit,
  Trash2,
  Eye,
  Filter,
  ChevronRight,
  Receipt,
  Calculator,
  Percent,
  PlusCircle,
  MinusCircle,
  Save,
  Users,
  Activity,
  ArrowUpRight,
  ArrowDownRight
} from "lucide-react";

// Import the AIAssistant component
import { AIAssistant } from "./AIAssistant";
import { RevenueAnalytics } from "./RevenueAnalytics";
import { TaskTracker } from "./TaskTracker";
import { FollowUpTracker } from "./FollowUpTracker";
import { MeetingTracker } from "./MeetingTracker";

interface Client {
  id: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  status: 'active' | 'pending' | 'inactive';
  totalRevenue: number;
  joinedDate: Date;
  lastContact: Date;
  projects: number;
}

interface InvoiceItem {
  id: string;
  description: string;
  quantity: number;
  rate: number;
  amount: number;
}

interface Invoice {
  id: string;
  number: string;
  client: string;
  date: Date;
  dueDate: Date;
  items: InvoiceItem[];
  subtotal: number;
  tax: number;
  total: number;
  status: 'draft' | 'sent' | 'paid' | 'overdue';
}

export function Tools() {
  // Client Manager State
  const [clients, setClients] = useState<Client[]>([
    {
      id: '1',
      name: 'John Smith',
      company: 'Tech Innovations Inc.',
      email: 'john@techinnovations.com',
      phone: '+1 (555) 123-4567',
      status: 'active',
      totalRevenue: 45000,
      joinedDate: new Date('2024-01-15'),
      lastContact: new Date('2024-12-01'),
      projects: 5
    },
    {
      id: '2',
      name: 'Sarah Johnson',
      company: 'Creative Studios',
      email: 'sarah@creativestudios.com',
      phone: '+1 (555) 987-6543',
      status: 'active',
      totalRevenue: 32000,
      joinedDate: new Date('2024-03-20'),
      lastContact: new Date('2024-11-28'),
      projects: 3
    },
    {
      id: '3',
      name: 'Michael Chen',
      company: 'Digital Solutions Ltd.',
      email: 'michael@digitalsolutions.com',
      phone: '+1 (555) 456-7890',
      status: 'pending',
      totalRevenue: 0,
      joinedDate: new Date('2024-12-10'),
      lastContact: new Date('2024-12-10'),
      projects: 0
    }
  ]);

  const [selectedClient, setSelectedClient] = useState<Client | null>(null);
  const [clientSearchQuery, setClientSearchQuery] = useState('');
  const [showAddClient, setShowAddClient] = useState(false);
  const [newClient, setNewClient] = useState({
    name: '',
    company: '',
    email: '',
    phone: ''
  });

  // Invoice Generator State
  const [invoices, setInvoices] = useState<Invoice[]>([
    {
      id: '1',
      number: 'INV-2024-001',
      client: 'Tech Innovations Inc.',
      date: new Date('2024-12-01'),
      dueDate: new Date('2024-12-31'),
      items: [
        { id: '1', description: 'Website Development', quantity: 1, rate: 5000, amount: 5000 },
        { id: '2', description: 'UI/UX Design', quantity: 40, rate: 100, amount: 4000 },
        { id: '3', description: 'SEO Optimization', quantity: 1, rate: 1500, amount: 1500 }
      ],
      subtotal: 10500,
      tax: 1050,
      total: 11550,
      status: 'sent'
    },
    {
      id: '2',
      number: 'INV-2024-002',
      client: 'Creative Studios',
      date: new Date('2024-11-15'),
      dueDate: new Date('2024-12-15'),
      items: [
        { id: '1', description: 'Mobile App Development', quantity: 1, rate: 8000, amount: 8000 },
        { id: '2', description: 'API Integration', quantity: 20, rate: 150, amount: 3000 }
      ],
      subtotal: 11000,
      tax: 1100,
      total: 12100,
      status: 'paid'
    }
  ]);

  const [currentInvoice, setCurrentInvoice] = useState<Invoice>({
    id: '',
    number: `INV-${new Date().getFullYear()}-${String(invoices.length + 1).padStart(3, '0')}`,
    client: '',
    date: new Date(),
    dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days from now
    items: [{ id: '1', description: '', quantity: 1, rate: 0, amount: 0 }],
    subtotal: 0,
    tax: 0,
    total: 0,
    status: 'draft'
  });

  const [taxRate, setTaxRate] = useState(10); // 10% default tax rate

  // Helper functions
  const filteredClients = clients.filter(client =>
    client.name.toLowerCase().includes(clientSearchQuery.toLowerCase()) ||
    client.company.toLowerCase().includes(clientSearchQuery.toLowerCase()) ||
    client.email.toLowerCase().includes(clientSearchQuery.toLowerCase())
  );

  const handleAddClient = () => {
    const client: Client = {
      id: Date.now().toString(),
      name: newClient.name,
      company: newClient.company,
      email: newClient.email,
      phone: newClient.phone,
      status: 'pending',
      totalRevenue: 0,
      joinedDate: new Date(),
      lastContact: new Date(),
      projects: 0
    };
    setClients([client, ...clients]);
    setNewClient({ name: '', company: '', email: '', phone: '' });
    setShowAddClient(false);
  };

  const handleDeleteClient = (id: string) => {
    setClients(clients.filter(c => c.id !== id));
    if (selectedClient?.id === id) {
      setSelectedClient(null);
    }
  };

  const updateInvoiceItem = (index: number, field: string, value: any) => {
    const newItems = [...currentInvoice.items];
    newItems[index] = { ...newItems[index], [field]: value };
    if (field === 'quantity' || field === 'rate') {
      newItems[index].amount = newItems[index].quantity * newItems[index].rate;
    }
    
    const subtotal = newItems.reduce((sum, item) => sum + item.amount, 0);
    const tax = subtotal * (taxRate / 100);
    const total = subtotal + tax;
    
    setCurrentInvoice({
      ...currentInvoice,
      items: newItems,
      subtotal,
      tax,
      total
    });
  };

  const addInvoiceItem = () => {
    setCurrentInvoice({
      ...currentInvoice,
      items: [...currentInvoice.items, { 
        id: Date.now().toString(), 
        description: '', 
        quantity: 1, 
        rate: 0, 
        amount: 0 
      }]
    });
  };

  const removeInvoiceItem = (index: number) => {
    if (currentInvoice.items.length > 1) {
      const newItems = currentInvoice.items.filter((_, i) => i !== index);
      const subtotal = newItems.reduce((sum, item) => sum + item.amount, 0);
      const tax = subtotal * (taxRate / 100);
      const total = subtotal + tax;
      
      setCurrentInvoice({
        ...currentInvoice,
        items: newItems,
        subtotal,
        tax,
        total
      });
    }
  };

  const saveInvoice = () => {
    const invoice = {
      ...currentInvoice,
      id: Date.now().toString(),
      status: 'sent' as const
    };
    setInvoices([invoice, ...invoices]);
    
    // Reset form
    setCurrentInvoice({
      id: '',
      number: `INV-${new Date().getFullYear()}-${String(invoices.length + 2).padStart(3, '0')}`,
      client: '',
      date: new Date(),
      dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
      items: [{ id: '1', description: '', quantity: 1, rate: 0, amount: 0 }],
      subtotal: 0,
      tax: 0,
      total: 0,
      status: 'draft'
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-500/10 text-green-400 border-green-500/20';
      case 'pending': return 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20';
      case 'inactive': return 'bg-[#25252f]/10 text-purple-200/60 border-[#25252f]/20';
      case 'paid': return 'bg-green-500/10 text-green-400 border-green-500/20';
      case 'sent': return 'bg-blue-500/10 text-blue-400 border-blue-500/20';
      case 'draft': return 'bg-[#25252f]/10 text-purple-200/60 border-[#25252f]/20';
      case 'overdue': return 'bg-red-500/10 text-red-400 border-red-500/20';
      default: return 'bg-[#25252f]/10 text-purple-200/60 border-[#25252f]/20';
    }
  };

  return (
    <div className="min-h-screen bg-[#050505]">
      {/* Header */}
      <div className="px-6 pt-6 pb-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center space-x-4 mb-3">
                <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-pink-500 rounded-2xl flex items-center justify-center shadow-lg shadow-orange-500/20">
                  <Zap className="h-6 w-6 text-purple-50" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold text-purple-50">
                    ZeroPoint Studio
                  </h1>
                  <p className="text-orange-400 text-sm font-medium">
                    Your Digital Command Center
                  </p>
                </div>
              </div>
              <p className="text-purple-200/60">
                Streamline your workflow with AI-powered tools and business management solutions
              </p>
            </div>
            <div className="flex flex-col items-end space-y-2">
              <div className="flex items-center space-x-3">
                <Badge variant="secondary" className="bg-green-500/10 text-green-400 border-green-500/20">
                  <CheckCircle className="h-3 w-3 mr-1" />
                  All Systems Online
                </Badge>
                <Badge variant="secondary" className="bg-blue-500/10 text-blue-400 border-blue-500/20">
                  <Clock className="h-3 w-3 mr-1" />
                  Last Updated: Now
                </Badge>
              </div>
              <div className="flex items-center space-x-4 text-sm text-purple-200/60">
                <div className="flex items-center space-x-1">
                  <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                  <span>AI Active</span>
                </div>
                <div className="flex items-center space-x-1">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <span>{clients.length} Clients</span>
                </div>
                <div className="flex items-center space-x-1">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span>${invoices.reduce((sum, inv) => sum + (inv.status === 'paid' ? inv.total : 0), 0).toLocaleString()} Revenue</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="px-6 pb-12">
        <div className="max-w-7xl mx-auto space-y-12">
          {/* AI Assistant Section */}
          <section>
            {/* Task Tracker */}
            <div className="mb-6">
              <TaskTracker />
            </div>

            {/* Follow-up Tracker */}
            <div className="mb-6">
              <FollowUpTracker />
            </div>

            {/* Meeting Tracker */}
            <div className="mb-6">
              <MeetingTracker />
            </div>
            
            <div className="border border-[#25252f] rounded-2xl bg-[#0f0f12]/20 backdrop-blur-sm overflow-hidden">
              <div className="bg-gradient-to-r from-orange-500/5 to-pink-500/5 border-b border-[#25252f] p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-gradient-to-br from-orange-500 to-pink-500 rounded-lg flex items-center justify-center shadow-lg shadow-orange-500/20">
                      <MessageSquare className="h-4 w-4 text-purple-50" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-purple-50">Chat Interface</h3>
                      <p className="text-purple-200/60 text-sm">
                        Real-time conversations with AI
                      </p>
                    </div>
                  </div>
                  <Badge className="bg-orange-500/10 text-orange-400 border-orange-500/20">
                    Most Used
                  </Badge>
                </div>
              </div>
              <div className="h-[700px]">
                <AIAssistant />
              </div>
            </div>
          </section>

          {/* Business Tools Section */}
          <section>
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-purple-50 mb-2 flex items-center">
                <Briefcase className="h-6 w-6 mr-3 text-blue-500" />
                Business Management Tools
              </h2>
              <div className="flex items-center justify-between">
                <p className="text-purple-200/60">
                  Streamline your client relationships and financial operations
                </p>
                <div className="flex items-center space-x-4 text-sm">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <span className="text-purple-200/60">{clients.length} clients</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-purple-200/60">${invoices.reduce((sum, inv) => sum + (inv.status === 'paid' ? inv.total : 0), 0).toLocaleString()} collected</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-8">
          {/* Tool 2: Enhanced Client Manager */}
          <div className="border border-[#25252f] rounded-2xl bg-[#0f0f12]/20 backdrop-blur-sm overflow-hidden">
            <div className="bg-gradient-to-r from-blue-500/5 to-blue-600/5 border-b border-[#25252f] p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center shadow-lg shadow-blue-500/20">
                    <Users className="h-4 w-4 text-purple-50" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-purple-50">Client Manager</h3>
                    <p className="text-purple-200/60 text-xs">
                      Manage contacts and relationships
                    </p>
                  </div>
                </div>
                <Dialog open={showAddClient} onOpenChange={setShowAddClient}>
                  <DialogTrigger asChild>
                    <Button
                      size="sm"
                      className="bg-blue-600 hover:bg-blue-700 text-purple-50 h-7 px-3 text-xs"
                    >
                      <Plus className="h-3 w-3 mr-1" />
                      Add Client
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="bg-gray-900 border-gray-700 text-purple-50 max-w-md">
                    <DialogHeader>
                      <DialogTitle className="text-purple-50">Add New Client</DialogTitle>
                    </DialogHeader>
                    <div className="space-y-4 py-4">
                      <div>
                        <Label className="text-gray-300">Contact Name</Label>
                        <Input
                          value={newClient.name}
                          onChange={(e) => setNewClient({...newClient, name: e.target.value})}
                          placeholder="Enter contact name..."
                          className="bg-gray-800 border-gray-600 text-gray-200"
                        />
                      </div>
                      
                      <div>
                        <Label className="text-gray-300">Company Name</Label>
                        <Input
                          value={newClient.company}
                          onChange={(e) => setNewClient({...newClient, company: e.target.value})}
                          placeholder="Enter company name..."
                          className="bg-gray-800 border-gray-600 text-gray-200"
                        />
                      </div>
                      
                      <div>
                        <Label className="text-gray-300">Email Address</Label>
                        <Input
                          type="email"
                          value={newClient.email}
                          onChange={(e) => setNewClient({...newClient, email: e.target.value})}
                          placeholder="Enter email address..."
                          className="bg-gray-800 border-gray-600 text-gray-200"
                        />
                      </div>
                      
                      <div>
                        <Label className="text-gray-300">Phone Number</Label>
                        <Input
                          value={newClient.phone}
                          onChange={(e) => setNewClient({...newClient, phone: e.target.value})}
                          placeholder="Enter phone number..."
                          className="bg-gray-800 border-gray-600 text-gray-200"
                        />
                      </div>
                      
                      <div className="flex justify-end space-x-3 pt-4">
                        <Button 
                          variant="outline"
                          onClick={() => setShowAddClient(false)}
                          className="bg-gray-800/50 border-gray-600 text-gray-300 hover:text-orange-400 hover:border-orange-500/50"
                        >
                          Cancel
                        </Button>
                        <Button 
                          onClick={handleAddClient}
                          disabled={!newClient.name || !newClient.email}
                          className="bg-orange-600 hover:bg-orange-700 text-purple-50"
                        >
                          Add Client
                        </Button>
                      </div>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
            </div>
            <div className="p-4 h-[450px]">
              {/* Search Bar */}
              <div className="mb-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-500" />
                  <Input
                    value={clientSearchQuery}
                    onChange={(e) => setClientSearchQuery(e.target.value)}
                    placeholder="Search clients..."
                    className="pl-10 bg-gray-800/50 border-gray-700/50 text-purple-50 h-8"
                  />
                </div>
              </div>

              {/* Client List */}
              <div className="space-y-2 overflow-y-auto max-h-[350px] custom-scrollbar">
                {filteredClients.map((client) => (
                  <div
                    key={client.id}
                    onClick={() => setSelectedClient(selectedClient?.id === client.id ? null : client)}
                    className={`p-3 rounded-lg border cursor-pointer transition-all ${
                      selectedClient?.id === client.id
                        ? 'bg-blue-500/10 border-blue-500/30'
                        : 'bg-[#18181f]/20 border-[#25252f]/30 hover:bg-[#18181f]/40'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <h4 className="text-sm font-medium text-purple-50">{client.name}</h4>
                        <p className="text-xs text-purple-200/60">{client.company}</p>
                        <div className="flex items-center space-x-2 mt-1">
                          <Badge className={`text-xs ${getStatusColor(client.status)}`}>
                            {client.status}
                          </Badge>
                          <span className="text-xs text-purple-300/60">
                            ${client.totalRevenue.toLocaleString()}
                          </span>
                        </div>
                      </div>
                      <ChevronRight className={`h-4 w-4 text-purple-300/60 transition-transform ${
                        selectedClient?.id === client.id ? 'rotate-90' : ''
                      }`} />
                    </div>
                    
                    {/* Expanded Details */}
                    {selectedClient?.id === client.id && (
                      <div className="mt-3 pt-3 border-t border-gray-700/30 space-y-2">
                        <div className="grid grid-cols-1 gap-2 text-xs">
                          <div className="text-purple-200/60 flex items-center">
                            <Mail className="h-3 w-3 mr-2" />
                            {client.email}
                          </div>
                          <div className="text-purple-200/60 flex items-center">
                            <Phone className="h-3 w-3 mr-2" />
                            {client.phone}
                          </div>
                        </div>
                        <div className="flex justify-between text-xs pt-2">
                          <span className="text-purple-200/60">
                            {client.projects} projects
                          </span>
                          <span className="text-purple-200/60">
                            Joined {client.joinedDate.toLocaleDateString()}
                          </span>
                        </div>
                        <div className="flex justify-end space-x-2 pt-2">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={(e) => {
                              e.stopPropagation();
                              // Navigate to client detail page
                            }}
                            className="h-6 px-2 text-xs bg-gray-800/50 border-gray-600 text-gray-300 hover:text-blue-400 hover:border-blue-500/50"
                          >
                            <Eye className="h-3 w-3 mr-1" />
                            View
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleDeleteClient(client.id);
                            }}
                            className="h-6 px-2 text-xs bg-gray-800/50 border-gray-600 text-gray-300 hover:text-red-400 hover:border-red-500/50"
                          >
                            <Trash2 className="h-3 w-3 mr-1" />
                            Delete
                          </Button>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
                
                {filteredClients.length === 0 && (
                  <div className="text-center py-8">
                    <Users className="h-8 w-8 text-gray-600 mx-auto mb-2" />
                    <p className="text-sm text-purple-200/60">
                      {clientSearchQuery ? 'No clients found' : 'No clients yet'}
                    </p>
                    <p className="text-xs text-purple-300/60">
                      {clientSearchQuery ? 'Try a different search term' : 'Add your first client to get started'}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Tool 3: Enhanced Invoice Generator */}
          <div className="border border-[#25252f] rounded-2xl bg-[#0f0f12]/20 backdrop-blur-sm overflow-hidden">
            <div className="bg-gradient-to-r from-green-500/5 to-green-600/5 border-b border-[#25252f] p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-gradient-to-br from-green-500 to-green-600 rounded-lg flex items-center justify-center shadow-lg shadow-green-500/20">
                    <Receipt className="h-4 w-4 text-purple-50" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-purple-50">Invoice Manager</h3>
                    <p className="text-purple-200/60 text-xs">
                      Create, track and manage invoices
                    </p>
                  </div>
                </div>
                <Button
                  size="sm"
                  onClick={saveInvoice}
                  disabled={!currentInvoice.client || currentInvoice.items.every(item => !item.description)}
                  className="bg-green-600 hover:bg-green-700 text-purple-50 h-7 px-3 text-xs"
                >
                  <Save className="h-3 w-3 mr-1" />
                  Save Invoice
                </Button>
              </div>
            </div>
            <div className="p-4 h-[450px] overflow-y-auto custom-scrollbar">
              <Tabs defaultValue="create" className="w-full">
                <TabsList className="grid w-full grid-cols-2 bg-gray-800/50">
                  <TabsTrigger value="create" className="text-xs">Create Invoice</TabsTrigger>
                  <TabsTrigger value="unpaid" className="text-xs">Unpaid Invoices</TabsTrigger>
                </TabsList>
                
                <TabsContent value="create" className="space-y-3 mt-4">
                  {/* Enhanced Invoice Form */}
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <Label className="text-gray-300 text-xs">Client</Label>
                      <Select 
                        value={currentInvoice.client} 
                        onValueChange={(value) => setCurrentInvoice({...currentInvoice, client: value})}
                      >
                        <SelectTrigger className="bg-gray-800/50 border-gray-700/50 text-purple-50 h-8 text-sm">
                          <SelectValue placeholder="Select client" />
                        </SelectTrigger>
                        <SelectContent className="bg-gray-800 border-gray-700">
                          {clients.map(client => (
                            <SelectItem key={client.id} value={client.company}>
                              {client.company}
                            </SelectItem>
                          ))}
                          <SelectItem value="custom">Custom Invoice (No Client)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label className="text-gray-300 text-xs">Project (Optional)</Label>
                      <Select>
                        <SelectTrigger className="bg-gray-800/50 border-gray-700/50 text-purple-50 h-8 text-sm">
                          <SelectValue placeholder="Select project" />
                        </SelectTrigger>
                        <SelectContent className="bg-gray-800 border-gray-700">
                          <SelectItem value="website-redesign">Website Redesign</SelectItem>
                          <SelectItem value="ecommerce-platform">E-commerce Platform</SelectItem>
                          <SelectItem value="mobile-app">Mobile App Development</SelectItem>
                          <SelectItem value="custom">Custom Work</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <Label className="text-gray-300 text-xs">Invoice Date</Label>
                      <Input
                        type="date"
                        value={currentInvoice.date.toISOString().split('T')[0]}
                        onChange={(e) => setCurrentInvoice({...currentInvoice, date: new Date(e.target.value)})}
                        className="bg-gray-800/50 border-gray-700/50 text-purple-50 h-8 text-sm"
                      />
                    </div>
                    <div>
                      <Label className="text-gray-300 text-xs">Due Date</Label>
                      <Input
                        type="date"
                        value={currentInvoice.dueDate.toISOString().split('T')[0]}
                        onChange={(e) => setCurrentInvoice({...currentInvoice, dueDate: new Date(e.target.value)})}
                        className="bg-gray-800/50 border-gray-700/50 text-purple-50 h-8 text-sm"
                      />
                    </div>
                  </div>

                  {/* Invoice Items */}
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <Label className="text-gray-300 text-xs">Items</Label>
                      <Button
                        size="sm"
                        onClick={addInvoiceItem}
                        className="bg-green-600 hover:bg-green-700 text-purple-50 h-6 px-2 text-xs"
                      >
                        <PlusCircle className="h-3 w-3" />
                      </Button>
                    </div>
                    
                    <div className="space-y-2">
                      {currentInvoice.items.map((item, index) => (
                        <div key={item.id} className="bg-gray-800/20 rounded-lg p-2 border border-gray-700/30">
                          <div className="grid grid-cols-12 gap-2 mb-2">
                            <Input
                              className="col-span-6 bg-gray-700/50 border-gray-600/50 text-purple-50 text-xs h-7"
                              placeholder="Description"
                              value={item.description}
                              onChange={(e) => updateInvoiceItem(index, 'description', e.target.value)}
                            />
                            <Input
                              className="col-span-2 bg-gray-700/50 border-gray-600/50 text-purple-50 text-xs h-7"
                              type="number"
                              placeholder="Qty"
                              value={item.quantity}
                              onChange={(e) => updateInvoiceItem(index, 'quantity', parseInt(e.target.value) || 0)}
                            />
                            <Input
                              className="col-span-2 bg-gray-700/50 border-gray-600/50 text-purple-50 text-xs h-7"
                              type="number"
                              placeholder="Rate"
                              value={item.rate}
                              onChange={(e) => updateInvoiceItem(index, 'rate', parseFloat(e.target.value) || 0)}
                            />
                            <div className="col-span-1 flex items-center">
                              <Button
                                size="sm"
                                variant="ghost"
                                onClick={() => removeInvoiceItem(index)}
                                className="h-7 w-7 p-0 text-purple-200/60 hover:text-red-400"
                              >
                                <X className="h-3 w-3" />
                              </Button>
                            </div>
                          </div>
                          <div className="text-right">
                            <span className="text-sm font-medium text-purple-50">
                              ${item.amount.toFixed(2)}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Invoice Summary */}
                  <div className="bg-gray-800/20 rounded-lg p-3 border border-gray-700/30">
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-purple-200/60">Subtotal</span>
                        <span className="text-purple-50">${currentInvoice.subtotal.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between items-center text-sm">
                        <div className="flex items-center space-x-2">
                          <span className="text-purple-200/60">Tax</span>
                          <Input
                            type="number"
                            value={taxRate}
                            onChange={(e) => {
                              const rate = parseFloat(e.target.value) || 0;
                              setTaxRate(rate);
                              const tax = currentInvoice.subtotal * (rate / 100);
                              setCurrentInvoice({
                                ...currentInvoice,
                                tax,
                                total: currentInvoice.subtotal + tax
                              });
                            }}
                            className="w-12 h-6 bg-gray-700/50 border-gray-600/50 text-purple-50 text-xs"
                          />
                          <span className="text-purple-200/60 text-xs">%</span>
                        </div>
                        <span className="text-purple-50">${currentInvoice.tax.toFixed(2)}</span>
                      </div>
                      <div className="border-t border-gray-700/30 pt-2 flex justify-between">
                        <span className="text-base font-semibold text-purple-50">Total</span>
                        <span className="text-base font-bold text-green-400">${currentInvoice.total.toFixed(2)}</span>
                      </div>
                    </div>
                  </div>
                </TabsContent>
                
                <TabsContent value="unpaid" className="mt-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between mb-4">
                      <h4 className="text-sm font-medium text-purple-50">Unpaid Invoices</h4>
                      <Badge className="bg-yellow-500/10 text-yellow-400 border-yellow-500/20">
                        {invoices.filter(inv => inv.status !== 'paid').length} unpaid
                      </Badge>
                    </div>
                    
                    <div className="space-y-2 max-h-[300px] overflow-y-auto custom-scrollbar">
                      {invoices.filter(invoice => invoice.status !== 'paid').map((invoice) => (
                        <div key={invoice.id} className="bg-gray-800/20 rounded-lg p-3 border border-gray-700/30">
                          <div className="flex items-center justify-between">
                            <div className="flex-1">
                              <div className="flex items-center space-x-2 mb-1">
                                <p className="text-sm font-medium text-purple-50">{invoice.number}</p>
                                <Badge className={`${getStatusColor(invoice.status)} text-xs`}>
                                  {invoice.status}
                                </Badge>
                              </div>
                              <p className="text-xs text-purple-200/60">{invoice.client}</p>
                              <div className="flex items-center space-x-4 mt-2 text-xs text-purple-300/60">
                                <span>Due: {invoice.dueDate.toLocaleDateString()}</span>
                                <span className="font-medium text-purple-50">${invoice.total.toFixed(2)}</span>
                              </div>
                            </div>
                            
                            <div className="flex flex-col space-y-1">
                              <Button
                                size="sm"
                                onClick={() => {
                                  // Mark as paid
                                  setInvoices(invoices.map(inv => 
                                    inv.id === invoice.id ? { ...inv, status: 'paid' as const } : inv
                                  ));
                                }}
                                className="h-6 px-2 text-xs bg-green-600 hover:bg-green-700 text-purple-50"
                              >
                                Mark Paid
                              </Button>
                              <Button
                                size="sm"
                                variant="outline"
                                className="h-6 px-2 text-xs bg-gray-800/50 border-gray-600 text-gray-300 hover:text-blue-400 hover:border-blue-500/50"
                              >
                                <Eye className="h-3 w-3 mr-1" />
                                View
                              </Button>
                            </div>
                          </div>
                        </div>
                      ))}
                      
                      {invoices.filter(inv => inv.status !== 'paid').length === 0 && (
                        <div className="text-center py-8">
                          <CheckCircle className="h-8 w-8 text-green-500 mx-auto mb-2" />
                          <p className="text-sm text-purple-200/60">All invoices are paid!</p>
                          <p className="text-xs text-purple-300/60">Great job managing your finances</p>
                        </div>
                      )}
                    </div>
                  </div>
                </TabsContent>
              </Tabs>
            </div>
          </div>
            </div>
            
            {/* Revenue Analytics - Full Width */}
            <div className="mt-8 border border-[#25252f] rounded-2xl bg-[#0f0f12]/20 backdrop-blur-sm p-6">
              <RevenueAnalytics />
            </div>
          </section>
        </div>
      </div>
      
      <style dangerouslySetInnerHTML={{
        __html: `
          .custom-scrollbar::-webkit-scrollbar {
            width: 6px;
          }
          .custom-scrollbar::-webkit-scrollbar-track {
            background: rgba(0, 0, 0, 0.1);
          }
          .custom-scrollbar::-webkit-scrollbar-thumb {
            background: rgba(156, 163, 175, 0.3);
            border-radius: 3px;
          }
          .custom-scrollbar::-webkit-scrollbar-thumb:hover {
            background: rgba(156, 163, 175, 0.5);
          }
        `
      }} />
    </div>
  );
}