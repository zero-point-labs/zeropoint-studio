"use client"

import React, { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowLeft, FileText, Edit, Save, X, DollarSign, User, Building } from "lucide-react";

type LeadStatus = 'new' | 'contacted' | 'qualified' | 'proposal' | 'won' | 'lost' | 'nurturing';

// Sample data - would come from API
const sampleCustomLead = {
  id: 1,
  name: "Robert Johnson",
  email: "robert@consulting.com",
  phone: "+1 (555) 234-5678",
  company: "Johnson Consulting",
  title: "Managing Partner",
  leadSource: "Conference - Web Summit 2024",
  industry: "Business Consulting",
  companySize: "51-200",
  notes: "Met at Web Summit 2024. Very interested in redesigning consulting website with client portal. Currently using outdated WordPress site. Mentioned they're expanding into new markets and need a more professional presence. Budget seems flexible for the right solution.",
  estimatedValue: 35000,
  priority: "high" as const,
  assignedTo: "Sarah M.",
  dateAdded: "2024-01-10",
  status: "contacted" as LeadStatus
};

const priorities = [
  { value: "low", label: "Low", color: "bg-[#18181f]/50 text-purple-100/80" },
  { value: "medium", label: "Medium", color: "bg-blue-900/50 text-blue-200" },
  { value: "high", label: "High", color: "bg-orange-900/50 text-orange-200" },
  { value: "urgent", label: "Urgent", color: "bg-red-900/50 text-red-200" }
];

function getStatusBadge(status: LeadStatus) {
  const statusConfig = {
    "new": { color: "bg-blue-900/50 text-blue-200 border-blue-700/50", label: "New" },
    "contacted": { color: "bg-yellow-900/50 text-yellow-200 border-yellow-700/50", label: "Contacted" },
    "qualified": { color: "bg-purple-900/50 text-purple-200 border-purple-700/50", label: "Qualified" },
    "proposal": { color: "bg-orange-900/50 text-orange-200 border-orange-500/50", label: "Proposal" },
    "won": { color: "bg-green-900/50 text-green-200 border-green-700/50", label: "Won" },
    "lost": { color: "bg-red-900/50 text-red-200 border-red-700/50", label: "Lost" },
    "nurturing": { color: "bg-indigo-900/50 text-indigo-200 border-indigo-700/50", label: "Nurturing" }
  };

  const config = statusConfig[status] || statusConfig.new;
  
  return (
    <Badge className={config.color}>
      {config.label}
    </Badge>
  );
}

function getPriorityBadge(priority: string) {
  const config = priorities.find(p => p.value === priority) || priorities[0];
  return (
    <Badge className={config.color} variant="outline">
      {config.label}
    </Badge>
  );
}

export default function CustomLeadDetailPage() {
  const params = useParams();
  const router = useRouter();
  const leadId = params.id;
  
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState(sampleCustomLead);
  
  const lead = sampleCustomLead;

  const handleSave = () => {
    // Here you would save to your database/API
    console.log("Saving lead data:", editData);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditData(sampleCustomLead);
    setIsEditing(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button 
            size="sm" 
            onClick={() => router.back()}
            className="bg-[#25252f] hover:bg-[#18181f] text-purple-50 border-0"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Leads
          </Button>
          <div className="flex items-center gap-2">
            <FileText className="h-6 w-6 text-green-400" />
            <h1 className="text-3xl font-bold text-purple-50">Custom Lead Details</h1>
          </div>
        </div>
        
        <div className="flex gap-2">
          {!isEditing ? (
            <Button 
              onClick={() => setIsEditing(true)}
              className="bg-green-600 hover:bg-green-700 text-purple-50"
            >
              <Edit className="h-4 w-4 mr-2" />
              Edit Lead
            </Button>
          ) : (
            <>
              <Button 
                onClick={handleCancel}
                className="bg-[#18181f] hover:bg-[#25252f] text-purple-50"
              >
                <X className="h-4 w-4 mr-2" />
                Cancel
              </Button>
              <Button 
                onClick={handleSave}
                className="bg-green-600 hover:bg-green-700 text-purple-50"
              >
                <Save className="h-4 w-4 mr-2" />
                Save Changes
              </Button>
            </>
          )}
        </div>
      </div>

      {/* Lead Overview */}
      <div className="grid gap-6 md:grid-cols-3">
        <Card className="md:col-span-2 bg-[#0f0f12]/50 border-gray-700/50">
          <CardHeader>
            <CardTitle className="text-purple-50 flex items-center gap-2">
              <User className="h-5 w-5 text-green-400" />
              Lead Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Basic Info */}
            <div className="grid grid-cols-2 gap-6">
              <div>
                <Label className="text-sm font-medium text-purple-200/60">Name</Label>
                {isEditing ? (
                  <Input
                    value={editData.name}
                    onChange={(e) => setEditData({ ...editData, name: e.target.value })}
                    className="bg-[#18181f]/50 border-gray-600 text-gray-200 mt-1"
                  />
                ) : (
                  <p className="text-lg font-medium text-gray-200 mt-1">{lead.name}</p>
                )}
              </div>
              <div>
                <Label className="text-sm font-medium text-purple-200/60">Email</Label>
                {isEditing ? (
                  <Input
                    type="email"
                    value={editData.email}
                    onChange={(e) => setEditData({ ...editData, email: e.target.value })}
                    className="bg-[#18181f]/50 border-gray-600 text-gray-200 mt-1"
                  />
                ) : (
                  <p className="text-lg text-gray-200 mt-1">{lead.email}</p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div>
                <Label className="text-sm font-medium text-purple-200/60">Phone</Label>
                {isEditing ? (
                  <Input
                    value={editData.phone}
                    onChange={(e) => setEditData({ ...editData, phone: e.target.value })}
                    className="bg-[#18181f]/50 border-gray-600 text-gray-200 mt-1"
                  />
                ) : (
                  <p className="text-lg text-gray-200 mt-1">{lead.phone}</p>
                )}
              </div>
              <div>
                <Label className="text-sm font-medium text-purple-200/60">Company</Label>
                {isEditing ? (
                  <Input
                    value={editData.company}
                    onChange={(e) => setEditData({ ...editData, company: e.target.value })}
                    className="bg-[#18181f]/50 border-gray-600 text-gray-200 mt-1"
                  />
                ) : (
                  <p className="text-lg text-gray-200 mt-1">{lead.company}</p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div>
                <Label className="text-sm font-medium text-purple-200/60">Title</Label>
                {isEditing ? (
                  <Input
                    value={editData.title}
                    onChange={(e) => setEditData({ ...editData, title: e.target.value })}
                    className="bg-[#18181f]/50 border-gray-600 text-gray-200 mt-1"
                  />
                ) : (
                  <p className="text-lg text-gray-200 mt-1">{lead.title}</p>
                )}
              </div>
              <div>
                <Label className="text-sm font-medium text-purple-200/60">Lead Source</Label>
                {isEditing ? (
                  <Select
                    value={editData.leadSource}
                    onValueChange={(value) => setEditData({ ...editData, leadSource: value })}
                  >
                    <SelectTrigger className="bg-[#18181f]/50 border-gray-600 text-gray-200 mt-1">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-[#18181f] border-gray-700">
                      <SelectItem value="conference" className="text-gray-200 focus:bg-[#25252f]">Conference</SelectItem>
                      <SelectItem value="networking" className="text-gray-200 focus:bg-[#25252f]">Networking Event</SelectItem>
                      <SelectItem value="partner" className="text-gray-200 focus:bg-[#25252f]">Partner Referral</SelectItem>
                      <SelectItem value="word_of_mouth" className="text-gray-200 focus:bg-[#25252f]">Word of Mouth</SelectItem>
                      <SelectItem value="existing_client" className="text-gray-200 focus:bg-[#25252f]">Existing Client</SelectItem>
                      <SelectItem value="other" className="text-gray-200 focus:bg-[#25252f]">Other</SelectItem>
                    </SelectContent>
                  </Select>
                ) : (
                  <p className="text-lg text-gray-200 mt-1">{lead.leadSource}</p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div>
                <Label className="text-sm font-medium text-purple-200/60">Industry</Label>
                {isEditing ? (
                  <Input
                    value={editData.industry}
                    onChange={(e) => setEditData({ ...editData, industry: e.target.value })}
                    className="bg-[#18181f]/50 border-gray-600 text-gray-200 mt-1"
                  />
                ) : (
                  <p className="text-lg text-gray-200 mt-1">{lead.industry}</p>
                )}
              </div>
              <div>
                <Label className="text-sm font-medium text-purple-200/60">Company Size</Label>
                {isEditing ? (
                  <Select
                    value={editData.companySize}
                    onValueChange={(value) => setEditData({ ...editData, companySize: value })}
                  >
                    <SelectTrigger className="bg-[#18181f]/50 border-gray-600 text-gray-200 mt-1">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-[#18181f] border-gray-700">
                      <SelectItem value="1-10" className="text-gray-200 focus:bg-[#25252f]">1-10 employees</SelectItem>
                      <SelectItem value="11-50" className="text-gray-200 focus:bg-[#25252f]">11-50 employees</SelectItem>
                      <SelectItem value="51-200" className="text-gray-200 focus:bg-[#25252f]">51-200 employees</SelectItem>
                      <SelectItem value="200+" className="text-gray-200 focus:bg-[#25252f]">200+ employees</SelectItem>
                    </SelectContent>
                  </Select>
                ) : (
                  <p className="text-lg text-gray-200 mt-1">{lead.companySize}</p>
                )}
              </div>
            </div>

            {/* Notes */}
            <div>
              <Label className="text-sm font-medium text-purple-200/60">Notes</Label>
              {isEditing ? (
                <Textarea
                  value={editData.notes}
                  onChange={(e) => setEditData({ ...editData, notes: e.target.value })}
                  rows={6}
                  className="bg-[#18181f]/50 border-gray-600 text-gray-200 mt-2"
                />
              ) : (
                <div className="mt-2 p-4 bg-[#18181f]/50 rounded-lg border border-gray-700/50">
                  <p className="text-gray-200 leading-relaxed">{lead.notes}</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Side Panel */}
        <div className="space-y-6">
          {/* Status & Priority Card */}
          <Card className="bg-[#0f0f12]/50 border-gray-700/50">
            <CardHeader>
              <CardTitle className="text-purple-50">Status & Priority</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label className="text-sm font-medium text-purple-200/60">Current Status</Label>
                <div className="mt-2 flex justify-center">
                  {getStatusBadge(lead.status)}
                </div>
              </div>
              <div>
                <Label className="text-sm font-medium text-purple-200/60">Priority Level</Label>
                <div className="mt-2 flex justify-center">
                  {getPriorityBadge(lead.priority)}
                </div>
              </div>
              <div className="space-y-2">
                <Button className="w-full bg-green-600 hover:bg-green-700 text-purple-50">
                  Update Status
                </Button>
                <Button className="w-full bg-[#25252f] hover:bg-[#18181f] text-purple-50">
                  Change Priority
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Value & Assignment */}
          <Card className="bg-[#0f0f12]/50 border-gray-700/50">
            <CardHeader>
              <CardTitle className="text-purple-50">Project Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label className="text-sm font-medium text-purple-200/60">Estimated Value</Label>
                {isEditing ? (
                  <Input
                    type="number"
                    value={editData.estimatedValue}
                    onChange={(e) => setEditData({ ...editData, estimatedValue: parseInt(e.target.value) })}
                    className="bg-[#18181f]/50 border-gray-600 text-gray-200 mt-2"
                  />
                ) : (
                  <div className="flex items-center gap-2 mt-2">
                    <DollarSign className="h-4 w-4 text-green-400" />
                    <p className="text-lg font-medium text-orange-400">${lead.estimatedValue.toLocaleString()}</p>
                  </div>
                )}
              </div>
              <div>
                <Label className="text-sm font-medium text-purple-200/60">Assigned To</Label>
                {isEditing ? (
                  <Select
                    value={editData.assignedTo}
                    onValueChange={(value) => setEditData({ ...editData, assignedTo: value })}
                  >
                    <SelectTrigger className="bg-[#18181f]/50 border-gray-600 text-gray-200 mt-2">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-[#18181f] border-gray-700">
                      <SelectItem value="Sarah M." className="text-gray-200 focus:bg-[#25252f]">Sarah M.</SelectItem>
                      <SelectItem value="John D." className="text-gray-200 focus:bg-[#25252f]">John D.</SelectItem>
                      <SelectItem value="Alex K." className="text-gray-200 focus:bg-[#25252f]">Alex K.</SelectItem>
                      <SelectItem value="unassigned" className="text-gray-200 focus:bg-[#25252f]">Unassigned</SelectItem>
                    </SelectContent>
                  </Select>
                ) : (
                  <div className="flex items-center gap-2 mt-2">
                    <User className="h-4 w-4 text-blue-400" />
                    <p className="text-lg text-gray-200">{lead.assignedTo}</p>
                  </div>
                )}
              </div>
              <div>
                <Label className="text-sm font-medium text-purple-200/60">Date Added</Label>
                <p className="text-sm text-gray-200 mt-1">{lead.dateAdded}</p>
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card className="bg-[#0f0f12]/50 border-gray-700/50">
            <CardHeader>
              <CardTitle className="text-purple-50">Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button className="w-full bg-[#25252f] hover:bg-[#18181f] text-purple-50">
                Send Email
              </Button>
              <Button className="w-full bg-[#25252f] hover:bg-[#18181f] text-purple-50">
                Create Proposal
              </Button>
              <Button className="w-full bg-[#25252f] hover:bg-[#18181f] text-purple-50">
                Schedule Meeting
              </Button>
              <Button className="w-full bg-green-600 hover:bg-green-700 text-purple-50">
                Convert to Client
              </Button>
            </CardContent>
          </Card>

          {/* Company Info */}
          <Card className="bg-[#0f0f12]/50 border-gray-700/50">
            <CardHeader>
              <CardTitle className="text-purple-50">Company Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label className="text-sm font-medium text-purple-200/60">Industry</Label>
                <div className="flex items-center gap-2 mt-1">
                  <Building className="h-4 w-4 text-purple-400" />
                  <p className="text-sm text-gray-200">{lead.industry}</p>
                </div>
              </div>
              <div>
                <Label className="text-sm font-medium text-purple-200/60">Company Size</Label>
                <p className="text-sm text-gray-200 mt-1">{lead.companySize} employees</p>
              </div>
              <div>
                <Label className="text-sm font-medium text-purple-200/60">Lead Source</Label>
                <p className="text-sm text-gray-200 mt-1">{lead.leadSource}</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
