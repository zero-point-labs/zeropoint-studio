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
  Calendar,
  AlertCircle,
  Trash2,
  X,
  FileText,
  Bell,
  Building2,
  FolderOpen,
  ChevronRight,
  CalendarDays,
  Star,
  Filter,
  Video,
  MapPin,
  Users,
  User,
  UserPlus,
  Briefcase
} from "lucide-react";

interface Meeting {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  contactId: number;
  contactName: string;
  contactType: 'client' | 'lead' | 'other';
  projectId?: number;
  projectTitle?: string;
  type: 'zoom' | 'physical';
  location?: string; // Zoom link or physical address
  priority: 'low' | 'medium' | 'high';
  scheduledDate: Date;
  duration: number; // in minutes
  createdAt: Date;
  completedAt?: Date;
  attendees?: string[];
}

// Mock data for contacts and their projects
const mockContactsWithProjects = [
  {
    id: 1,
    name: "John Smith - Acme Corp",
    type: 'client' as const,
    projects: [
      { id: 1, title: "Corporate Website Redesign" },
      { id: 2, title: "E-commerce Platform" },
      { id: 3, title: "Mobile App Development" }
    ]
  },
  {
    id: 2,
    name: "Sarah Johnson - Global Innovations", 
    type: 'client' as const,
    projects: [
      { id: 4, title: "Manufacturing Portal" },
      { id: 5, title: "Inventory Management System" }
    ]
  },
  {
    id: 3,
    name: "Michael Chen - Digital Dynamics",
    type: 'lead' as const,
    projects: []
  },
  {
    id: 4,
    name: "Emma Rodriguez - StartupX",
    type: 'lead' as const,
    projects: []
  },
  {
    id: 5,
    name: "David Wilson - Tech Consultant",
    type: 'other' as const,
    projects: []
  }
];

export function MeetingTracker() {
  const [meetings, setMeetings] = useState<Meeting[]>([
    {
      id: '1',
      title: 'Project kickoff meeting',
      description: 'Initial project discussion and requirements gathering',
      completed: false,
      contactId: 1,
      contactName: 'John Smith - Acme Corp',
      contactType: 'client',
      projectId: 1,
      projectTitle: 'Corporate Website Redesign',
      type: 'zoom',
      location: 'https://zoom.us/j/123456789',
      priority: 'high',
      scheduledDate: new Date(Date.now() + 2 * 60 * 60 * 1000), // 2 hours from now
      duration: 60,
      createdAt: new Date(),
      attendees: ['john@acme.com', 'team@agency.com']
    },
    {
      id: '2',
      title: 'Sales presentation',
      description: 'Pitch our services and discuss potential collaboration',
      completed: false,
      contactId: 3,
      contactName: 'Michael Chen - Digital Dynamics',
      contactType: 'lead',
      type: 'physical',
      location: '123 Business Center, Suite 400, Downtown',
      priority: 'medium',
      scheduledDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000), // 2 days from now
      duration: 45,
      createdAt: new Date(Date.now() - 1 * 60 * 60 * 1000), // 1 hour ago
      attendees: ['michael@digitaldynamics.com']
    },
    {
      id: '3',
      title: 'Weekly project review',
      completed: true,
      contactId: 2,
      contactName: 'Sarah Johnson - Global Innovations',
      contactType: 'client',
      projectId: 4,
      projectTitle: 'Manufacturing Portal',
      type: 'zoom',
      location: 'https://zoom.us/j/987654321',
      priority: 'low',
      scheduledDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
      duration: 30,
      createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), // 3 days ago
      completedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
      attendees: ['sarah@globalinnovations.com', 'team@agency.com']
    },
    {
      id: '4',
      title: 'Consultation call',
      description: 'Technical consultation and advice session',
      completed: false,
      contactId: 5,
      contactName: 'David Wilson - Tech Consultant',
      contactType: 'other',
      type: 'zoom',
      location: 'https://zoom.us/j/456789123',
      priority: 'medium',
      scheduledDate: new Date(Date.now() - 1 * 60 * 60 * 1000), // 1 hour overdue
      duration: 90,
      createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
      attendees: ['david@techconsult.com']
    }
  ]);
  
  const [isAddMeetingOpen, setIsAddMeetingOpen] = useState(false);
  const [selectedContactId, setSelectedContactId] = useState<number | null>(null);
  const [newMeeting, setNewMeeting] = useState({
    title: '',
    description: '',
    contactId: 0,
    projectId: 0,
    type: 'zoom' as 'zoom' | 'physical',
    location: '',
    priority: 'medium' as 'low' | 'medium' | 'high',
    scheduledDate: '',
    scheduledTime: '',
    duration: 60
  });

  const selectedContact = mockContactsWithProjects.find(c => c.id === selectedContactId);
  const availableProjects = selectedContact?.projects || [];

  const addMeeting = () => {
    if (newMeeting.title.trim() && newMeeting.contactId && newMeeting.scheduledDate && newMeeting.scheduledTime) {
      const contact = mockContactsWithProjects.find(c => c.id === newMeeting.contactId);
      const project = contact?.projects.find(p => p.id === newMeeting.projectId);
      
      if (contact) {
        const scheduledDateTime = new Date(`${newMeeting.scheduledDate}T${newMeeting.scheduledTime}`);
        
        const meeting: Meeting = {
          id: Date.now().toString(),
          title: newMeeting.title,
          description: newMeeting.description || undefined,
          completed: false,
          contactId: newMeeting.contactId,
          contactName: contact.name,
          contactType: contact.type,
          projectId: newMeeting.projectId || undefined,
          projectTitle: project?.title || undefined,
          type: newMeeting.type,
          location: newMeeting.location || undefined,
          priority: newMeeting.priority,
          scheduledDate: scheduledDateTime,
          duration: newMeeting.duration,
          createdAt: new Date()
        };
        
        setMeetings([meeting, ...meetings]);
        setNewMeeting({ 
          title: '', 
          description: '', 
          contactId: 0, 
          projectId: 0, 
          type: 'zoom', 
          location: '',
          priority: 'medium', 
          scheduledDate: '',
          scheduledTime: '',
          duration: 60
        });
        setSelectedContactId(null);
        setIsAddMeetingOpen(false);
      }
    }
  };

  const toggleMeeting = (id: string) => {
    setMeetings(meetings.map(meeting => 
      meeting.id === id ? { 
        ...meeting, 
        completed: !meeting.completed,
        completedAt: !meeting.completed ? new Date() : undefined
      } : meeting
    ));
  };

  const deleteMeeting = (id: string) => {
    setMeetings(meetings.filter(meeting => meeting.id !== id));
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-500/10 text-red-400 border-red-500/20';
      case 'medium': return 'bg-orange-500/10 text-orange-400 border-orange-500/20';
      case 'low': return 'bg-green-500/10 text-green-400 border-green-500/20';
      default: return 'bg-purple-200/10 text-purple-200/60 border-purple-200/20';
    }
  };

  const getContactTypeIcon = (type: string) => {
    switch (type) {
      case 'client': return <Building2 className="h-2.5 w-2.5 text-blue-400" />;
      case 'lead': return <UserPlus className="h-2.5 w-2.5 text-green-400" />;
      case 'other': return <User className="h-2.5 w-2.5 text-purple-400" />;
      default: return <Users className="h-2.5 w-2.5 text-gray-400" />;
    }
  };

  const getMeetingsByStatus = () => {
    const now = new Date();
    const upcoming = meetings.filter(m => !m.completed && new Date(m.scheduledDate) > now);
    const overdue = meetings.filter(m => !m.completed && new Date(m.scheduledDate) <= now);
    const completed = meetings.filter(m => m.completed);
    
    return { upcoming, overdue, completed };
  };

  const { upcoming, overdue, completed } = getMeetingsByStatus();
  const activeMeetings = upcoming.length + overdue.length;

  const formatMeetingDate = (date: Date) => {
    const now = new Date();
    const diffTime = date.getTime() - now.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    const diffHours = Math.ceil(diffTime / (1000 * 60 * 60));
    
    if (diffTime < 0) {
      if (Math.abs(diffHours) < 24) {
        return `${Math.abs(diffHours)} hours overdue`;
      }
      return `${Math.abs(diffDays)} days overdue`;
    }
    
    if (diffHours < 24) {
      if (diffHours <= 1) return 'Starting soon';
      return `In ${diffHours} hours`;
    }
    
    if (diffDays === 1) return 'Tomorrow';
    return `In ${diffDays} days`;
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', { 
      hour: 'numeric', 
      minute: '2-digit',
      hour12: true 
    });
  };

  const MeetingItem = ({ meeting, isOverdue = false }: { meeting: Meeting; isOverdue?: boolean }) => (
    <div className={`group transition-all hover:bg-gray-800/20 rounded-lg border-l border ${
      isOverdue ? 'border-l-red-500 border-red-900/20' : 
      meeting.priority === 'high' ? 'border-l-red-400 border-red-900/10' :
      meeting.priority === 'medium' ? 'border-l-orange-400 border-orange-900/10' :
      'border-l-green-400 border-green-900/10'
    } border-gray-700/20`}>
      <div className="p-2.5">
        <div className="flex items-start space-x-2">
          <button
            onClick={() => toggleMeeting(meeting.id)}
            className="flex-shrink-0 mt-0.5 p-0.5 rounded-full hover:bg-gray-800/50"
          >
            {meeting.completed ? (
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
                  meeting.completed ? 'text-purple-200/60 line-through' : 'text-purple-50'
                }`}>
                  {meeting.title}
                </h4>
                {meeting.description && (
                  <p className="text-xs text-purple-200/50 mt-0.5 line-clamp-1">
                    {meeting.description}
                  </p>
                )}
                <div className="flex items-center space-x-1 mt-1 text-xs text-purple-200/60">
                  <Clock className="h-2.5 w-2.5" />
                  <span>{formatTime(meeting.scheduledDate)}</span>
                  <span className="text-purple-200/30">•</span>
                  <span>{meeting.duration}min</span>
                </div>
              </div>
              
              <button
                onClick={() => deleteMeeting(meeting.id)}
                className="opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-red-900/20 rounded text-purple-200/40 hover:text-red-400"
              >
                <Trash2 className="h-3 w-3" />
              </button>
            </div>
            
            <div className="flex items-center justify-between mt-1.5">
              <div className="flex items-center space-x-1.5 text-xs text-purple-200/60">
                <span className="flex items-center space-x-1">
                  {meeting.type === 'zoom' ? 
                    <Video className="h-2.5 w-2.5 text-blue-400" /> : 
                    <MapPin className="h-2.5 w-2.5 text-green-400" />
                  }
                  <span className="capitalize">{meeting.type}</span>
                </span>
                <span className="text-purple-200/30">·</span>
                <span className="flex items-center space-x-1">
                  {getContactTypeIcon(meeting.contactType)}
                  <span className="capitalize">{meeting.contactType}</span>
                </span>
                <span className="text-purple-200/30">·</span>
                <span className="text-purple-200/70">{meeting.contactName.split(' - ')[0]}</span>
                {meeting.projectTitle && (
                  <>
                    <span className="text-purple-200/30">·</span>
                    <span className="flex items-center space-x-1">
                      <FolderOpen className="h-2.5 w-2.5 text-orange-400" />
                      <span>{meeting.projectTitle}</span>
                    </span>
                  </>
                )}
              </div>
              
              <div className="flex items-center space-x-1">
                <div className={`w-1.5 h-1.5 rounded-full ${
                  meeting.priority === 'high' ? 'bg-red-500' :
                  meeting.priority === 'medium' ? 'bg-orange-500' : 'bg-green-500'
                }`}></div>
                <span className={`text-xs ${
                  isOverdue ? 'text-red-400' : 'text-purple-200/60'
                }`}>
                  {formatMeetingDate(meeting.scheduledDate)}
                </span>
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
            <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-indigo-500 rounded-lg flex items-center justify-center shadow-md shadow-purple-500/20">
              <Calendar className="h-4 w-4 text-purple-50" />
            </div>
            <div>
              <CardTitle className="text-lg text-purple-50">Meeting Management</CardTitle>
              <div className="flex items-center space-x-2 text-xs text-purple-200/60 mt-0.5">
                <span className="flex items-center space-x-1">
                  <div className="w-1.5 h-1.5 bg-purple-500 rounded-full"></div>
                  <span>{activeMeetings} active</span>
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
          
          <Dialog open={isAddMeetingOpen} onOpenChange={setIsAddMeetingOpen}>
            <DialogTrigger asChild>
              <Button className="bg-purple-600 hover:bg-purple-700 text-purple-50 shadow-md" size="sm">
                <Plus className="h-3.5 w-3.5 mr-1.5" />
                Schedule Meeting
              </Button>
            </DialogTrigger>
            <DialogContent className="bg-gray-900 border-gray-700 text-purple-50 max-w-2xl">
              <DialogHeader>
                <DialogTitle className="text-xl text-purple-50 flex items-center">
                  <Star className="h-5 w-5 mr-2 text-purple-400" />
                  Schedule New Meeting
                </DialogTitle>
              </DialogHeader>
              
              <div className="grid gap-6 py-6">
                <div className="grid grid-cols-1 gap-4">
                  <div>
                    <Label className="text-sm font-medium text-gray-300 mb-2 block">
                      Meeting Title *
                    </Label>
                    <Input
                      value={newMeeting.title}
                      onChange={(e) => setNewMeeting({...newMeeting, title: e.target.value})}
                      placeholder="What's this meeting about?"
                      className="bg-gray-800/50 border-gray-600/50 text-gray-200 focus:border-purple-500/50 h-10"
                    />
                  </div>
                  
                  <div>
                    <Label className="text-sm font-medium text-gray-300 mb-2 block">
                      Description
                    </Label>
                    <Textarea
                      value={newMeeting.description}
                      onChange={(e) => setNewMeeting({...newMeeting, description: e.target.value})}
                      placeholder="Add agenda, notes, or additional details..."
                      className="bg-gray-800/50 border-gray-600/50 text-gray-200 focus:border-purple-500/50 min-h-[80px]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="text-sm font-medium text-gray-300 mb-2 block">
                      Contact *
                    </Label>
                    <Select 
                      value={newMeeting.contactId.toString()} 
                      onValueChange={(value) => {
                        const contactId = parseInt(value);
                        setNewMeeting({...newMeeting, contactId, projectId: 0});
                        setSelectedContactId(contactId);
                      }}
                    >
                      <SelectTrigger className="bg-gray-800/50 border-gray-600/50 text-gray-200 focus:border-purple-500/50 h-10">
                        <SelectValue placeholder="Select contact" />
                      </SelectTrigger>
                      <SelectContent className="bg-gray-800 border-gray-600">
                        {mockContactsWithProjects.map(contact => (
                          <SelectItem key={contact.id} value={contact.id.toString()}>
                            <div className="flex items-center space-x-2">
                              {getContactTypeIcon(contact.type)}
                              <span>{contact.name}</span>
                            </div>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div>
                    <Label className="text-sm font-medium text-gray-300 mb-2 block">
                      Project
                    </Label>
                    <Select 
                      value={newMeeting.projectId.toString()} 
                      onValueChange={(value) => setNewMeeting({...newMeeting, projectId: parseInt(value)})}
                      disabled={!selectedContactId || availableProjects.length === 0}
                    >
                      <SelectTrigger className="bg-gray-800/50 border-gray-600/50 text-gray-200 focus:border-purple-500/50 h-10">
                        <SelectValue placeholder="Select project (optional)" />
                      </SelectTrigger>
                      <SelectContent className="bg-gray-800 border-gray-600">
                        <SelectItem value="0">No specific project</SelectItem>
                        {availableProjects.map(project => (
                          <SelectItem key={project.id} value={project.id.toString()}>
                            {project.title}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="text-sm font-medium text-gray-300 mb-2 block">
                      Meeting Type *
                    </Label>
                    <Select 
                      value={newMeeting.type} 
                      onValueChange={(value: 'zoom' | 'physical') => setNewMeeting({...newMeeting, type: value})}
                    >
                      <SelectTrigger className="bg-gray-800/50 border-gray-600/50 text-gray-200 focus:border-purple-500/50 h-10">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="bg-gray-800 border-gray-600">
                        <SelectItem value="zoom">
                          <div className="flex items-center space-x-2">
                            <Video className="h-3 w-3 text-blue-400" />
                            <span>Virtual (Zoom/Online)</span>
                          </div>
                        </SelectItem>
                        <SelectItem value="physical">
                          <div className="flex items-center space-x-2">
                            <MapPin className="h-3 w-3 text-green-400" />
                            <span>In-Person Meeting</span>
                          </div>
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div>
                    <Label className="text-sm font-medium text-gray-300 mb-2 block">
                      Duration (minutes)
                    </Label>
                    <Select 
                      value={newMeeting.duration.toString()} 
                      onValueChange={(value) => setNewMeeting({...newMeeting, duration: parseInt(value)})}
                    >
                      <SelectTrigger className="bg-gray-800/50 border-gray-600/50 text-gray-200 focus:border-purple-500/50 h-10">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="bg-gray-800 border-gray-600">
                        <SelectItem value="15">15 minutes</SelectItem>
                        <SelectItem value="30">30 minutes</SelectItem>
                        <SelectItem value="45">45 minutes</SelectItem>
                        <SelectItem value="60">1 hour</SelectItem>
                        <SelectItem value="90">1.5 hours</SelectItem>
                        <SelectItem value="120">2 hours</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div>
                  <Label className="text-sm font-medium text-gray-300 mb-2 block">
                    {newMeeting.type === 'zoom' ? 'Zoom Link / Meeting URL' : 'Meeting Address'}
                  </Label>
                  <Input
                    value={newMeeting.location}
                    onChange={(e) => setNewMeeting({...newMeeting, location: e.target.value})}
                    placeholder={newMeeting.type === 'zoom' ? 'https://zoom.us/j/...' : '123 Business Center, Suite 400'}
                    className="bg-gray-800/50 border-gray-600/50 text-gray-200 focus:border-purple-500/50 h-10"
                  />
                </div>
                
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <Label className="text-sm font-medium text-gray-300 mb-2 block">
                      Date *
                    </Label>
                    <Input
                      type="date"
                      value={newMeeting.scheduledDate}
                      onChange={(e) => setNewMeeting({...newMeeting, scheduledDate: e.target.value})}
                      className="bg-gray-800/50 border-gray-600/50 text-gray-200 focus:border-purple-500/50 h-10"
                    />
                  </div>
                  
                  <div>
                    <Label className="text-sm font-medium text-gray-300 mb-2 block">
                      Time *
                    </Label>
                    <Input
                      type="time"
                      value={newMeeting.scheduledTime}
                      onChange={(e) => setNewMeeting({...newMeeting, scheduledTime: e.target.value})}
                      className="bg-gray-800/50 border-gray-600/50 text-gray-200 focus:border-purple-500/50 h-10"
                    />
                  </div>
                  
                  <div>
                    <Label className="text-sm font-medium text-gray-300 mb-2 block">
                      Priority
                    </Label>
                    <Select 
                      value={newMeeting.priority} 
                      onValueChange={(value: 'low' | 'medium' | 'high') => setNewMeeting({...newMeeting, priority: value})}
                    >
                      <SelectTrigger className="bg-gray-800/50 border-gray-600/50 text-gray-200 focus:border-purple-500/50 h-10">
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
                </div>
              </div>
              
              <DialogFooter className="flex justify-end space-x-3">
                <Button 
                  variant="outline"
                  onClick={() => setIsAddMeetingOpen(false)}
                  className="bg-gray-800/50 border-gray-600 text-gray-300 hover:text-purple-400 hover:border-purple-500/50"
                >
                  Cancel
                </Button>
                <Button 
                  onClick={addMeeting}
                  disabled={!newMeeting.title.trim() || !newMeeting.contactId || !newMeeting.scheduledDate || !newMeeting.scheduledTime}
                  className="bg-purple-600 hover:bg-purple-700 text-purple-50 shadow-lg"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Schedule Meeting
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </CardHeader>

      <CardContent className="pt-0 pb-4 space-y-2.5">
        {/* Overdue Meetings */}
        {overdue.length > 0 && (
          <div>
            <div className="flex items-center space-x-1.5 mb-1.5 px-0.5">
              <AlertCircle className="h-3 w-3 text-red-400" />
              <span className="text-xs font-medium text-red-400">Overdue</span>
              <span className="text-xs text-red-400/60">({overdue.length})</span>
            </div>
            <div className="space-y-1">
              {overdue.map((meeting) => (
                <MeetingItem key={meeting.id} meeting={meeting} isOverdue={true} />
              ))}
            </div>
          </div>
        )}
        
        {/* Upcoming Meetings */}
        {upcoming.length > 0 && (
          <div>
            <div className="flex items-center space-x-1.5 mb-1.5 px-0.5">
              <CalendarDays className="h-3 w-3 text-purple-400" />
              <span className="text-xs font-medium text-purple-50">Upcoming</span>
              <span className="text-xs text-purple-200/60">({upcoming.length})</span>
            </div>
            <div className="space-y-1">
              {upcoming.map((meeting) => (
                <MeetingItem key={meeting.id} meeting={meeting} />
              ))}
            </div>
          </div>
        )}
        
        {activeMeetings === 0 && (
          <div className="text-center py-4">
            <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-indigo-500 rounded-full flex items-center justify-center mx-auto mb-1.5">
              <Calendar className="h-4 w-4 text-purple-50" />
            </div>
            <p className="text-sm text-purple-50 mb-0.5">No meetings scheduled!</p>
            <p className="text-xs text-purple-200/60 mb-2">Schedule your next meeting to stay connected.</p>
            <Button 
              onClick={() => setIsAddMeetingOpen(true)}
              className="bg-purple-600 hover:bg-purple-700 text-purple-50"
              size="sm"
            >
              <Plus className="h-3.5 w-3.5 mr-1.5" />
              Schedule Meeting
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
