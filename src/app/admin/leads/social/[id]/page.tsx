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
import { ArrowLeft, Users, ExternalLink, MessageSquare, Hash, Target, Edit, Save, X } from "lucide-react";

type LeadStatus = 'new' | 'contacted' | 'qualified' | 'proposal' | 'won' | 'lost' | 'nurturing';

// Sample data - would come from API
const sampleSocialLead = {
  id: 1,
  name: "Emily Davis",
  email: "emily@techcorp.com",
  company: "TechCorp Enterprise",
  platform: "linkedin" as const,
  engagementType: "dm" as const,
  socialProfileUrl: "https://linkedin.com/in/emilydavis",
  postOrAdId: "post_12345",
  campaignName: "enterprise_q1_2024",
  audienceSegment: "enterprise_decision_makers",
  socialFollowingSize: "1000+",
  originalMessage: "Hi! I saw your post about modern web design trends and I'm really impressed with your portfolio. We're looking to redesign our corporate website to better reflect our growth. Would love to discuss our project with you.",
  dateEngaged: "2024-01-12",
  status: "proposal" as LeadStatus
};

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

export default function SocialLeadDetailPage() {
  const params = useParams();
  const router = useRouter();
  const leadId = params.id;
  
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState(sampleSocialLead);
  
  const lead = sampleSocialLead;

  const handleSave = () => {
    // Here you would save to your database/API
    console.log("Saving lead data:", editData);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditData(sampleSocialLead);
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
            <Users className="h-6 w-6 text-purple-400" />
            <h1 className="text-3xl font-bold text-purple-50">Social Media Lead Details</h1>
          </div>
        </div>
        
        <div className="flex gap-2">
          {!isEditing ? (
            <Button 
              onClick={() => setIsEditing(true)}
              className="bg-purple-600 hover:bg-purple-700 text-purple-50"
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
                className="bg-purple-600 hover:bg-purple-700 text-purple-50"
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
        <Card className="md:col-span-2 bg-[#0f0f12]/50 border-[#25252f]/50">
          <CardHeader>
            <CardTitle className="text-purple-50 flex items-center gap-2">
              <MessageSquare className="h-5 w-5 text-purple-400" />
              Social Media Engagement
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
                    className="bg-[#18181f]/50 border-[#25252f] text-purple-100 mt-1"
                  />
                ) : (
                  <p className="text-lg font-medium text-purple-100 mt-1">{lead.name}</p>
                )}
              </div>
              <div>
                <Label className="text-sm font-medium text-purple-200/60">Email</Label>
                {isEditing ? (
                  <Input
                    type="email"
                    value={editData.email}
                    onChange={(e) => setEditData({ ...editData, email: e.target.value })}
                    className="bg-[#18181f]/50 border-[#25252f] text-purple-100 mt-1"
                  />
                ) : (
                  <p className="text-lg text-purple-100 mt-1">{lead.email}</p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div>
                <Label className="text-sm font-medium text-purple-200/60">Company</Label>
                {isEditing ? (
                  <Input
                    value={editData.company}
                    onChange={(e) => setEditData({ ...editData, company: e.target.value })}
                    className="bg-[#18181f]/50 border-[#25252f] text-purple-100 mt-1"
                  />
                ) : (
                  <p className="text-lg text-purple-100 mt-1">{lead.company}</p>
                )}
              </div>
              <div>
                <Label className="text-sm font-medium text-purple-200/60">Date Engaged</Label>
                <p className="text-lg text-purple-100 mt-1">{lead.dateEngaged}</p>
              </div>
            </div>

            {/* Platform Info */}
            <div className="grid grid-cols-2 gap-6">
              <div>
                <Label className="text-sm font-medium text-purple-200/60">Platform</Label>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-2xl">
                    {lead.platform === "linkedin" ? "💼" : 
                     lead.platform === "facebook" ? "📘" : 
                     lead.platform === "instagram" ? "📸" : "🐦"}
                  </span>
                  <p className="text-lg text-purple-100 capitalize">{lead.platform}</p>
                </div>
              </div>
              <div>
                <Label className="text-sm font-medium text-purple-200/60">Engagement Type</Label>
                <Badge className="bg-purple-900/50 text-purple-200 mt-1">
                  {lead.engagementType.replace(/_/g, ' ')}
                </Badge>
              </div>
            </div>

            {/* Original Message */}
            {lead.originalMessage && (
              <div>
                <Label className="text-sm font-medium text-purple-200/60">Original Message</Label>
                <div className="mt-2 p-4 bg-[#18181f]/50 rounded-lg border border-gray-700/50">
                  <p className="text-purple-100 leading-relaxed">{lead.originalMessage}</p>
                </div>
              </div>
            )}

            {/* Campaign Info */}
            <div className="grid grid-cols-2 gap-6">
              <div>
                <Label className="text-sm font-medium text-purple-200/60">Campaign Name</Label>
                <p className="text-lg text-purple-100 mt-1">{lead.campaignName}</p>
              </div>
              <div>
                <Label className="text-sm font-medium text-purple-200/60">Audience Segment</Label>
                <p className="text-lg text-purple-100 mt-1">{lead.audienceSegment.replace(/_/g, ' ')}</p>
              </div>
            </div>

            {/* Social Profile */}
            {lead.socialProfileUrl && (
              <div>
                <Label className="text-sm font-medium text-purple-200/60">Social Profile</Label>
                <div className="mt-2">
                  <a 
                    href={lead.socialProfileUrl} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="inline-flex items-center gap-2 px-4 py-2 bg-purple-950/30 border border-purple-700/50 rounded-lg text-purple-400 hover:text-purple-300 hover:bg-purple-950/50 transition-colors"
                  >
                    View Profile <ExternalLink className="h-4 w-4" />
                  </a>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Side Panel */}
        <div className="space-y-6">
          {/* Status Card */}
          <Card className="bg-[#0f0f12]/50 border-[#25252f]/50">
            <CardHeader>
              <CardTitle className="text-purple-50">Current Status</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex justify-center">
                  {getStatusBadge(lead.status)}
                </div>
                <div className="space-y-2">
                  <Button className="w-full bg-purple-600 hover:bg-purple-700 text-purple-50">
                    Update Status
                  </Button>
                  <Button className="w-full bg-[#25252f] hover:bg-[#18181f] text-purple-50">
                    Add Note
                  </Button>
                  <Button className="w-full bg-[#25252f] hover:bg-[#18181f] text-purple-50">
                    Schedule Follow-up
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Social Metrics */}
          <Card className="bg-[#0f0f12]/50 border-[#25252f]/50">
            <CardHeader>
              <CardTitle className="text-purple-50">Social Metrics</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label className="text-sm font-medium text-purple-200/60">Following Size</Label>
                <p className="text-lg font-medium text-purple-400 mt-1">{lead.socialFollowingSize}</p>
              </div>
              <div>
                <Label className="text-sm font-medium text-purple-200/60">Post/Ad ID</Label>
                <p className="text-sm text-purple-100 mt-1">{lead.postOrAdId}</p>
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card className="bg-[#0f0f12]/50 border-[#25252f]/50">
            <CardHeader>
              <CardTitle className="text-purple-50">Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button className="w-full bg-[#25252f] hover:bg-[#18181f] text-purple-50">
                Send DM Reply
              </Button>
              <Button className="w-full bg-[#25252f] hover:bg-[#18181f] text-purple-50">
                Create Proposal
              </Button>
              <Button className="w-full bg-purple-600 hover:bg-purple-700 text-purple-50">
                Connect on {lead.platform}
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
