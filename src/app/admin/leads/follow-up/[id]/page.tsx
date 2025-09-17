"use client"

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  ArrowLeft,
  Calendar,
  Clock,
  Bell,
  FileText,
  User,
  Building2,
  Mail,
  Phone,
  MessageSquare,
  Edit,
  Save,
  Download,
  Paperclip,
  AlertCircle,
  CheckCircle
} from "lucide-react";

// Mock follow-up data - in real app this would come from API
const getFollowUpData = (id: string) => ({
  id: parseInt(id),
  title: "Q1 Website Redesign Follow-up",
  description: "Following up on the initial conversation about modernizing their corporate website. Client showed strong interest and mentioned budget availability for Q1 2025.",
  leadId: 1,
  leadName: "John Smith",
  leadEmail: "john.smith@techcorp.com",
  leadCompany: "TechCorp Inc",
  type: "sales_follow_up",
  status: "pending",
  dueDate: new Date("2024-12-20"),
  reminderDate: new Date("2024-12-18"),
  reminderTime: "09:00",
  createdDate: new Date("2024-12-10"),
  completedDate: null,
  priority: "high",
  notes: "Client mentioned they're losing customers due to poor mobile experience. Budget range: $10k-20k. Decision maker: John Smith (CEO). Timeline: Q1 2024.",
  files: [
    { id: 1, name: "Initial Proposal Draft.pdf", size: "2.4 MB", uploadDate: "2024-12-10" },
    { id: 2, name: "Competitor Analysis.docx", size: "1.8 MB", uploadDate: "2024-12-11" }
  ],
  history: [
    { id: 1, action: "created", date: new Date("2024-12-10"), note: "Follow-up created after initial AI bot conversation" },
    { id: 2, action: "updated", date: new Date("2024-12-12"), note: "Added competitor analysis file" },
    { id: 3, action: "reminder_set", date: new Date("2024-12-12"), note: "Set reminder for December 18th at 9:00 AM" }
  ]
});

function getStatusBadge(status: string) {
  const colors = {
    "pending": "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
    "completed": "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
    "overdue": "bg-red-500/20 text-red-400 border-red-500/30",
    "cancelled": "bg-gray-500/20 text-purple-200/60 border-gray-500/30",
  };

  return (
    <Badge 
      variant="outline"
      className={`${colors[status as keyof typeof colors] || colors.pending} border backdrop-blur-sm`}
    >
      {status}
    </Badge>
  );
}

function getPriorityBadge(priority: string) {
  const colors = {
    "high": "bg-red-500/20 text-red-400 border-red-500/30",
    "medium": "bg-orange-500/20 text-orange-400 border-orange-500/30",
    "low": "bg-green-500/20 text-green-400 border-green-500/30",
  };

  return (
    <Badge 
      variant="outline"
      className={`${colors[priority as keyof typeof colors] || colors.medium} border backdrop-blur-sm text-xs`}
    >
      {priority}
    </Badge>
  );
}

function getTypeLabel(type: string) {
  const types = {
    "sales_follow_up": "Sales Follow-up",
    "project_check_in": "Project Check-in", 
    "proposal_follow_up": "Proposal Follow-up",
    "meeting_follow_up": "Meeting Follow-up",
    "general_follow_up": "General Follow-up",
    "contract_follow_up": "Contract Follow-up"
  };
  
  return types[type as keyof typeof types] || "General Follow-up";
}

interface FollowUpDetailProps {
  params: {
    id: string;
  };
}

export default function FollowUpDetail({ params }: FollowUpDetailProps) {
  const router = useRouter();
  const [isEditing, setIsEditing] = useState(false);
  const followUp = getFollowUpData(params.id);
  
  const [editForm, setEditForm] = useState({
    title: followUp.title,
    description: followUp.description,
    type: followUp.type,
    priority: followUp.priority,
    dueDate: followUp.dueDate.toISOString().split('T')[0],
    reminderDate: followUp.reminderDate.toISOString().split('T')[0],
    reminderTime: followUp.reminderTime,
    notes: followUp.notes
  });

  const handleSave = () => {
    // In real app, this would make an API call
    console.log("Saving follow-up:", editForm);
    setIsEditing(false);
  };

  const handleMarkComplete = () => {
    // In real app, this would make an API call
    console.log("Marking follow-up as complete");
  };

  const isOverdue = followUp.status === 'pending' && new Date() > followUp.dueDate;

  return (
    <div className="min-h-screen bg-[#050505] p-6">
      <div className="max-w-5xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Button
              variant="ghost"
              onClick={() => router.push('/admin/leads')}
              className="text-purple-200/60 hover:text-orange-400 hover:bg-orange-500/10 p-2"
            >
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <div>
              <div className="flex items-center space-x-3 mb-1">
                <h1 className="text-3xl font-bold text-purple-50">{followUp.title}</h1>
                {getStatusBadge(isOverdue ? 'overdue' : followUp.status)}
                {getPriorityBadge(followUp.priority)}
              </div>
              <div className="flex items-center space-x-4 text-purple-200/60">
                <div className="flex items-center space-x-1">
                  <User className="h-4 w-4" />
                  <span>{followUp.leadName}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Building2 className="h-4 w-4" />
                  <span>{followUp.leadCompany}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Calendar className="h-4 w-4" />
                  <span>Due: {followUp.dueDate.toLocaleDateString()}</span>
                </div>
              </div>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            {followUp.status === 'pending' && (
              <Button
                onClick={handleMarkComplete}
                className="bg-emerald-600 hover:bg-emerald-700 text-purple-50"
              >
                <CheckCircle className="h-4 w-4 mr-2" />
                Mark Complete
              </Button>
            )}
            <Button
              onClick={() => setIsEditing(!isEditing)}
              variant="outline"
              className="bg-gray-800/50 border-gray-600 text-gray-300 hover:text-orange-400 hover:border-orange-500/50"
            >
              <Edit className="h-4 w-4 mr-2" />
              {isEditing ? 'Cancel' : 'Edit'}
            </Button>
          </div>
        </div>

        {/* Alert for overdue */}
        {isOverdue && (
          <Card className="border-red-500/50 bg-red-900/10 backdrop-blur-sm">
            <CardContent className="p-4">
              <div className="flex items-center space-x-3">
                <AlertCircle className="h-5 w-5 text-red-400" />
                <div>
                  <h4 className="text-red-400 font-medium">Follow-up Overdue</h4>
                  <p className="text-purple-200/60 text-sm">
                    This follow-up was due on {followUp.dueDate.toLocaleDateString()}. 
                    Please take action or update the due date.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Follow-up Details */}
            <Card className="border-[#25252f]/50 bg-[#0f0f12]/50 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-purple-50 flex items-center space-x-2">
                  <MessageSquare className="h-5 w-5 text-orange-400" />
                  <span>Follow-up Details</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {isEditing ? (
                  <div className="space-y-4">
                    <div>
                      <Label className="text-gray-300">Title</Label>
                      <Input
                        value={editForm.title}
                        onChange={(e) => setEditForm({...editForm, title: e.target.value})}
                        className="bg-gray-800 border-gray-600 text-gray-200"
                      />
                    </div>
                    
                    <div>
                      <Label className="text-gray-300">Description</Label>
                      <Textarea
                        value={editForm.description}
                        onChange={(e) => setEditForm({...editForm, description: e.target.value})}
                        rows={4}
                        className="bg-gray-800 border-gray-600 text-gray-200"
                      />
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label className="text-gray-300">Type</Label>
                        <Select value={editForm.type} onValueChange={(value) => setEditForm({...editForm, type: value})}>
                          <SelectTrigger className="bg-gray-800 border-gray-600 text-gray-200">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent className="bg-gray-800 border-gray-600">
                            <SelectItem value="sales_follow_up">Sales Follow-up</SelectItem>
                            <SelectItem value="project_check_in">Project Check-in</SelectItem>
                            <SelectItem value="proposal_follow_up">Proposal Follow-up</SelectItem>
                            <SelectItem value="meeting_follow_up">Meeting Follow-up</SelectItem>
                            <SelectItem value="contract_follow_up">Contract Follow-up</SelectItem>
                            <SelectItem value="general_follow_up">General Follow-up</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      
                      <div>
                        <Label className="text-gray-300">Priority</Label>
                        <Select value={editForm.priority} onValueChange={(value) => setEditForm({...editForm, priority: value})}>
                          <SelectTrigger className="bg-gray-800 border-gray-600 text-gray-200">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent className="bg-gray-800 border-gray-600">
                            <SelectItem value="high">High</SelectItem>
                            <SelectItem value="medium">Medium</SelectItem>
                            <SelectItem value="low">Low</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label className="text-gray-300">Due Date</Label>
                        <Input
                          type="date"
                          value={editForm.dueDate}
                          onChange={(e) => setEditForm({...editForm, dueDate: e.target.value})}
                          className="bg-gray-800 border-gray-600 text-gray-200"
                        />
                      </div>
                      
                      <div>
                        <Label className="text-gray-300">Reminder Date</Label>
                        <Input
                          type="date"
                          value={editForm.reminderDate}
                          onChange={(e) => setEditForm({...editForm, reminderDate: e.target.value})}
                          className="bg-gray-800 border-gray-600 text-gray-200"
                        />
                      </div>
                    </div>
                    
                    <div>
                      <Label className="text-gray-300">Reminder Time</Label>
                      <Input
                        type="time"
                        value={editForm.reminderTime}
                        onChange={(e) => setEditForm({...editForm, reminderTime: e.target.value})}
                        className="bg-gray-800 border-gray-600 text-gray-200"
                      />
                    </div>
                    
                    <div>
                      <Label className="text-gray-300">Notes</Label>
                      <Textarea
                        value={editForm.notes}
                        onChange={(e) => setEditForm({...editForm, notes: e.target.value})}
                        rows={4}
                        className="bg-gray-800 border-gray-600 text-gray-200"
                      />
                    </div>
                    
                    <div className="flex justify-end space-x-3">
                      <Button 
                        variant="outline"
                        onClick={() => setIsEditing(false)}
                        className="bg-gray-800/50 border-gray-600 text-gray-300"
                      >
                        Cancel
                      </Button>
                      <Button 
                        onClick={handleSave}
                        className="bg-orange-600 hover:bg-orange-700 text-purple-50"
                      >
                        <Save className="h-4 w-4 mr-2" />
                        Save Changes
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div>
                      <h4 className="text-sm font-medium text-purple-100/80 mb-2">Type</h4>
                      <p className="text-purple-200/80">{getTypeLabel(followUp.type)}</p>
                    </div>
                    
                    <div>
                      <h4 className="text-sm font-medium text-purple-100/80 mb-2">Description</h4>
                      <p className="text-purple-200/80">{followUp.description}</p>
                    </div>
                    
                    <div>
                      <h4 className="text-sm font-medium text-purple-100/80 mb-2">Notes</h4>
                      <p className="text-purple-200/80">{followUp.notes}</p>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Files */}
            <Card className="border-[#25252f]/50 bg-[#0f0f12]/50 backdrop-blur-sm">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-purple-50 flex items-center space-x-2">
                    <FileText className="h-5 w-5 text-orange-400" />
                    <span>Attached Files</span>
                  </CardTitle>
                  <Button
                    size="sm"
                    variant="outline"
                    className="bg-gray-800/50 border-gray-600 text-gray-300 hover:text-orange-400 hover:border-orange-500/50"
                  >
                    <Paperclip className="h-4 w-4 mr-2" />
                    Add File
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {followUp.files.map((file) => (
                    <div key={file.id} className="flex items-center justify-between p-3 bg-[#18181f]/30 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <FileText className="h-5 w-5 text-orange-400" />
                        <div>
                          <h4 className="text-purple-50 font-medium text-sm">{file.name}</h4>
                          <div className="flex items-center space-x-2 text-xs text-purple-300/60">
                            <span>{file.size}</span>
                            <span>•</span>
                            <span>Uploaded {new Date(file.uploadDate).toLocaleDateString()}</span>
                          </div>
                        </div>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-purple-200/60 hover:text-orange-400 hover:bg-orange-500/10"
                      >
                        <Download className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                  
                  {followUp.files.length === 0 && (
                    <div className="text-center py-8">
                      <FileText className="h-8 w-8 text-gray-600 mx-auto mb-2" />
                      <p className="text-sm text-purple-200/60">No files attached</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Lead Information */}
            <Card className="border-[#25252f]/50 bg-[#0f0f12]/50 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-purple-50 flex items-center space-x-2">
                  <User className="h-5 w-5 text-orange-400" />
                  <span>Lead Information</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="text-sm font-medium text-purple-100/80 mb-2">Contact</h4>
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2 text-purple-200/80">
                      <User className="h-4 w-4" />
                      <span>{followUp.leadName}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-purple-200/80">
                      <Mail className="h-4 w-4" />
                      <span>{followUp.leadEmail}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-purple-200/80">
                      <Building2 className="h-4 w-4" />
                      <span>{followUp.leadCompany}</span>
                    </div>
                  </div>
                </div>
                
                <Button 
                  variant="outline" 
                  size="sm"
                  className="w-full bg-gray-800/50 border-gray-600 text-gray-300 hover:text-orange-400 hover:border-orange-500/50"
                  onClick={() => router.push(`/admin/leads/ai-bot/${followUp.leadId}`)}
                >
                  View Lead Details
                </Button>
              </CardContent>
            </Card>

            {/* Schedule Information */}
            <Card className="border-[#25252f]/50 bg-[#0f0f12]/50 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-purple-50 flex items-center space-x-2">
                  <Calendar className="h-5 w-5 text-orange-400" />
                  <span>Schedule</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="text-sm font-medium text-purple-100/80 mb-2">Due Date</h4>
                  <div className="flex items-center space-x-2">
                    <Calendar className="h-4 w-4 text-purple-200/60" />
                    <span className={`text-purple-200/80 ${isOverdue ? 'text-red-400' : ''}`}>
                      {followUp.dueDate.toLocaleDateString()}
                    </span>
                  </div>
                </div>
                
                <div>
                  <h4 className="text-sm font-medium text-purple-100/80 mb-2">Reminder</h4>
                  <div className="flex items-center space-x-2">
                    <Bell className="h-4 w-4 text-purple-200/60" />
                    <span className="text-purple-200/80">
                      {followUp.reminderDate.toLocaleDateString()} at {followUp.reminderTime}
                    </span>
                  </div>
                </div>
                
                <div>
                  <h4 className="text-sm font-medium text-purple-100/80 mb-2">Created</h4>
                  <div className="flex items-center space-x-2">
                    <Clock className="h-4 w-4 text-purple-200/60" />
                    <span className="text-purple-200/80">
                      {followUp.createdDate.toLocaleDateString()}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Activity History */}
            <Card className="border-[#25252f]/50 bg-[#0f0f12]/50 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-purple-50 flex items-center space-x-2">
                  <Clock className="h-5 w-5 text-orange-400" />
                  <span>Activity History</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {followUp.history.map((activity) => (
                    <div key={activity.id} className="flex items-start space-x-3 p-3 bg-[#18181f]/30 rounded-lg">
                      <div className="w-2 h-2 bg-orange-400 rounded-full mt-2"></div>
                      <div className="flex-1">
                        <p className="text-sm text-purple-50 font-medium capitalize">
                          {activity.action.replace('_', ' ')}
                        </p>
                        <p className="text-xs text-purple-200/60 mb-1">{activity.note}</p>
                        <p className="text-xs text-purple-300/60">
                          {activity.date.toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
