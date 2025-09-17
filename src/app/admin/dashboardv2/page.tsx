'use client'

import { useState, useEffect } from 'react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { 
  Clock, Calendar, CheckCircle2, CheckCircle, User, AlertCircle, Plus, ChevronRight,
  Trash2, Edit2, Phone, Mail, MessageSquare, FileText, UserCheck, 
  Building2, FolderOpen, Star, TrendingUp, Users, DollarSign,
  Activity, Circle, MoreVertical, Receipt, CreditCard, Eye,
  Video, Coffee, Presentation, Bot, Sparkles, Send, Brain, Zap, Target, Rocket,
  Bell, Search, Settings
} from 'lucide-react'
import type { Task } from '@/types/admin'
import { RevenueAnalytics } from '@/components/admin/RevenueAnalytics'
import { JsonLeadsViewer } from '@/components/admin/JsonLeadsViewer'

// Meeting interface
interface Meeting {
  id: string
  title: string
  description?: string
  type: 'video' | 'in-person' | 'call' | 'presentation'
  clientName: string
  attendees: string[]
  date: Date
  duration: number // in minutes
  status: 'scheduled' | 'completed' | 'cancelled'
  notes?: string
  meetingUrl?: string
}

// Invoice interface
interface Invoice {
  id: string
  invoiceNumber: string
  clientName: string
  clientEmail: string
  amount: number
  currency: string
  status: 'pending' | 'paid' | 'overdue' | 'draft'
  issueDate: Date
  dueDate: Date
  description: string
  items: {
    description: string
    quantity: number
    rate: number
    amount: number
  }[]
  paidDate?: Date
}

// Follow-up interface (from existing component)
interface FollowUp {
  id: string
  title: string
  description?: string
  completed: boolean
  leadId: number
  leadName: string
  contactPerson: string
  opportunityId?: number
  opportunityTitle?: string
  type: 'call' | 'email' | 'meeting' | 'demo' | 'proposal' | 'check-in'
  priority: 'low' | 'medium' | 'high'
  dueDate?: Date
  createdAt: Date
  completedAt?: Date
}

// Mock data for demonstration
const mockTasks: Task[] = [
  {
    id: '1',
    title: 'Complete project wireframes',
    description: 'Design wireframes for the new e-commerce platform',
    completed: false,
    clientId: 1,
    clientName: 'Acme Corp',
    projectId: 1,
    projectTitle: 'Website Redesign',
    priority: 'high',
    dueDate: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000),
    createdAt: new Date()
  },
  {
    id: '2',
    title: 'API Integration',
    description: 'Integrate payment gateway API',
    completed: false,
    clientId: 2,
    clientName: 'Tech Startup',
    projectId: 2,
    projectTitle: 'Mobile App',
    priority: 'medium',
    dueDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
    createdAt: new Date()
  },
  {
    id: '3',
    title: 'Code Review',
    description: 'Review pull requests for authentication module',
    completed: false,
    clientId: 3,
    clientName: 'FinanceFlow',
    projectId: 3,
    projectTitle: 'Dashboard Platform',
    priority: 'low',
    dueDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
    createdAt: new Date()
  }
]

const mockFollowUps: FollowUp[] = [
  {
    id: '1',
    title: 'Initial discovery call',
    description: 'Schedule a call to understand their requirements',
    completed: false,
    leadId: 1,
    leadName: 'TechStart Inc.',
    contactPerson: 'Sarah Martinez',
    opportunityId: 1,
    opportunityTitle: 'E-commerce Platform',
    type: 'call',
    priority: 'high',
    dueDate: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000),
    createdAt: new Date()
  },
  {
    id: '2',
    title: 'Send project proposal',
    description: 'Detailed proposal for sustainability dashboard',
    completed: false,
    leadId: 2,
    leadName: 'GreenTech Solutions',
    contactPerson: 'Michael Chen',
    type: 'proposal',
    priority: 'high',
    dueDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000), // Overdue
    createdAt: new Date()
  }
]

const mockMeetings: Meeting[] = [
  {
    id: '1',
    title: 'Design Review Meeting',
    description: 'Review the new dashboard designs with the client',
    type: 'video',
    clientName: 'Tech Startup',
    attendees: ['John Doe', 'Sarah Johnson', 'Mike Chen'],
    date: new Date(Date.now() + 2 * 60 * 60 * 1000), // 2 hours from now
    duration: 60,
    status: 'scheduled',
    meetingUrl: 'https://zoom.us/j/123456789'
  },
  {
    id: '2',
    title: 'Project Kickoff',
    description: 'Initial meeting for the new mobile app project',
    type: 'in-person',
    clientName: 'Acme Corp',
    attendees: ['Emma Wilson', 'David Lee'],
    date: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000),
    duration: 90,
    status: 'scheduled'
  }
]

const mockInvoices: Invoice[] = [
  {
    id: '1',
    invoiceNumber: 'INV-2024-001',
    clientName: 'Acme Corp',
    clientEmail: 'billing@acme.com',
    amount: 5500,
    currency: 'USD',
    status: 'pending',
    issueDate: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000), // 7 days ago
    dueDate: new Date(Date.now() + 23 * 24 * 60 * 60 * 1000), // 23 days from now
    description: 'Website Redesign - Phase 1',
    items: [
      { description: 'UI/UX Design', quantity: 40, rate: 100, amount: 4000 },
      { description: 'Frontend Development', quantity: 15, rate: 100, amount: 1500 }
    ]
  },
  {
    id: '3',
    invoiceNumber: 'INV-2024-003',
    clientName: 'GreenTech Solutions',
    clientEmail: 'accounts@greentech.com',
    amount: 7800,
    currency: 'USD',
    status: 'pending',
    issueDate: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), // 3 days ago
    dueDate: new Date(Date.now() + 27 * 24 * 60 * 60 * 1000), // 27 days from now
    description: 'Sustainability Dashboard Platform',
    items: [
      { description: 'Full-stack Development', quantity: 60, rate: 120, amount: 7200 },
      { description: 'Database Setup', quantity: 6, rate: 100, amount: 600 }
    ]
  },
  {
    id: '4',
    invoiceNumber: 'INV-2024-004',
    clientName: 'FinanceFlow',
    clientEmail: 'billing@financeflow.com',
    amount: 4500,
    currency: 'USD',
    status: 'pending',
    issueDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000), // 1 day ago
    dueDate: new Date(Date.now() + 29 * 24 * 60 * 60 * 1000), // 29 days from now
    description: 'Payment Integration & API Development',
    items: [
      { description: 'API Development', quantity: 25, rate: 120, amount: 3000 },
      { description: 'Payment Gateway Integration', quantity: 15, rate: 100, amount: 1500 }
    ]
  }
]

export default function DashboardV2() {
  const [activeTab, setActiveTab] = useState('tasks')
  const [tasks, setTasks] = useState<Task[]>(mockTasks)
  const [followUps, setFollowUps] = useState<FollowUp[]>(mockFollowUps)
  const [meetings, setMeetings] = useState<Meeting[]>(mockMeetings)
  const [invoices, setInvoices] = useState<Invoice[]>(mockInvoices)
  const [selectedItem, setSelectedItem] = useState<any>(null)
  const [isDetailOpen, setIsDetailOpen] = useState(false)
  const [isAddOpen, setIsAddOpen] = useState(false)
  const [itemType, setItemType] = useState<'task' | 'followup' | 'meeting' | 'invoice'>('task')
  const [activeConversationId, setActiveConversationId] = useState<string | null>(null)

  // Calculate stats
  const activeTasks = tasks.filter(t => !t.completed).length
  const pendingFollowUps = followUps.filter(f => !f.completed).length
  const todayMeetings = meetings.filter(m => {
    const today = new Date()
    const meetingDate = new Date(m.date)
    return meetingDate.toDateString() === today.toDateString() && m.status === 'scheduled'
  }).length

  const formatDate = (date: Date) => {
    const now = new Date()
    const diffTime = date.getTime() - now.getTime()
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    
    if (diffDays < 0) return `${Math.abs(diffDays)} days overdue`
    if (diffDays === 0) return 'Today'
    if (diffDays === 1) return 'Tomorrow'
    return `In ${diffDays} days`
  }

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true })
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'text-red-400 bg-red-500/20 border-red-500/30'
      case 'medium': return 'text-amber-400 bg-amber-500/20 border-amber-500/30'
      case 'low': return 'text-green-400 bg-green-500/20 border-green-500/30'
      default: return 'text-gray-400 bg-gray-500/20 border-gray-500/30'
    }
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'call': return <Phone className="w-4 h-4" />
      case 'email': return <Mail className="w-4 h-4" />
      case 'meeting': return <Calendar className="w-4 h-4" />
      case 'demo': return <MessageSquare className="w-4 h-4" />
      case 'proposal': return <FileText className="w-4 h-4" />
      case 'check-in': return <UserCheck className="w-4 h-4" />
      case 'video': return <Video className="w-4 h-4" />
      case 'in-person': return <Users className="w-4 h-4" />
      case 'presentation': return <Presentation className="w-4 h-4" />
      default: return <Circle className="w-4 h-4" />
    }
  }

  const handleItemClick = (item: any, type: 'task' | 'followup' | 'meeting') => {
    setSelectedItem(item)
    setItemType(type)
    setIsDetailOpen(true)
  }

  const handleAddNew = (type: 'task' | 'followup' | 'meeting' | 'invoice') => {
    setItemType(type)
    setIsAddOpen(true)
  }

  const updateInvoiceStatus = (invoiceId: string, newStatus: 'pending' | 'paid' | 'overdue' | 'draft') => {
    setInvoices(invoices.map(invoice => 
      invoice.id === invoiceId ? { 
        ...invoice, 
        status: newStatus,
        paidDate: newStatus === 'paid' ? new Date() : undefined
      } : invoice
    ))
  }

  const formatCurrency = (amount: number, currency: string = 'USD') => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency
    }).format(amount)
  }

  const getInvoiceStatusColor = (status: string) => {
    switch (status) {
      case 'paid': return 'text-green-400 bg-green-500/20 border-green-500/30'
      case 'pending': return 'text-amber-400 bg-amber-500/20 border-amber-500/30'
      case 'overdue': return 'text-red-400 bg-red-500/20 border-red-500/30'
      case 'draft': return 'text-gray-400 bg-gray-500/20 border-gray-500/30'
      default: return 'text-gray-400 bg-gray-500/20 border-gray-500/30'
    }
  }

  const toggleTaskComplete = (taskId: string) => {
    setTasks(tasks.map(task => 
      task.id === taskId ? { ...task, completed: !task.completed } : task
    ))
  }

  const toggleFollowUpComplete = (followUpId: string) => {
    setFollowUps(followUps.map(followUp => 
      followUp.id === followUpId ? { ...followUp, completed: !followUp.completed } : followUp
    ))
  }

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Enhanced animated background */}
      <div className="fixed inset-0 bg-black">
        {/* Base gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-purple-950/30 via-black to-blue-950/30" />
        
        {/* Animated orbs */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full filter blur-3xl animate-pulse" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full filter blur-3xl animate-pulse" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-500/5 rounded-full filter blur-3xl animate-[pulse_4s_ease-in-out_infinite]" />
        
        {/* Grid pattern overlay */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cdefs%3E%3Cpattern%20id%3D%22grid%22%20width%3D%2260%22%20height%3D%2260%22%20patternUnits%3D%22userSpaceOnUse%22%3E%3Cpath%20d%3D%22M%2060%200L0%200%200%2060%22%20fill%3D%22none%22%20stroke%3D%22rgba(255,255,255,0.02)%22%20stroke-width%3D%221%22%2F%3E%3C%2Fpattern%3E%3C%2Fdefs%3E%3Crect%20width%3D%22100%25%22%20height%3D%22100%25%22%20fill%3D%22url(%23grid)%22%2F%3E%3C%2Fsvg%3E')] opacity-50" />
        
        {/* Radial gradient overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-gray-900/20 via-black to-black" />
        
        {/* Floating particles */}
        <div className="absolute inset-0">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-white/20 rounded-full animate-float"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 5}s`,
                animationDuration: `${10 + Math.random() * 20}s`
              }}
            />
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 py-12">
        {/* Enhanced Header Bar */}
        <div className="mb-12">
          <div className="relative group">
            {/* Aurora Glow effect */}
            <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-600 rounded-3xl blur opacity-15 group-hover:opacity-25 transition duration-1000"></div>
            
            {/* Glass morphism background */}
            <div className="absolute inset-0 bg-white/[0.02] rounded-3xl backdrop-blur-3xl border border-white/10"></div>
            
            {/* Header Content */}
            <div className="relative backdrop-blur-2xl bg-gradient-to-r from-white/[0.03] via-white/[0.02] to-white/[0.03] rounded-3xl shadow-[0_8px_32px_rgba(0,0,0,0.3)] p-8">
              
              {/* Top Section - Welcome */}
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-4">
                  <div className="relative">
                    <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl blur opacity-30"></div>
                    <div className="relative p-3 bg-gradient-to-br from-purple-600 via-blue-600 to-indigo-600 rounded-2xl shadow-xl">
                      <Activity className="w-7 h-7 text-white" />
                    </div>
                  </div>
                  <div>
                    <h1 className="text-4xl font-bold text-white mb-1">
                      Good evening, Antreas
                    </h1>
                    <div className="flex items-center gap-3 text-white/70">
                      <span className="text-lg">Tuesday, September 16, 2025</span>
                      <div className="w-1.5 h-1.5 bg-white/40 rounded-full"></div>
                      <span className="text-lg">6:42 PM</span>
                    </div>
                  </div>
                </div>
                
                {/* Quick Actions */}
                <div className="flex items-center gap-3">
                  <button className="p-3 bg-white/10 hover:bg-white/20 rounded-xl transition-all duration-200 border border-white/20 backdrop-blur-sm">
                    <Bell className="w-5 h-5 text-white/80" />
                  </button>
                  <button className="p-3 bg-white/10 hover:bg-white/20 rounded-xl transition-all duration-200 border border-white/20 backdrop-blur-sm">
                    <Search className="w-5 h-5 text-white/80" />
                  </button>
                  <button className="p-3 bg-white/10 hover:bg-white/20 rounded-xl transition-all duration-200 border border-white/20 backdrop-blur-sm">
                    <Settings className="w-5 h-5 text-white/80" />
                  </button>
                </div>
              </div>
              
              {/* Bottom Section - Stats Grid */}
              <div className="grid grid-cols-4 gap-6">
                <div className="relative group/stat">
                  <div className="absolute -inset-1 bg-gradient-to-r from-green-500 to-emerald-600 rounded-2xl blur opacity-0 group-hover/stat:opacity-20 transition duration-300"></div>
                  <div className="relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-all duration-300">
                    <div className="flex items-center justify-between mb-4">
                      <div className="p-2 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl shadow-lg shadow-green-500/20">
                        <DollarSign className="w-5 h-5 text-white" />
                      </div>
                      <div className="text-xs text-white/50 bg-white/10 px-2 py-1 rounded-full">
                        Monthly
                      </div>
                    </div>
                    <div className="space-y-1">
                      <p className="text-3xl font-bold text-white">$47.2K</p>
                      <p className="text-white/60 text-sm">Revenue</p>
                    </div>
                  </div>
                </div>
                
                <div className="relative group/stat">
                  <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-cyan-600 rounded-2xl blur opacity-0 group-hover/stat:opacity-20 transition duration-300"></div>
                  <div className="relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-all duration-300">
                    <div className="flex items-center justify-between mb-4">
                      <div className="p-2 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-xl shadow-lg shadow-blue-500/20">
                        <Calendar className="w-5 h-5 text-white" />
                      </div>
                      <div className="text-xs text-white/50 bg-white/10 px-2 py-1 rounded-full">
                        This Week
                      </div>
                    </div>
                    <div className="space-y-1">
                      <p className="text-3xl font-bold text-blue-400">7</p>
                      <p className="text-white/60 text-sm">Meetings</p>
                    </div>
                  </div>
                </div>
                
                <div className="relative group/stat">
                  <div className="absolute -inset-1 bg-gradient-to-r from-purple-500 to-pink-600 rounded-2xl blur opacity-0 group-hover/stat:opacity-20 transition duration-300"></div>
                  <div className="relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-all duration-300">
                    <div className="flex items-center justify-between mb-4">
                      <div className="p-2 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl shadow-lg shadow-purple-500/20">
                        <CheckCircle2 className="w-5 h-5 text-white" />
                      </div>
                      <div className="text-xs text-white/50 bg-white/10 px-2 py-1 rounded-full">
                        Active
                      </div>
                    </div>
                    <div className="space-y-1">
                      <p className="text-3xl font-bold text-purple-400">12</p>
                      <p className="text-white/60 text-sm">Tasks</p>
                    </div>
                  </div>
                </div>
                
                <div className="relative group/stat">
                  <div className="absolute -inset-1 bg-gradient-to-r from-orange-500 to-red-600 rounded-2xl blur opacity-0 group-hover/stat:opacity-20 transition duration-300"></div>
                  <div className="relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-all duration-300">
                    <div className="flex items-center justify-between mb-4">
                      <div className="p-2 bg-gradient-to-br from-orange-500 to-red-600 rounded-xl shadow-lg shadow-orange-500/20">
                        <Receipt className="w-5 h-5 text-white" />
                      </div>
                      <div className="text-xs text-white/50 bg-white/10 px-2 py-1 rounded-full">
                        Pending
                      </div>
                    </div>
                    <div className="space-y-1">
                      <p className="text-3xl font-bold text-orange-400">4</p>
                      <p className="text-white/60 text-sm">Invoices</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Activities Section Title */}
        <div className="max-w-7xl mx-auto mb-6">
          <div className="flex items-center gap-4">
            <div className="p-2 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl shadow-lg shadow-blue-500/20">
              <Activity className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-4xl font-bold text-white bg-gradient-to-r from-white to-blue-400 bg-clip-text text-transparent">
                Activities
              </h2>
              <p className="text-white/50 text-lg">Manage your tasks, follow-ups, and meetings</p>
            </div>
          </div>
        </div>

        {/* Main Card */}
        <div className="max-w-7xl mx-auto">
          <div className="relative group">
            {/* Aurora Glow effect on hover */}
            <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-blue-600 rounded-3xl blur opacity-0 group-hover:opacity-30 transition duration-1000"></div>
            
            {/* Glass morphism background */}
            <div className="absolute inset-0 bg-white/5 rounded-3xl backdrop-blur-3xl"></div>
            
            {/* Main Card */}
            <div className="relative backdrop-blur-2xl bg-white/5 border border-white/20 rounded-3xl p-10 shadow-[0_8px_32px_rgba(255,255,255,0.1)] transition-all duration-300 group-hover:shadow-[0_20px_60px_rgba(255,255,255,0.15)]">
              
              {/* Activity Summary Bar */}
              <div className="flex items-center justify-between mb-8 pb-6 border-b border-white/10">
                <div className="flex gap-8">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                    <span className="text-white/70 text-sm font-medium">{activeTasks} Active Tasks</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-amber-400 rounded-full animate-pulse"></div>
                    <span className="text-white/70 text-sm font-medium">{pendingFollowUps} Pending Follow-ups</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
                    <span className="text-white/70 text-sm font-medium">{todayMeetings} Meeting{todayMeetings !== 1 ? 's' : ''} Today</span>
                  </div>
                </div>
                <div className="text-white/40 text-sm">
                  {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                </div>
              </div>

              {/* Tabs */}
              <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                <TabsList className="grid w-full grid-cols-3 bg-white/5 backdrop-blur-lg border border-white/10 rounded-xl p-1 h-14">
                  <TabsTrigger 
                    value="tasks" 
                    className="data-[state=active]:bg-white/10 data-[state=active]:shadow-lg data-[state=active]:text-white text-white/50 rounded-lg transition-all duration-200 h-full flex items-center justify-center"
                  >
                    <Clock className="w-4 h-4 mr-2" />
                    Tasks
                  </TabsTrigger>
                  <TabsTrigger 
                    value="followups" 
                    className="data-[state=active]:bg-white/10 data-[state=active]:shadow-lg data-[state=active]:text-white text-white/50 rounded-lg transition-all duration-200 h-full flex items-center justify-center"
                  >
                    <AlertCircle className="w-4 h-4 mr-2" />
                    Follow Ups
                  </TabsTrigger>
                  <TabsTrigger 
                    value="meetings" 
                    className="data-[state=active]:bg-white/10 data-[state=active]:shadow-lg data-[state=active]:text-white text-white/50 rounded-lg transition-all duration-200 h-full flex items-center justify-center"
                  >
                    <Calendar className="w-4 h-4 mr-2" />
                    Meetings
                  </TabsTrigger>
                </TabsList>

                {/* Tasks Content */}
                <TabsContent value="tasks" className="mt-8 min-h-[450px]">
                  <div className="flex justify-between items-center mb-6">
                    <h3 className="text-white/80 text-lg font-medium">Your Tasks</h3>
                    <Button 
                      onClick={() => handleAddNew('task')}
                      className="bg-purple-600 hover:bg-purple-700 text-white"
                      size="sm"
                    >
                      <Plus className="w-4 h-4 mr-2" />
                      Add Task
                    </Button>
                  </div>
                  
                  <div className="space-y-3">
                    {tasks.map((task) => (
                      <div 
                        key={task.id}
                        className="group p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all cursor-pointer"
                        onClick={() => handleItemClick(task, 'task')}
                      >
                        <div className="flex items-start justify-between">
                          <div className="flex gap-3 flex-1">
                            <button
                              onClick={(e) => {
                                e.stopPropagation()
                                toggleTaskComplete(task.id)
                              }}
                              className="mt-0.5"
                            >
                              {task.completed ? (
                                <CheckCircle2 className="w-5 h-5 text-green-400" />
                              ) : (
                                <Circle className="w-5 h-5 text-white/40 hover:text-white/60" />
                              )}
                            </button>
                            <div className="flex-1">
                              <h4 className={`text-white font-medium ${task.completed ? 'line-through opacity-50' : ''}`}>
                                {task.title}
                              </h4>
                              <p className="text-white/40 text-sm mt-1">{task.description}</p>
                              <div className="flex items-center gap-4 mt-3">
                                <span className="text-xs text-white/50">
                                  <Building2 className="w-3 h-3 inline mr-1" />
                                  {task.clientName}
                                </span>
                                <span className="text-xs text-white/50">
                                  <FolderOpen className="w-3 h-3 inline mr-1" />
                                  {task.projectTitle}
                                </span>
                                {task.dueDate && (
                                  <span className="text-xs text-white/50">
                                    <Clock className="w-3 h-3 inline mr-1" />
                                    {formatDate(task.dueDate)}
                                  </span>
                                )}
                                <Badge className={`text-xs px-2 py-0.5 ${getPriorityColor(task.priority)}`}>
                                  {task.priority}
                                </Badge>
                              </div>
                            </div>
                          </div>
                          <button className="opacity-0 group-hover:opacity-100 transition-opacity">
                            <ChevronRight className="w-5 h-5 text-white/40" />
                          </button>
                        </div>
                      </div>
                    ))}
                    
                    {tasks.length === 0 && (
                      <div className="text-center py-20 text-white/30">
                        <CheckCircle2 className="w-12 h-12 mx-auto mb-4" />
                        <p>No tasks yet. Create your first task!</p>
                      </div>
                    )}
                  </div>
                </TabsContent>

                {/* Follow Ups Content */}
                <TabsContent value="followups" className="mt-8 min-h-[450px]">
                  <div className="flex justify-between items-center mb-6">
                    <h3 className="text-white/80 text-lg font-medium">Follow-up Activities</h3>
                    <Button 
                      onClick={() => handleAddNew('followup')}
                      className="bg-amber-600 hover:bg-amber-700 text-white"
                      size="sm"
                    >
                      <Plus className="w-4 h-4 mr-2" />
                      Add Follow-up
                    </Button>
                  </div>
                  
                  <div className="space-y-3">
                    {followUps.map((followUp) => {
                      const isOverdue = followUp.dueDate && new Date(followUp.dueDate) < new Date() && !followUp.completed
                      
                      return (
                        <div 
                          key={followUp.id}
                          className={`group p-4 rounded-xl bg-white/5 border hover:bg-white/10 transition-all cursor-pointer ${
                            isOverdue ? 'border-red-500/30' : 'border-white/10'
                          }`}
                          onClick={() => handleItemClick(followUp, 'followup')}
                        >
                          <div className="flex items-start justify-between">
                            <div className="flex gap-3 flex-1">
                              <button
                                onClick={(e) => {
                                  e.stopPropagation()
                                  toggleFollowUpComplete(followUp.id)
                                }}
                                className="mt-0.5"
                              >
                                {followUp.completed ? (
                                  <CheckCircle2 className="w-5 h-5 text-green-400" />
                                ) : (
                                  <Circle className={`w-5 h-5 ${isOverdue ? 'text-red-400' : 'text-white/40'} hover:text-white/60`} />
                                )}
                              </button>
                              <div className="flex-1">
                                <h4 className={`text-white font-medium ${followUp.completed ? 'line-through opacity-50' : ''}`}>
                                  {followUp.title}
                                </h4>
                                <p className="text-white/40 text-sm mt-1">{followUp.description}</p>
                                <div className="flex items-center gap-4 mt-3">
                                  <span className="text-xs text-white/50">
                                    {getTypeIcon(followUp.type)}
                                    <span className="ml-1">{followUp.type}</span>
                                  </span>
                                  <span className="text-xs text-white/50">
                                    <Building2 className="w-3 h-3 inline mr-1" />
                                    {followUp.leadName}
                                  </span>
                                  <span className="text-xs text-white/50">
                                    <User className="w-3 h-3 inline mr-1" />
                                    {followUp.contactPerson}
                                  </span>
                                  {followUp.dueDate && (
                                    <span className={`text-xs ${isOverdue ? 'text-red-400' : 'text-white/50'}`}>
                                      <Clock className="w-3 h-3 inline mr-1" />
                                      {formatDate(followUp.dueDate)}
                                    </span>
                                  )}
                                  <Badge className={`text-xs px-2 py-0.5 ${getPriorityColor(followUp.priority)}`}>
                                    {followUp.priority}
                                  </Badge>
                                </div>
                              </div>
                            </div>
                            <button className="opacity-0 group-hover:opacity-100 transition-opacity">
                              <ChevronRight className="w-5 h-5 text-white/40" />
                            </button>
                          </div>
                        </div>
                      )
                    })}
                    
                    {followUps.length === 0 && (
                      <div className="text-center py-20 text-white/30">
                        <UserCheck className="w-12 h-12 mx-auto mb-4" />
                        <p>No follow-ups scheduled. Stay on top of your leads!</p>
                      </div>
                    )}
                  </div>
                </TabsContent>

                {/* Meetings Content */}
                <TabsContent value="meetings" className="mt-8 min-h-[450px]">
                  <div className="flex justify-between items-center mb-6">
                    <h3 className="text-white/80 text-lg font-medium">Upcoming Meetings</h3>
                    <Button 
                      onClick={() => handleAddNew('meeting')}
                      className="bg-blue-600 hover:bg-blue-700 text-white"
                      size="sm"
                    >
                      <Plus className="w-4 h-4 mr-2" />
                      Schedule Meeting
                    </Button>
                  </div>
                  
                  <div className="space-y-3">
                    {meetings.map((meeting) => (
                      <div 
                        key={meeting.id}
                        className="group p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all cursor-pointer"
                        onClick={() => handleItemClick(meeting, 'meeting')}
                      >
                        <div className="flex items-start justify-between">
                          <div className="flex gap-3 flex-1">
                            <div className="mt-0.5">
                              {getTypeIcon(meeting.type)}
                            </div>
                            <div className="flex-1">
                              <h4 className="text-white font-medium">{meeting.title}</h4>
                              <p className="text-white/40 text-sm mt-1">{meeting.description}</p>
                              <div className="flex items-center gap-4 mt-3">
                                <span className="text-xs text-white/50">
                                  <Building2 className="w-3 h-3 inline mr-1" />
                                  {meeting.clientName}
                                </span>
                                <span className="text-xs text-white/50">
                                  <Users className="w-3 h-3 inline mr-1" />
                                  {meeting.attendees.length} attendees
                                </span>
                                <span className="text-xs text-white/50">
                                  <Calendar className="w-3 h-3 inline mr-1" />
                                  {formatDate(meeting.date)} at {formatTime(meeting.date)}
                                </span>
                                <span className="text-xs text-white/50">
                                  <Clock className="w-3 h-3 inline mr-1" />
                                  {meeting.duration} min
                                </span>
                                <Badge className="text-xs px-2 py-0.5 bg-blue-500/20 text-blue-400 border border-blue-500/30">
                                  {meeting.status}
                                </Badge>
                              </div>
                            </div>
                          </div>
                          <button className="opacity-0 group-hover:opacity-100 transition-opacity">
                            <ChevronRight className="w-5 h-5 text-white/40" />
                          </button>
                        </div>
                      </div>
                    ))}
                    
                    {meetings.length === 0 && (
                      <div className="text-center py-20 text-white/30">
                        <Calendar className="w-12 h-12 mx-auto mb-4" />
                        <p>No meetings scheduled. Time to connect with clients!</p>
                      </div>
                    )}
                  </div>
                </TabsContent>
              </Tabs>
            </div>
          </div>
        </div>

        {/* Invoice Section Title */}
        <div className="max-w-7xl mx-auto mt-16 mb-6">
          <div className="flex items-center gap-4">
            <div className="p-2 bg-gradient-to-br from-green-600 to-emerald-600 rounded-xl shadow-lg shadow-green-500/20">
              <Receipt className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-4xl font-bold text-white bg-gradient-to-r from-white to-green-400 bg-clip-text text-transparent">
                Financial Overview
              </h2>
              <p className="text-white/50 text-lg">Track your invoices and payments</p>
            </div>
          </div>
        </div>

        {/* Invoice Card */}
        <div className="max-w-7xl mx-auto mt-6">
          <div className="relative group">
            {/* Aurora Glow effect on hover */}
            <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-blue-600 rounded-3xl blur opacity-0 group-hover:opacity-30 transition duration-1000"></div>
            
            {/* Glass morphism background */}
            <div className="absolute inset-0 bg-white/5 rounded-3xl backdrop-blur-3xl"></div>
            
            {/* Invoice Card */}
            <div className="relative backdrop-blur-2xl bg-white/5 border border-white/20 rounded-3xl p-10 shadow-[0_8px_32px_rgba(255,255,255,0.1)] transition-all duration-300 group-hover:shadow-[0_20px_60px_rgba(255,255,255,0.15)]">
              
              {/* Invoice Header */}
              <div className="flex items-center justify-between mb-8 pb-6 border-b border-white/10">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-gradient-to-br from-green-600 to-emerald-600 rounded-2xl shadow-lg shadow-green-500/20">
                    <Receipt className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <h2 className="text-3xl font-bold text-white bg-gradient-to-r from-white to-green-400 bg-clip-text text-transparent">
                      Invoices
                    </h2>
                    <p className="text-white/60 text-lg">Manage your billing and payments</p>
                  </div>
                </div>
                
                {/* Invoice Stats */}
                <div className="flex gap-6">
                  <div className="text-right">
                    <p className="text-white/40 text-sm">Pending</p>
                    <p className="text-2xl font-bold text-amber-400">
                      {invoices.filter(i => i.status === 'pending').length}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-white/40 text-sm">Total Outstanding</p>
                    <p className="text-2xl font-bold text-white">
                      {formatCurrency(invoices.filter(i => i.status !== 'paid').reduce((sum, inv) => sum + inv.amount, 0))}
                    </p>
                  </div>
                </div>
              </div>

              {/* Add Invoice Button */}
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-white/80 text-lg font-medium">Recent Invoices</h3>
                <Button 
                  onClick={() => handleAddNew('invoice')}
                  className="bg-green-600 hover:bg-green-700 text-white"
                  size="sm"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Add Invoice
                </Button>
              </div>

              {/* Invoice List */}
              <div className="space-y-3">
                {invoices.map((invoice) => {
                  const isOverdue = invoice.status === 'overdue'
                  const isPending = invoice.status === 'pending'
                  
                  return (
                    <div 
                      key={invoice.id}
                      className={`group p-4 rounded-xl bg-white/5 border hover:bg-white/10 transition-all cursor-pointer ${
                        isOverdue ? 'border-red-500/30' : 'border-white/10'
                      }`}
                      onClick={() => handleItemClick(invoice, 'invoice')}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex gap-4 flex-1">
                          <div className="mt-0.5">
                            <Receipt className="w-5 h-5 text-green-400" />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-start justify-between">
                              <div>
                                <h4 className="text-white font-medium">{invoice.invoiceNumber}</h4>
                                <p className="text-white/60 text-sm mt-1">{invoice.description}</p>
                                <div className="flex items-center gap-4 mt-3">
                                  <span className="text-xs text-white/50">
                                    <Building2 className="w-3 h-3 inline mr-1" />
                                    {invoice.clientName}
                                  </span>
                                  <span className="text-xs text-white/50">
                                    <Calendar className="w-3 h-3 inline mr-1" />
                                    Due: {formatDate(invoice.dueDate)}
                                  </span>
                                  <span className="text-lg font-bold text-white">
                                    {formatCurrency(invoice.amount, invoice.currency)}
                                  </span>
                                </div>
                              </div>
                              
                              <div className="flex items-center gap-3">
                                <Badge className={`text-xs px-2 py-0.5 ${getInvoiceStatusColor(invoice.status)}`}>
                                  {invoice.status}
                                </Badge>
                                
                                {/* Quick Actions */}
                                <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                  <button
                                    onClick={(e) => {
                                      e.stopPropagation()
                                      handleItemClick(invoice, 'invoice')
                                    }}
                                    className="p-1 hover:bg-white/10 rounded text-white/60 hover:text-white"
                                    title="View Details"
                                  >
                                    <Eye className="w-4 h-4" />
                                  </button>
                                  
                                  {invoice.status === 'pending' && (
                                    <button
                                      onClick={(e) => {
                                        e.stopPropagation()
                                        updateInvoiceStatus(invoice.id, 'paid')
                                      }}
                                      className="px-3 py-2 hover:bg-white/10 rounded-lg text-green-400 hover:text-green-300 border border-green-500/30 hover:border-green-400/50 transition-colors text-sm font-medium"
                                      title="Mark as Paid"
                                    >
                                      <CreditCard className="w-4 h-4 inline mr-1.5" />
                                      Mark Paid
                                    </button>
                                  )}
                                </div>
                                
                                <button className="opacity-0 group-hover:opacity-100 transition-opacity">
                                  <ChevronRight className="w-5 h-5 text-white/40" />
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )
                })}
                
                {invoices.length === 0 && (
                  <div className="text-center py-20 text-white/30">
                    <Receipt className="w-12 h-12 mx-auto mb-4" />
                    <p>No invoices yet. Create your first invoice!</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* AI Chat Section Title */}
        <div className="max-w-7xl mx-auto mt-16 mb-6">
          <div className="flex items-center gap-4">
            <div className="p-2 bg-gradient-to-br from-purple-600 to-pink-600 rounded-xl shadow-lg shadow-purple-500/20">
              <Bot className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-4xl font-bold text-white bg-gradient-to-r from-white to-purple-400 bg-clip-text text-transparent">
                AI Assistant
              </h2>
              <p className="text-white/50 text-lg">Get intelligent help with your projects</p>
            </div>
          </div>
        </div>

        {/* AI Chat Card */}
        <div className="max-w-7xl mx-auto mt-6">
          <div className="relative group">
            {/* Aurora Glow effect on hover */}
            <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-blue-600 rounded-3xl blur opacity-0 group-hover:opacity-30 transition duration-1000"></div>
            
            {/* Glass morphism background */}
            <div className="absolute inset-0 bg-white/5 rounded-3xl backdrop-blur-3xl"></div>
            
            {/* AI Chat Card with ChatGPT-style layout */}
            <div className="relative backdrop-blur-2xl bg-white/5 border border-white/20 rounded-3xl shadow-[0_8px_32px_rgba(255,255,255,0.1)] transition-all duration-300 group-hover:shadow-[0_20px_60px_rgba(255,255,255,0.15)] overflow-hidden h-[750px]">
              
              <div className="flex h-full">
                {/* Sidebar - Conversation History */}
                <div className="w-80 border-r border-white/10 bg-white/5 backdrop-blur-xl flex flex-col">
                  <div className="p-4 border-b border-white/10">
                    <Button className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white shadow-lg">
                      <Plus className="h-4 w-4 mr-2" />
                      New Conversation
                    </Button>
                    
                    <div className="mt-3 relative">
                      <Input
                        placeholder="Search conversations..."
                        className="bg-white/10 border-white/20 text-white placeholder:text-white/50 focus-visible:ring-1 focus-visible:ring-purple-500"
                      />
                    </div>
                  </div>
                  
                  <div className="overflow-y-auto flex-1">
                    <div className="p-2">
                      {/* Conversation Items */}
                      <div 
                        onClick={() => setActiveConversationId('1')}
                        className={`p-4 mb-2 cursor-pointer rounded-xl border border-white/10 transition-all ${
                          activeConversationId === '1' 
                            ? 'bg-gradient-to-r from-purple-500/10 to-pink-500/10' 
                            : 'hover:bg-white/5'
                        }`}
                      >
                        <div className="flex items-start space-x-3">
                          <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-gradient-to-br from-purple-600 to-pink-600 text-white">
                            <TrendingUp className="h-4 w-4" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <h3 className="text-sm font-medium text-white truncate">
                              Marketing Strategy Discussion
                            </h3>
                            <p className="text-xs text-white/60 mt-1 line-clamp-2">
                              Great insights on the Q4 campaign approach...
                            </p>
                            <div className="flex items-center justify-between mt-2">
                              <span className="text-xs text-white/40">30m ago</span>
                              <Badge className="text-xs bg-white/10 text-white/70 border-white/20">12 messages</Badge>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div 
                        onClick={() => setActiveConversationId('2')}
                        className={`p-4 mb-2 cursor-pointer rounded-xl border border-white/10 transition-all ${
                          activeConversationId === '2' 
                            ? 'bg-gradient-to-r from-purple-500/10 to-pink-500/10' 
                            : 'hover:bg-white/5'
                        }`}
                      >
                        <div className="flex items-start space-x-3">
                          <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-white/10 text-white/60">
                            <MessageSquare className="h-4 w-4" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <h3 className="text-sm font-medium text-white truncate">
                              Code Review Session
                            </h3>
                            <p className="text-xs text-white/60 mt-1 line-clamp-2">
                              The implementation looks solid. Consider...
                            </p>
                            <div className="flex items-center justify-between mt-2">
                              <span className="text-xs text-white/40">2h ago</span>
                              <Badge className="text-xs bg-white/10 text-white/70 border-white/20">8 messages</Badge>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div 
                        onClick={() => setActiveConversationId('3')}
                        className={`p-4 mb-2 cursor-pointer rounded-xl border border-white/10 transition-all ${
                          activeConversationId === '3' 
                            ? 'bg-gradient-to-r from-purple-500/10 to-pink-500/10' 
                            : 'hover:bg-white/5'
                        }`}
                      >
                        <div className="flex items-start space-x-3">
                          <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-white/10 text-white/60">
                            <Rocket className="h-4 w-4" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <h3 className="text-sm font-medium text-white truncate">
                              Project Planning
                            </h3>
                            <p className="text-xs text-white/60 mt-1 line-clamp-2">
                              Let me break down the timeline for you...
                            </p>
                            <div className="flex items-center justify-between mt-2">
                              <span className="text-xs text-white/40">1d ago</span>
                              <Badge className="text-xs bg-white/10 text-white/70 border-white/20">15 messages</Badge>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Main Chat Area */}
                <div className="flex-1 flex flex-col">
                  {!activeConversationId ? (
                    /* Welcome Screen with Templates */
                    <div className="flex-1 flex items-center justify-center p-8">
                      <div className="max-w-4xl w-full">
                        <div className="text-center mb-12">
                          <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-purple-600 to-pink-600 shadow-2xl shadow-purple-500/30 mb-6">
                            <Sparkles className="h-10 w-10 text-white" />
                          </div>
                          
                          <h1 className="text-4xl font-bold text-white mb-3">
                            Welcome to AI Assistant
                          </h1>
                          <p className="text-lg text-white/60">
                            Your intelligent companion for creative solutions and productivity
                          </p>
                          
                          <div className="flex flex-wrap items-center justify-center gap-6 mt-6">
                            <div className="flex items-center space-x-2 text-white/60">
                              <div className="text-purple-400"><Brain className="w-4 h-4" /></div>
                              <span className="text-sm">Advanced reasoning</span>
                            </div>
                            <div className="flex items-center space-x-2 text-white/60">
                              <div className="text-pink-400"><Zap className="w-4 h-4" /></div>
                              <span className="text-sm">Lightning fast responses</span>
                            </div>
                            <div className="flex items-center space-x-2 text-white/60">
                              <div className="text-blue-400"><Target className="w-4 h-4" /></div>
                              <span className="text-sm">Precise solutions</span>
                            </div>
                            <div className="flex items-center space-x-2 text-white/60">
                              <div className="text-orange-400"><Rocket className="w-4 h-4" /></div>
                              <span className="text-sm">Creative thinking</span>
                            </div>
                          </div>
                        </div>

                        <h3 className="text-white/80 text-xl font-semibold mb-6 text-center">
                          Get started with templates
                        </h3>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                          <button 
                            onClick={() => setActiveConversationId('new')}
                            className="group cursor-pointer bg-white/5 border border-white/10 hover:bg-white/10 hover:border-purple-500/30 transition-all duration-200 hover:shadow-lg hover:shadow-purple-500/10 rounded-xl p-6 text-left"
                          >
                            <div className="flex items-start space-x-3">
                              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-white/10 to-white/5 group-hover:from-purple-500/20 group-hover:to-pink-500/20 flex items-center justify-center text-white/60 group-hover:text-purple-400 transition-all duration-200">
                                <FileText className="h-5 w-5" />
                              </div>
                              <div className="flex-1">
                                <h3 className="text-sm font-medium text-white mb-1">
                                  Client PRD Creation
                                </h3>
                                <p className="text-xs text-white/60">
                                  Generate comprehensive project requirement documents
                                </p>
                              </div>
                            </div>
                          </button>
                          
                          <button 
                            onClick={() => setActiveConversationId('new')}
                            className="group cursor-pointer bg-white/5 border border-white/10 hover:bg-white/10 hover:border-purple-500/30 transition-all duration-200 hover:shadow-lg hover:shadow-purple-500/10 rounded-xl p-6 text-left"
                          >
                            <div className="flex items-start space-x-3">
                              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-white/10 to-white/5 group-hover:from-purple-500/20 group-hover:to-pink-500/20 flex items-center justify-center text-white/60 group-hover:text-purple-400 transition-all duration-200">
                                <Star className="h-5 w-5" />
                              </div>
                              <div className="flex-1">
                                <h3 className="text-sm font-medium text-white mb-1">
                                  Brainstorm Ideas
                                </h3>
                                <p className="text-xs text-white/60">
                                  Generate creative solutions and concepts
                                </p>
                              </div>
                            </div>
                          </button>
                          
                          <button 
                            onClick={() => setActiveConversationId('new')}
                            className="group cursor-pointer bg-white/5 border border-white/10 hover:bg-white/10 hover:border-purple-500/30 transition-all duration-200 hover:shadow-lg hover:shadow-purple-500/10 rounded-xl p-6 text-left"
                          >
                            <div className="flex items-start space-x-3">
                              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-white/10 to-white/5 group-hover:from-purple-500/20 group-hover:to-pink-500/20 flex items-center justify-center text-white/60 group-hover:text-purple-400 transition-all duration-200">
                                <TrendingUp className="h-5 w-5" />
                              </div>
                              <div className="flex-1">
                                <h3 className="text-sm font-medium text-white mb-1">
                                  Marketing Strategy
                                </h3>
                                <p className="text-xs text-white/60">
                                  Develop effective marketing campaigns
                                </p>
                              </div>
                            </div>
                          </button>
                          
                          <button 
                            onClick={() => setActiveConversationId('new')}
                            className="group cursor-pointer bg-white/5 border border-white/10 hover:bg-white/10 hover:border-purple-500/30 transition-all duration-200 hover:shadow-lg hover:shadow-purple-500/10 rounded-xl p-6 text-left"
                          >
                            <div className="flex items-start space-x-3">
                              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-white/10 to-white/5 group-hover:from-purple-500/20 group-hover:to-pink-500/20 flex items-center justify-center text-white/60 group-hover:text-purple-400 transition-all duration-200">
                                <Rocket className="h-5 w-5" />
                              </div>
                              <div className="flex-1">
                                <h3 className="text-sm font-medium text-white mb-1">
                                  Project Planning
                                </h3>
                                <p className="text-xs text-white/60">
                                  Plan and organize your next project
                                </p>
                              </div>
                            </div>
                          </button>
                        </div>

                        <div className="flex space-x-3">
                          <Input
                            placeholder="Ask me anything..."
                            className="flex-1 bg-white/10 border-white/20 text-white placeholder:text-white/50 focus-visible:ring-1 focus-visible:ring-purple-500 h-12"
                          />
                          <Button 
                            onClick={() => setActiveConversationId('new')}
                            className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white h-12 px-6"
                          >
                            <Send className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <>
                      {/* Chat Header */}
                      <div className="border-b border-white/10 bg-white/5 backdrop-blur-xl p-4">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-3">
                            <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-pink-600 rounded-xl flex items-center justify-center shadow-lg">
                              <Bot className="h-5 w-5 text-white" />
                            </div>
                            <div>
                              <h1 className="text-lg font-semibold text-white">
                                {activeConversationId === '1' ? 'Marketing Strategy Discussion' :
                                 activeConversationId === '2' ? 'Code Review Session' :
                                 activeConversationId === '3' ? 'Project Planning' : 'New Conversation'}
                              </h1>
                              <div className="flex items-center space-x-2">
                                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                                <p className="text-sm text-white/60">
                                  Online and ready to help
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Messages Area */}
                      <div className="flex-1 overflow-y-auto p-6 space-y-6">
                        {activeConversationId === '1' && (
                          <>
                            {/* User Message */}
                            <div className="flex justify-end">
                              <div className="flex space-x-3 max-w-[70%] flex-row-reverse space-x-reverse">
                                <div className="w-9 h-9 rounded-xl flex items-center justify-center bg-gradient-to-br from-blue-500 to-purple-600 shadow-lg">
                                  <User className="h-5 w-5 text-white" />
                                </div>
                                <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-2xl px-4 py-3 shadow-lg">
                                  <p className="text-sm">I need help with our Q4 marketing strategy.</p>
                                  <p className="text-xs opacity-60 mt-2">2:34 PM</p>
                                </div>
                              </div>
                            </div>
                            
                            {/* AI Response */}
                            <div className="flex justify-start">
                              <div className="flex space-x-3 max-w-[70%]">
                                <div className="w-9 h-9 bg-gradient-to-br from-purple-600 to-pink-600 rounded-xl flex items-center justify-center shadow-lg">
                                  <Bot className="h-5 w-5 text-white" />
                                </div>
                                <div className="bg-white/5 backdrop-blur-xl text-white rounded-2xl px-4 py-3 border border-white/10">
                                  <p className="text-sm">I'd be happy to help you develop a comprehensive Q4 marketing strategy. Let's start by understanding your key objectives:</p>
                                  <ul className="text-sm mt-3 space-y-1">
                                    <li>• <strong>Target Audience</strong>: Who are your primary customers for Q4?</li>
                                    <li>• <strong>Budget Allocation</strong>: What's your marketing budget?</li>
                                    <li>• <strong>Key Products/Services</strong>: What are you promoting?</li>
                                    <li>• <strong>Competition</strong>: What are your competitors doing?</li>
                                  </ul>
                                  <p className="text-sm mt-3">Based on current trends, here are some initial recommendations:</p>
                                  <ul className="text-sm mt-2 space-y-1">
                                    <li>• <strong>Holiday Campaigns</strong>: Q4 includes major shopping events</li>
                                    <li>• <strong>Social Media Push</strong>: Increase engagement before year-end</li>
                                    <li>• <strong>Email Marketing</strong>: Re-engage dormant customers</li>
                                  </ul>
                                  <p className="text-xs text-white/60 mt-3">2:34 PM</p>
                                </div>
                              </div>
                            </div>
                          </>
                        )}
                        
                        {activeConversationId === 'new' && (
                          <div className="flex items-center justify-center h-full text-white/40">
                            <p>Start a new conversation...</p>
                          </div>
                        )}
                      </div>

                      {/* Input Area */}
                      <div className="border-t border-white/10 bg-white/5 backdrop-blur-xl p-4">
                        <div className="flex space-x-3">
                          <Input
                            placeholder="Type your message..."
                            className="flex-1 bg-white/10 border-white/20 text-white placeholder:text-white/50 focus-visible:ring-1 focus-visible:ring-purple-500"
                          />
                          <Button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white shadow-lg px-6">
                            <Send className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Revenue Analytics Section */}
      <div className="max-w-7xl mx-auto mt-6">
        <div className="flex items-center gap-4 mb-6 relative z-10">
          <div className="p-2 bg-gradient-to-br from-orange-600 to-red-600 rounded-xl shadow-lg shadow-orange-500/20">
            <DollarSign className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-4xl font-bold text-white">
              Revenue Analytics
            </h2>
            <p className="text-white/50 text-lg">Track your financial performance and growth</p>
          </div>
        </div>
        
        <div className="relative group">
          {/* Aurora Glow effect on hover */}
          <div className="absolute -inset-1 bg-gradient-to-r from-orange-600 to-red-600 rounded-3xl blur opacity-0 group-hover:opacity-30 transition duration-1000"></div>
          
          {/* Glass morphism background */}
          <div className="absolute inset-0 bg-white/5 rounded-3xl backdrop-blur-3xl"></div>
          
          {/* Revenue Analytics Card */}
          <div className="relative backdrop-blur-2xl bg-white/5 border border-white/20 rounded-3xl shadow-[0_8px_32px_rgba(255,255,255,0.1)] transition-all duration-300 group-hover:shadow-[0_20px_60px_rgba(255,255,255,0.15)] p-6">
            <RevenueAnalytics />
          </div>
        </div>
      </div>

      {/* Detail Modal */}
      <Dialog open={isDetailOpen} onOpenChange={setIsDetailOpen}>
        <DialogContent className="bg-gray-900/95 backdrop-blur-xl border-gray-700 text-white max-w-2xl">
          <DialogHeader>
            <DialogTitle className="text-2xl text-white">
              {itemType === 'task' && 'Task Details'}
              {itemType === 'followup' && 'Follow-up Details'}
              {itemType === 'meeting' && 'Meeting Details'}
              {itemType === 'invoice' && 'Invoice Details'}
            </DialogTitle>
          </DialogHeader>
          
          {selectedItem && (
            <div className="space-y-4 py-4">
              <div>
                <h3 className="text-lg font-medium">{selectedItem.title}</h3>
                {selectedItem.description && (
                  <p className="text-white/60 mt-2">{selectedItem.description}</p>
                )}
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                {itemType === 'task' && (
                  <>
                    <div>
                      <Label className="text-white/60">Client</Label>
                      <p className="text-white">{selectedItem.clientName}</p>
                    </div>
                    <div>
                      <Label className="text-white/60">Project</Label>
                      <p className="text-white">{selectedItem.projectTitle}</p>
                    </div>
                    <div>
                      <Label className="text-white/60">Priority</Label>
                      <Badge className={`${getPriorityColor(selectedItem.priority)}`}>
                        {selectedItem.priority}
                      </Badge>
                    </div>
                    <div>
                      <Label className="text-white/60">Due Date</Label>
                      <p className="text-white">
                        {selectedItem.dueDate ? formatDate(selectedItem.dueDate) : 'No due date'}
                      </p>
                    </div>
                  </>
                )}
                
                {itemType === 'followup' && (
                  <>
                    <div>
                      <Label className="text-white/60">Lead</Label>
                      <p className="text-white">{selectedItem.leadName}</p>
                    </div>
                    <div>
                      <Label className="text-white/60">Contact</Label>
                      <p className="text-white">{selectedItem.contactPerson}</p>
                    </div>
                    <div>
                      <Label className="text-white/60">Type</Label>
                      <div className="flex items-center gap-2">
                        {getTypeIcon(selectedItem.type)}
                        <span className="text-white">{selectedItem.type}</span>
                      </div>
                    </div>
                    <div>
                      <Label className="text-white/60">Priority</Label>
                      <Badge className={`${getPriorityColor(selectedItem.priority)}`}>
                        {selectedItem.priority}
                      </Badge>
                    </div>
                  </>
                )}
                
                {itemType === 'meeting' && (
                  <>
                    <div>
                      <Label className="text-white/60">Client</Label>
                      <p className="text-white">{selectedItem.clientName}</p>
                    </div>
                    <div>
                      <Label className="text-white/60">Type</Label>
                      <div className="flex items-center gap-2">
                        {getTypeIcon(selectedItem.type)}
                        <span className="text-white">{selectedItem.type}</span>
                      </div>
                    </div>
                    <div>
                      <Label className="text-white/60">Date & Time</Label>
                      <p className="text-white">
                        {formatDate(selectedItem.date)} at {formatTime(selectedItem.date)}
                      </p>
                    </div>
                    <div>
                      <Label className="text-white/60">Duration</Label>
                      <p className="text-white">{selectedItem.duration} minutes</p>
                    </div>
                    <div className="col-span-2">
                      <Label className="text-white/60">Attendees</Label>
                      <div className="flex flex-wrap gap-2 mt-2">
                        {selectedItem.attendees.map((attendee: string, i: number) => (
                          <Badge key={i} variant="secondary" className="bg-white/10 text-white">
                            {attendee}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    {selectedItem.meetingUrl && (
                      <div className="col-span-2">
                        <Label className="text-white/60">Meeting Link</Label>
                        <a href={selectedItem.meetingUrl} target="_blank" rel="noopener noreferrer" 
                           className="text-blue-400 hover:text-blue-300 underline">
                          {selectedItem.meetingUrl}
                        </a>
                      </div>
                    )}
                  </>
                )}
                
                {itemType === 'invoice' && (
                  <>
                    <div>
                      <Label className="text-white/60">Invoice Number</Label>
                      <p className="text-white font-mono">{selectedItem.invoiceNumber}</p>
                    </div>
                    <div>
                      <Label className="text-white/60">Client</Label>
                      <p className="text-white">{selectedItem.clientName}</p>
                    </div>
                    <div>
                      <Label className="text-white/60">Amount</Label>
                      <p className="text-white text-xl font-bold">
                        {formatCurrency(selectedItem.amount, selectedItem.currency)}
                      </p>
                    </div>
                    <div>
                      <Label className="text-white/60">Status</Label>
                      <Badge className={`${getInvoiceStatusColor(selectedItem.status)}`}>
                        {selectedItem.status}
                      </Badge>
                    </div>
                    <div>
                      <Label className="text-white/60">Issue Date</Label>
                      <p className="text-white">{formatDate(selectedItem.issueDate)}</p>
                    </div>
                    <div>
                      <Label className="text-white/60">Due Date</Label>
                      <p className="text-white">{formatDate(selectedItem.dueDate)}</p>
                    </div>
                    <div className="col-span-2">
                      <Label className="text-white/60">Items</Label>
                      <div className="mt-2 space-y-2">
                        {selectedItem.items?.map((item: any, i: number) => (
                          <div key={i} className="flex justify-between items-center p-2 bg-white/5 rounded-lg">
                            <div>
                              <span className="text-white">{item.description}</span>
                              <span className="text-white/60 text-sm ml-2">
                                ({item.quantity} × {formatCurrency(item.rate)})
                              </span>
                            </div>
                            <span className="text-white font-medium">
                              {formatCurrency(item.amount)}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                    {selectedItem.paidDate && (
                      <div className="col-span-2">
                        <Label className="text-white/60">Paid Date</Label>
                        <p className="text-green-400">{formatDate(selectedItem.paidDate)}</p>
                      </div>
                    )}
                  </>
                )}
              </div>
            </div>
          )}
          
          <DialogFooter>
            <Button 
              variant="outline" 
              onClick={() => setIsDetailOpen(false)}
              className="bg-gray-800 border-gray-600 text-white hover:bg-gray-700"
            >
              Close
            </Button>
            <Button className="bg-blue-600 hover:bg-blue-700 text-white">
              <Edit2 className="w-4 h-4 mr-2" />
              Edit
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Add New Modal */}
      <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
        <DialogContent className="bg-gray-900/95 backdrop-blur-xl border-gray-700 text-white max-w-2xl">
          <DialogHeader>
            <DialogTitle className="text-2xl text-white">
              {itemType === 'task' && 'Add New Task'}
              {itemType === 'followup' && 'Add New Follow-up'}
              {itemType === 'meeting' && 'Schedule Meeting'}
              {itemType === 'invoice' && 'Create Invoice'}
            </DialogTitle>
          </DialogHeader>
          
          <div className="space-y-4 py-4">
            <div>
              <Label className="text-white/80">Title</Label>
              <Input 
                placeholder="Enter title..." 
                className="bg-gray-800 border-gray-600 text-white mt-2"
              />
            </div>
            
            <div>
              <Label className="text-white/80">Description</Label>
              <Textarea 
                placeholder="Enter description..." 
                className="bg-gray-800 border-gray-600 text-white mt-2"
              />
            </div>
            
            {/* Additional fields based on type */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label className="text-white/80">
                  {itemType === 'task' && 'Client'}
                  {itemType === 'followup' && 'Lead'}
                  {itemType === 'meeting' && 'Client'}
                </Label>
                <Select>
                  <SelectTrigger className="bg-gray-800 border-gray-600 text-white mt-2">
                    <SelectValue placeholder="Select..." />
                  </SelectTrigger>
                      <SelectContent className="bg-gray-800 border-gray-600 text-white">
                        <SelectItem value="1" className="text-white hover:bg-gray-700 focus:bg-gray-700">Acme Corp</SelectItem>
                        <SelectItem value="2" className="text-white hover:bg-gray-700 focus:bg-gray-700">Tech Startup</SelectItem>
                        <SelectItem value="3" className="text-white hover:bg-gray-700 focus:bg-gray-700">FinanceFlow</SelectItem>
                      </SelectContent>
                </Select>
              </div>
              
              <div>
                <Label className="text-white/80">
                  {itemType === 'task' && 'Priority'}
                  {itemType === 'followup' && 'Type'}
                  {itemType === 'meeting' && 'Type'}
                </Label>
                <Select>
                  <SelectTrigger className="bg-gray-800 border-gray-600 text-white mt-2">
                    <SelectValue placeholder="Select..." />
                  </SelectTrigger>
                  <SelectContent className="bg-gray-800 border-gray-600 text-white">
                    {itemType === 'task' && (
                      <>
                        <SelectItem value="high" className="text-white hover:bg-gray-700 focus:bg-gray-700">High</SelectItem>
                        <SelectItem value="medium" className="text-white hover:bg-gray-700 focus:bg-gray-700">Medium</SelectItem>
                        <SelectItem value="low" className="text-white hover:bg-gray-700 focus:bg-gray-700">Low</SelectItem>
                      </>
                    )}
                    {itemType === 'followup' && (
                      <>
                        <SelectItem value="call" className="text-white hover:bg-gray-700 focus:bg-gray-700">Call</SelectItem>
                        <SelectItem value="email" className="text-white hover:bg-gray-700 focus:bg-gray-700">Email</SelectItem>
                        <SelectItem value="meeting" className="text-white hover:bg-gray-700 focus:bg-gray-700">Meeting</SelectItem>
                        <SelectItem value="proposal" className="text-white hover:bg-gray-700 focus:bg-gray-700">Proposal</SelectItem>
                      </>
                    )}
                    {itemType === 'meeting' && (
                      <>
                        <SelectItem value="video" className="text-white hover:bg-gray-700 focus:bg-gray-700">Video Call</SelectItem>
                        <SelectItem value="in-person" className="text-white hover:bg-gray-700 focus:bg-gray-700">In Person</SelectItem>
                        <SelectItem value="call" className="text-white hover:bg-gray-700 focus:bg-gray-700">Phone Call</SelectItem>
                        <SelectItem value="presentation" className="text-white hover:bg-gray-700 focus:bg-gray-700">Presentation</SelectItem>
                      </>
                    )}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
          
          <DialogFooter>
            <Button 
              variant="outline" 
              onClick={() => setIsAddOpen(false)}
              className="bg-gray-800 border-gray-600 text-white hover:bg-gray-700"
            >
              Cancel
            </Button>
            <Button className="bg-blue-600 hover:bg-blue-700 text-white">
              <Plus className="w-4 h-4 mr-2" />
              Create
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <style jsx>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-20px);
          }
        }
        .animate-float {
          animation: float linear infinite;
        }
      `}</style>
    </div>
  )
}