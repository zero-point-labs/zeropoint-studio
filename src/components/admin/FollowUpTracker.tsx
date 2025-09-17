"use client"

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  CheckCircle2,
  Circle,
  Plus,
  Clock,
  UserCheck,
  AlertCircle,
  Trash2,
  Calendar,
  X,
  FileText,
  Bell,
  Building2,
  FolderOpen,
  ChevronRight,
  CalendarDays,
  Star,
  Filter,
  Phone,
  Mail,
  MessageSquare
} from "lucide-react";

interface FollowUp {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  leadId: number;
  leadName: string;
  contactPerson: string;
  opportunityId?: number;
  opportunityTitle?: string;
  type: 'call' | 'email' | 'meeting' | 'demo' | 'proposal' | 'check-in';
  priority: 'low' | 'medium' | 'high';
  dueDate?: Date;
  createdAt: Date;
  completedAt?: Date;
}

// Mock data for leads and potential opportunities
const mockLeadsWithOpportunities = [
  {
    id: 1,
    name: "TechStart Inc.",
    contactPerson: "Sarah Martinez",
    email: "sarah@techstart.com",
    phone: "+1 (555) 123-4567",
    status: 'new',
    source: 'website',
    estimatedValue: 25000,
    opportunities: [
      { id: 1, title: "E-commerce Platform Development" },
      { id: 2, title: "Mobile App MVP" }
    ]
  },
  {
    id: 2,
    name: "GreenTech Solutions", 
    contactPerson: "Michael Chen",
    email: "michael@greentech.com",
    phone: "+1 (555) 987-6543",
    status: 'contacted',
    source: 'referral',
    estimatedValue: 45000,
    opportunities: [
      { id: 3, title: "Sustainability Dashboard" },
      { id: 4, title: "Carbon Tracking System" }
    ]
  },
  {
    id: 3,
    name: "Digital Dynamics",
    contactPerson: "Emma Rodriguez",
    email: "emma@digitaldynamics.com",
    phone: "+1 (555) 456-7890",
    status: 'qualified',
    source: 'linkedin',
    estimatedValue: 35000,
    opportunities: [
      { id: 5, title: "Marketing Website Redesign" },
      { id: 6, title: "CRM Integration" }
    ]
  },
  {
    id: 4,
    name: "FinanceFlow",
    contactPerson: "David Kim",
    email: "david@financeflow.com",
    phone: "+1 (555) 789-0123",
    status: 'proposal',
    source: 'cold-outreach',
    estimatedValue: 60000,
    opportunities: [
      { id: 7, title: "Financial Dashboard Platform" },
      { id: 8, title: "Payment Processing Integration" }
    ]
  },
  {
    id: 5,
    name: "HealthTech Innovations",
    contactPerson: "Lisa Wang",
    email: "lisa@healthtech.com",
    phone: "+1 (555) 321-0987",
    status: 'new',
    source: 'social-media',
    estimatedValue: 50000,
    opportunities: [
      { id: 9, title: "Patient Management System" },
      { id: 10, title: "Telemedicine Platform" }
    ]
  }
];

export function FollowUpTracker() {
  const [followUps, setFollowUps] = useState<FollowUp[]>([
    {
      id: '1',
      title: 'Initial discovery call',
      description: 'Schedule a call to understand their requirements and pain points',
      completed: false,
      leadId: 1,
      leadName: 'TechStart Inc.',
      contactPerson: 'Sarah Martinez',
      opportunityId: 1,
      opportunityTitle: 'E-commerce Platform Development',
      type: 'call',
      priority: 'high',
      dueDate: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000), // 1 day from now
      createdAt: new Date(),
    },
    {
      id: '2',
      title: 'Send project proposal',
      description: 'Lead showed interest in sustainability dashboard, need to send detailed proposal',
      completed: false,
      leadId: 2,
      leadName: 'GreenTech Solutions',
      contactPerson: 'Michael Chen',
      opportunityId: 3,
      opportunityTitle: 'Sustainability Dashboard',
      type: 'proposal',
      priority: 'high',
      dueDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000), // 2 days from now
      createdAt: new Date(Date.now() - 1 * 60 * 60 * 1000), // 1 hour ago
    },
    {
      id: '3',
      title: 'Demo presentation completed',
      completed: true,
      leadId: 3,
      leadName: 'Digital Dynamics',
      contactPerson: 'Emma Rodriguez',
      opportunityId: 5,
      opportunityTitle: 'Marketing Website Redesign',
      type: 'demo',
      priority: 'medium',
      createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
      completedAt: new Date(Date.now() - 1 * 60 * 60 * 1000), // 1 hour ago
    },
    {
      id: '4',
      title: 'Follow up on proposal response',
      description: 'Proposal sent 3 days ago, need to follow up on their decision',
      completed: false,
      leadId: 4,
      leadName: 'FinanceFlow',
      contactPerson: 'David Kim',
      opportunityId: 7,
      opportunityTitle: 'Financial Dashboard Platform',
      type: 'email',
      priority: 'high',
      dueDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000), // 1 day overdue
      createdAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000), // 4 days ago
    },
    {
      id: '5',
      title: 'Qualification call',
      description: 'New lead from social media, need to qualify their budget and timeline',
      completed: false,
      leadId: 5,
      leadName: 'HealthTech Innovations',
      contactPerson: 'Lisa Wang',
      opportunityId: 9,
      opportunityTitle: 'Patient Management System',
      type: 'call',
      priority: 'medium',
      dueDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000), // 3 days from now
      createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
    }
  ]);
  
  const [isAddFollowUpOpen, setIsAddFollowUpOpen] = useState(false);
  const [selectedLeadId, setSelectedLeadId] = useState<number | null>(null);
  const [newFollowUp, setNewFollowUp] = useState({
    title: '',
    description: '',
    leadId: 0,
    opportunityId: 0,
    type: 'call' as 'call' | 'email' | 'meeting' | 'demo' | 'proposal' | 'check-in',
    priority: 'medium' as 'low' | 'medium' | 'high',
    dueDate: ''
  });

  const selectedLead = mockLeadsWithOpportunities.find(c => c.id === selectedLeadId);
  const availableOpportunities = selectedLead?.opportunities || [];

  const addFollowUp = () => {
    if (newFollowUp.title.trim() && newFollowUp.leadId) {
      const lead = mockLeadsWithOpportunities.find(c => c.id === newFollowUp.leadId);
      const opportunity = lead?.opportunities.find(p => p.id === newFollowUp.opportunityId);
      
      if (lead) {
        const followUp: FollowUp = {
          id: Date.now().toString(),
          title: newFollowUp.title,
          description: newFollowUp.description || undefined,
          completed: false,
          leadId: newFollowUp.leadId,
          leadName: lead.name,
          contactPerson: lead.contactPerson,
          opportunityId: newFollowUp.opportunityId || undefined,
          opportunityTitle: opportunity?.title || undefined,
          type: newFollowUp.type,
          priority: newFollowUp.priority,
          dueDate: newFollowUp.dueDate ? new Date(newFollowUp.dueDate) : undefined,
          createdAt: new Date()
        };
        
        setFollowUps([followUp, ...followUps]);
        setNewFollowUp({ title: '', description: '', leadId: 0, opportunityId: 0, type: 'call', priority: 'medium', dueDate: '' });
        setSelectedLeadId(null);
        setIsAddFollowUpOpen(false);
      }
    }
  };

  const toggleFollowUp = (id: string) => {
    setFollowUps(followUps.map(followUp => 
      followUp.id === id ? { 
        ...followUp, 
        completed: !followUp.completed,
        completedAt: !followUp.completed ? new Date() : undefined
      } : followUp
    ));
  };

  const deleteFollowUp = (id: string) => {
    setFollowUps(followUps.filter(followUp => followUp.id !== id));
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-500/10 text-red-400 border-red-500/20';
      case 'medium': return 'bg-orange-500/10 text-orange-400 border-orange-500/20';
      case 'low': return 'bg-green-500/10 text-green-400 border-green-500/20';
      default: return 'bg-purple-200/10 text-purple-200/60 border-purple-200/20';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'call': return <Phone className="h-2.5 w-2.5 text-blue-400" />;
      case 'email': return <Mail className="h-2.5 w-2.5 text-green-400" />;
      case 'meeting': return <Calendar className="h-2.5 w-2.5 text-purple-400" />;
      case 'demo': return <MessageSquare className="h-2.5 w-2.5 text-orange-400" />;
      case 'proposal': return <FileText className="h-2.5 w-2.5 text-yellow-400" />;
      case 'check-in': return <UserCheck className="h-2.5 w-2.5 text-teal-400" />;
      default: return <Bell className="h-2.5 w-2.5 text-gray-400" />;
    }
  };

  const getFollowUpsByStatus = () => {
    const upcoming = followUps.filter(f => !f.completed && f.dueDate && new Date(f.dueDate) > new Date());
    const overdue = followUps.filter(f => !f.completed && f.dueDate && new Date(f.dueDate) <= new Date());
    const noDueDate = followUps.filter(f => !f.completed && !f.dueDate);
    const completed = followUps.filter(f => f.completed);
    
    return { upcoming, overdue, noDueDate, completed };
  };

  const { upcoming, overdue, noDueDate, completed } = getFollowUpsByStatus();
  const activeFollowUps = upcoming.length + overdue.length + noDueDate.length;

  const formatDueDate = (date: Date) => {
    const now = new Date();
    const diffTime = date.getTime() - now.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays < 0) return `${Math.abs(diffDays)} days overdue`;
    if (diffDays === 0) return 'Due today';
    if (diffDays === 1) return 'Due tomorrow';
    return `Due in ${diffDays} days`;
  };

  const FollowUpItem = ({ followUp, isOverdue = false }: { followUp: FollowUp; isOverdue?: boolean }) => (
    <div className={`group transition-all hover:bg-gray-800/20 rounded-lg border-l border ${
      isOverdue ? 'border-l-red-500 border-red-900/20' : 
      followUp.priority === 'high' ? 'border-l-red-400 border-red-900/10' :
      followUp.priority === 'medium' ? 'border-l-orange-400 border-orange-900/10' :
      'border-l-green-400 border-green-900/10'
    } border-gray-700/20`}>
      <div className="p-2.5">
        <div className="flex items-start space-x-2">
          <button
            onClick={() => toggleFollowUp(followUp.id)}
            className="flex-shrink-0 mt-0.5 p-0.5 rounded-full hover:bg-gray-800/50"
          >
            {followUp.completed ? (
              <CheckCircle2 className="h-3.5 w-3.5 text-green-500" />
            ) : (
              <Circle className={`h-3.5 w-3.5 transition-colors ${
                isOverdue ? 'text-red-400 hover:text-red-300' : 
                'text-purple-400 hover:text-purple-300'
              }`} />
            )}
          </button>
          
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <h4 className={`font-medium text-sm leading-tight ${
                  followUp.completed ? 'text-purple-200/60 line-through' : 'text-purple-50'
                }`}>
                  {followUp.title}
                </h4>
                {followUp.description && (
                  <p className="text-xs text-purple-200/50 mt-0.5 line-clamp-1">
                    {followUp.description}
                  </p>
                )}
              </div>
              
              <button
                onClick={() => deleteFollowUp(followUp.id)}
                className="opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-red-900/20 rounded text-purple-200/40 hover:text-red-400"
              >
                <Trash2 className="h-3 w-3" />
              </button>
            </div>
            
            <div className="flex items-center justify-between mt-1.5">
              <div className="flex items-center space-x-1.5 text-xs text-purple-200/60">
                <span className="flex items-center space-x-1">
                  {getTypeIcon(followUp.type)}
                  <span className="capitalize">{followUp.type}</span>
                </span>
                <span className="text-purple-200/30">·</span>
                <span className="flex items-center space-x-1">
                  <Building2 className="h-2.5 w-2.5 text-blue-400" />
                  <span>{followUp.leadName}</span>
                </span>
                <span className="text-purple-200/30">·</span>
                <span className="text-purple-200/70">{followUp.contactPerson}</span>
                {followUp.opportunityTitle && (
                  <>
                    <span className="text-purple-200/30">·</span>
                    <span className="flex items-center space-x-1">
                      <FolderOpen className="h-2.5 w-2.5 text-orange-400" />
                      <span>{followUp.opportunityTitle}</span>
                    </span>
                  </>
                )}
              </div>
              
              <div className="flex items-center space-x-1">
                <div className={`w-1.5 h-1.5 rounded-full ${
                  followUp.priority === 'high' ? 'bg-red-500' :
                  followUp.priority === 'medium' ? 'bg-orange-500' : 'bg-green-500'
                }`}></div>
                {followUp.dueDate && (
                  <span className={`text-xs flex items-center space-x-0.5 ${
                    isOverdue ? 'text-red-400' : 'text-purple-200/60'
                  }`}>
                    <Clock className="h-2.5 w-2.5" />
                    <span>{formatDueDate(followUp.dueDate)}</span>
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <Card className="bg-gray-800/40 border-gray-700/60 backdrop-blur-sm shadow-lg">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center shadow-md shadow-blue-500/20">
              <UserCheck className="h-4 w-4 text-purple-50" />
            </div>
            <div>
              <CardTitle className="text-lg text-purple-50">Follow-up Management</CardTitle>
              <div className="flex items-center space-x-2 text-xs text-purple-200/60 mt-0.5">
                <span className="flex items-center space-x-1">
                  <div className="w-1.5 h-1.5 bg-blue-500 rounded-full"></div>
                  <span>{activeFollowUps} active</span>
                </span>
                {overdue.length > 0 && (
                  <>
                    <span className="text-purple-200/30">·</span>
                    <span className="flex items-center space-x-1 text-red-400">
                      <div className="w-1.5 h-1.5 bg-red-500 rounded-full"></div>
                      <span>{overdue.length} overdue</span>
                    </span>
                  </>
                )}
                <span className="text-purple-200/30">·</span>
                <span className="flex items-center space-x-1">
                  <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
                  <span>{completed.length} completed</span>
                </span>
              </div>
            </div>
          </div>
          
          <Dialog open={isAddFollowUpOpen} onOpenChange={setIsAddFollowUpOpen}>
            <DialogTrigger asChild>
              <Button className="bg-blue-600 hover:bg-blue-700 text-purple-50 shadow-md" size="sm">
                <Plus className="h-3.5 w-3.5 mr-1.5" />
                Add Follow-up
              </Button>
            </DialogTrigger>
            <DialogContent className="bg-gray-900 border-gray-700 text-purple-50 max-w-2xl">
              <DialogHeader>
                <DialogTitle className="text-xl text-purple-50 flex items-center">
                  <Star className="h-5 w-5 mr-2 text-blue-400" />
                  Create New Follow-up
                </DialogTitle>
              </DialogHeader>
              
              <div className="grid gap-6 py-6">
                <div className="grid grid-cols-1 gap-4">
                  <div>
                    <Label className="text-sm font-medium text-gray-300 mb-2 block">
                      Follow-up Title *
                    </Label>
                    <Input
                      value={newFollowUp.title}
                      onChange={(e) => setNewFollowUp({...newFollowUp, title: e.target.value})}
                      placeholder="What needs to be followed up on?"
                      className="bg-gray-800/50 border-gray-600/50 text-gray-200 focus:border-blue-500/50 h-10"
                    />
                  </div>
                  
                  <div>
                    <Label className="text-sm font-medium text-gray-300 mb-2 block">
                      Description
                    </Label>
                    <Textarea
                      value={newFollowUp.description}
                      onChange={(e) => setNewFollowUp({...newFollowUp, description: e.target.value})}
                      placeholder="Add any additional details or context..."
                      className="bg-gray-800/50 border-gray-600/50 text-gray-200 focus:border-blue-500/50 min-h-[80px]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="text-sm font-medium text-gray-300 mb-2 block">
                      Lead *
                    </Label>
                    <Select 
                      value={newFollowUp.leadId.toString()} 
                      onValueChange={(value) => {
                        const leadId = parseInt(value);
                        setNewFollowUp({...newFollowUp, leadId, opportunityId: 0});
                        setSelectedLeadId(leadId);
                      }}
                    >
                      <SelectTrigger className="bg-gray-800/50 border-gray-600/50 text-gray-200 focus:border-blue-500/50 h-10">
                        <SelectValue placeholder="Select lead" />
                      </SelectTrigger>
                      <SelectContent className="bg-gray-800 border-gray-600">
                        {mockLeadsWithOpportunities.map(lead => (
                          <SelectItem key={lead.id} value={lead.id.toString()}>
                            <div className="flex flex-col">
                              <span className="font-medium">{lead.name}</span>
                              <span className="text-xs text-gray-400">{lead.contactPerson}</span>
                            </div>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div>
                    <Label className="text-sm font-medium text-gray-300 mb-2 block">
                      Opportunity
                    </Label>
                    <Select 
                      value={newFollowUp.opportunityId.toString()} 
                      onValueChange={(value) => setNewFollowUp({...newFollowUp, opportunityId: parseInt(value)})}
                      disabled={!selectedLeadId}
                    >
                      <SelectTrigger className="bg-gray-800/50 border-gray-600/50 text-gray-200 focus:border-blue-500/50 h-10">
                        <SelectValue placeholder="Select opportunity (optional)" />
                      </SelectTrigger>
                      <SelectContent className="bg-gray-800 border-gray-600">
                        <SelectItem value="0">No specific opportunity</SelectItem>
                        {availableOpportunities.map(opportunity => (
                          <SelectItem key={opportunity.id} value={opportunity.id.toString()}>
                            {opportunity.title}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <Label className="text-sm font-medium text-gray-300 mb-2 block">
                      Type
                    </Label>
                    <Select 
                      value={newFollowUp.type} 
                      onValueChange={(value: 'call' | 'email' | 'meeting' | 'demo' | 'proposal' | 'check-in') => setNewFollowUp({...newFollowUp, type: value})}
                    >
                      <SelectTrigger className="bg-gray-800/50 border-gray-600/50 text-gray-200 focus:border-blue-500/50 h-10">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="bg-gray-800 border-gray-600">
                        <SelectItem value="call">
                          <div className="flex items-center space-x-2">
                            <Phone className="h-3 w-3 text-blue-400" />
                            <span>Phone Call</span>
                          </div>
                        </SelectItem>
                        <SelectItem value="email">
                          <div className="flex items-center space-x-2">
                            <Mail className="h-3 w-3 text-green-400" />
                            <span>Email</span>
                          </div>
                        </SelectItem>
                        <SelectItem value="meeting">
                          <div className="flex items-center space-x-2">
                            <Calendar className="h-3 w-3 text-purple-400" />
                            <span>Meeting</span>
                          </div>
                        </SelectItem>
                        <SelectItem value="demo">
                          <div className="flex items-center space-x-2">
                            <MessageSquare className="h-3 w-3 text-orange-400" />
                            <span>Demo</span>
                          </div>
                        </SelectItem>
                        <SelectItem value="proposal">
                          <div className="flex items-center space-x-2">
                            <FileText className="h-3 w-3 text-yellow-400" />
                            <span>Proposal</span>
                          </div>
                        </SelectItem>
                        <SelectItem value="check-in">
                          <div className="flex items-center space-x-2">
                            <UserCheck className="h-3 w-3 text-teal-400" />
                            <span>Check-in</span>
                          </div>
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div>
                    <Label className="text-sm font-medium text-gray-300 mb-2 block">
                      Priority
                    </Label>
                    <Select 
                      value={newFollowUp.priority} 
                      onValueChange={(value: 'low' | 'medium' | 'high') => setNewFollowUp({...newFollowUp, priority: value})}
                    >
                      <SelectTrigger className="bg-gray-800/50 border-gray-600/50 text-gray-200 focus:border-blue-500/50 h-10">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="bg-gray-800 border-gray-600">
                        <SelectItem value="low">
                          <div className="flex items-center space-x-2">
                            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                            <span>Low Priority</span>
                          </div>
                        </SelectItem>
                        <SelectItem value="medium">
                          <div className="flex items-center space-x-2">
                            <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                            <span>Medium Priority</span>
                          </div>
                        </SelectItem>
                        <SelectItem value="high">
                          <div className="flex items-center space-x-2">
                            <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                            <span>High Priority</span>
                          </div>
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div>
                    <Label className="text-sm font-medium text-gray-300 mb-2 block">
                      Due Date
                    </Label>
                    <Input
                      type="date"
                      value={newFollowUp.dueDate}
                      onChange={(e) => setNewFollowUp({...newFollowUp, dueDate: e.target.value})}
                      className="bg-gray-800/50 border-gray-600/50 text-gray-200 focus:border-blue-500/50 h-10"
                    />
                  </div>
                </div>
              </div>
              
              <DialogFooter className="flex justify-end space-x-3">
                <Button 
                  variant="outline"
                  onClick={() => setIsAddFollowUpOpen(false)}
                  className="bg-gray-800/50 border-gray-600 text-gray-300 hover:text-blue-400 hover:border-blue-500/50"
                >
                  Cancel
                </Button>
                <Button 
                  onClick={addFollowUp}
                  disabled={!newFollowUp.title.trim() || !newFollowUp.leadId}
                  className="bg-blue-600 hover:bg-blue-700 text-purple-50 shadow-lg"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Create Follow-up
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </CardHeader>

      <CardContent className="pt-0 pb-4 space-y-2.5">
        {/* Overdue Follow-ups */}
        {overdue.length > 0 && (
          <div>
            <div className="flex items-center space-x-1.5 mb-1.5 px-0.5">
              <AlertCircle className="h-3 w-3 text-red-400" />
              <span className="text-xs font-medium text-red-400">Overdue</span>
              <span className="text-xs text-red-400/60">({overdue.length})</span>
            </div>
            <div className="space-y-1">
              {overdue.map((followUp) => (
                <FollowUpItem key={followUp.id} followUp={followUp} isOverdue={true} />
              ))}
            </div>
          </div>
        )}
        
        {/* Upcoming Follow-ups */}
        {upcoming.length > 0 && (
          <div>
            <div className="flex items-center space-x-1.5 mb-1.5 px-0.5">
              <CalendarDays className="h-3 w-3 text-blue-400" />
              <span className="text-xs font-medium text-purple-50">Upcoming</span>
              <span className="text-xs text-purple-200/60">({upcoming.length})</span>
            </div>
            <div className="space-y-1">
              {upcoming.map((followUp) => (
                <FollowUpItem key={followUp.id} followUp={followUp} />
              ))}
            </div>
          </div>
        )}
        
        {/* Follow-ups without due date */}
        {noDueDate.length > 0 && (
          <div>
            <div className="flex items-center space-x-1.5 mb-1.5 px-0.5">
              <FileText className="h-3 w-3 text-cyan-400" />
              <span className="text-xs font-medium text-purple-50">Other</span>
              <span className="text-xs text-purple-200/60">({noDueDate.length})</span>
            </div>
            <div className="space-y-1">
              {noDueDate.map((followUp) => (
                <FollowUpItem key={followUp.id} followUp={followUp} />
              ))}
            </div>
          </div>
        )}
        
        {activeFollowUps === 0 && (
          <div className="text-center py-4">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center mx-auto mb-1.5">
              <UserCheck className="h-4 w-4 text-purple-50" />
            </div>
            <p className="text-sm text-purple-50 mb-0.5">All caught up!</p>
            <p className="text-xs text-purple-200/60 mb-2">No active follow-ups at the moment.</p>
            <Button 
              onClick={() => setIsAddFollowUpOpen(true)}
              className="bg-blue-600 hover:bg-blue-700 text-purple-50"
              size="sm"
            >
              <Plus className="h-3.5 w-3.5 mr-1.5" />
              Add Follow-up
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
