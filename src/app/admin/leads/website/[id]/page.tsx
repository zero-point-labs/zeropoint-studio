"use client"

import React, { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useSupabaseLead } from "@/hooks/useSupabaseLead";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowLeft, Globe, ExternalLink, MessageSquare, Clock, DollarSign, Edit, Save, X, Linkedin, Lightbulb, TrendingUp, Calendar, Target } from "lucide-react";

type LeadStatus = 'new' | 'contacted' | 'qualified' | 'proposal' | 'won' | 'lost' | 'nurturing';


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

export default function WebsiteLeadDetailPage() {
  const params = useParams();
  const router = useRouter();
  const leadId = params.id as string;
  
  const { lead, loading, error, refetch } = useSupabaseLead(leadId);
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState(lead);

  // Update editData when lead changes
  React.useEffect(() => {
    if (lead && !isEditing) {
      setEditData(lead);
    }
  }, [lead, isEditing]);

  const handleSave = () => {
    // Here you would save to your database/API
    console.log("Saving lead data:", editData);
    setIsEditing(false);
    refetch(); // Refresh the data
  };

  const handleCancel = () => {
    setEditData(lead);
    setIsEditing(false);
  };

  // Loading state
  if (loading) {
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <Button 
            size="sm" 
            onClick={() => router.back()}
            className="bg-gray-700 hover:bg-gray-600 text-white border-0"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Leads
          </Button>
          <div className="flex items-center gap-2">
            <Globe className="h-6 w-6 text-blue-400" />
            <h1 className="text-3xl font-bold text-white">Loading Website Lead...</h1>
          </div>
        </div>
        <div className="flex justify-center p-12">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-400"></div>
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <Button 
            size="sm" 
            onClick={() => router.back()}
            className="bg-gray-700 hover:bg-gray-600 text-white border-0"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Leads
          </Button>
          <div className="flex items-center gap-2">
            <Globe className="h-6 w-6 text-blue-400" />
            <h1 className="text-3xl font-bold text-white">Website Lead Not Found</h1>
          </div>
        </div>
        <div className="p-6 bg-red-900/20 border border-red-700/50 rounded-lg">
          <p className="text-red-400">{error}</p>
          <Button 
            onClick={refetch} 
            className="mt-4 bg-blue-600 hover:bg-blue-700 text-white"
          >
            Try Again
          </Button>
        </div>
      </div>
    );
  }

  // No lead found
  if (!lead) {
  return (
    <div className="space-y-6">
        <div className="flex items-center gap-4">
          <Button 
            size="sm" 
            onClick={() => router.back()}
            className="bg-gray-700 hover:bg-gray-600 text-white border-0"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Leads
          </Button>
          <div className="flex items-center gap-2">
            <Globe className="h-6 w-6 text-blue-400" />
            <h1 className="text-3xl font-bold text-white">Website Lead Not Found</h1>
          </div>
        </div>
      </div>
    );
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
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-orange-500/5 to-pink-500/5 rounded-full filter blur-3xl animate-float" style={{animationDuration: '20s'}} />
        
        {/* Floating particles */}
        {[...Array(50)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white/20 rounded-full animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 20}s`,
              animationDuration: `${15 + Math.random() * 10}s`
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 p-6 space-y-8">
        {/* Enhanced Header */}
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-6">
              <Button 
                size="sm" 
                onClick={() => router.back()}
                className="bg-white/10 backdrop-blur-sm border-white/20 text-white hover:bg-white/20 transition-all duration-300"
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Leads
              </Button>
              <div className="flex items-center gap-4">
                <div className="p-3 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl shadow-lg">
                  <Globe className="h-8 w-8 text-white" />
                </div>
                <div>
                  <h1 className="text-4xl font-bold bg-gradient-to-r from-white via-purple-200 to-blue-200 bg-clip-text text-transparent">
                    Website Lead Details
                  </h1>
                  <p className="text-white/60 text-lg">Contact form inquiry • {lead?.name}</p>
                </div>
              </div>
            </div>
            <div className="flex gap-3">
          {!isEditing ? (
            <Button 
              onClick={() => setIsEditing(true)}
                  className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white border-0 shadow-lg hover:shadow-blue-500/25 transition-all duration-300"
            >
              <Edit className="h-4 w-4 mr-2" />
              Edit Lead
            </Button>
          ) : (
            <>
              <Button 
                onClick={handleCancel}
                    className="bg-white/10 backdrop-blur-sm border-white/20 text-white hover:bg-white/20 transition-all duration-300"
              >
                <X className="h-4 w-4 mr-2" />
                Cancel
              </Button>
              <Button 
                onClick={handleSave}
                    className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white border-0 shadow-lg hover:shadow-green-500/25 transition-all duration-300"
              >
                <Save className="h-4 w-4 mr-2" />
                Save Changes
              </Button>
            </>
          )}
        </div>
      </div>

          {/* Enhanced Stats Section */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
            {/* Service Type */}
            <div className="relative group/stat">
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl blur opacity-0 group-hover/stat:opacity-20 transition duration-300"></div>
              <div className="relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-4 hover:bg-white/10 transition-all duration-300">
                <div className="flex items-center justify-between mb-2">
                  <Target className="w-5 h-5 text-blue-400" />
                  <span className="text-xs text-white/50 bg-white/10 px-2 py-1 rounded-full">Service</span>
                </div>
                <div className="space-y-1">
                  <p className="text-xl font-bold text-white capitalize">
                    {lead?.project_type?.replace(/_/g, ' ') || 'Website Project'}
                  </p>
                  <p className="text-white/60 text-xs">Requested</p>
                </div>
              </div>
            </div>

            {/* Budget */}
            <div className="relative group/stat">
              <div className="absolute -inset-1 bg-gradient-to-r from-green-500 to-emerald-600 rounded-2xl blur opacity-0 group-hover/stat:opacity-20 transition duration-300"></div>
              <div className="relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-4 hover:bg-white/10 transition-all duration-300">
                <div className="flex items-center justify-between mb-2">
                  <DollarSign className="w-5 h-5 text-green-400" />
                  <span className="text-xs text-white/50 bg-white/10 px-2 py-1 rounded-full">Budget</span>
                </div>
                <div className="space-y-1">
                  <p className="text-xl font-bold text-white">
                    {lead?.budget_range || 'Not specified'}
                  </p>
                  <p className="text-white/60 text-xs">Range</p>
                </div>
              </div>
            </div>

            {/* Timeline */}
            <div className="relative group/stat">
              <div className="absolute -inset-1 bg-gradient-to-r from-orange-500 to-red-600 rounded-2xl blur opacity-0 group-hover/stat:opacity-20 transition duration-300"></div>
              <div className="relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-4 hover:bg-white/10 transition-all duration-300">
                <div className="flex items-center justify-between mb-2">
                  <Calendar className="w-5 h-5 text-orange-400" />
                  <span className="text-xs text-white/50 bg-white/10 px-2 py-1 rounded-full">Timeline</span>
                </div>
                <div className="space-y-1">
                  <p className="text-xl font-bold text-white">
                    {lead?.timeline || 'Not specified'}
                  </p>
                  <p className="text-white/60 text-xs">Expected</p>
                </div>
              </div>
            </div>

            {/* Lead Score */}
            <div className="relative group/stat">
              <div className="absolute -inset-1 bg-gradient-to-r from-purple-500 to-pink-600 rounded-2xl blur opacity-0 group-hover/stat:opacity-20 transition duration-300"></div>
              <div className="relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-4 hover:bg-white/10 transition-all duration-300">
                <div className="flex items-center justify-between mb-2">
                  <TrendingUp className="w-5 h-5 text-purple-400" />
                  <span className="text-xs text-white/50 bg-white/10 px-2 py-1 rounded-full">Score</span>
                </div>
                <div className="space-y-1">
                  <p className="text-xl font-bold text-white">
                    {lead?.lead_score || 'Unscored'}
                  </p>
                  <p className="text-white/60 text-xs">Quality</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content Cards */}
        <div className="max-w-7xl mx-auto">
      <div className="grid gap-6 md:grid-cols-3">
            {/* Main Lead Information Card */}
            <div className="md:col-span-2 relative">
              <div className="relative bg-white/5 backdrop-blur-2xl border border-white/20 rounded-3xl p-8 hover:bg-white/10 transition-all duration-500 group hover:border-white/30">
                {/* Aurora Glow effect on hover - contained within card */}
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-purple-600/20 rounded-3xl opacity-0 group-hover:opacity-100 transition duration-1000 blur-sm"></div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl">
                    <MessageSquare className="h-5 w-5 text-white" />
                  </div>
                  <h2 className="text-2xl font-bold text-white">Contact Form Inquiry</h2>
                </div>
                {/* Basic Contact Information */}
                <div className="grid grid-cols-2 gap-6 mb-6">
              <div>
                    <Label className="text-sm font-medium text-white/60">Name</Label>
                {isEditing ? (
                  <Input
                        value={editData?.name || ''}
                    onChange={(e) => setEditData({ ...editData, name: e.target.value })}
                        className="bg-white/10 border-white/20 text-white mt-2 backdrop-blur-sm focus-visible:ring-blue-500"
                  />
                ) : (
                      <p className="text-xl font-semibold text-white mt-2">{lead?.name}</p>
                )}
              </div>
              <div>
                    <Label className="text-sm font-medium text-white/60">Email</Label>
                {isEditing ? (
                  <Input
                    type="email"
                        value={editData?.email || ''}
                    onChange={(e) => setEditData({ ...editData, email: e.target.value })}
                        className="bg-white/10 border-white/20 text-white mt-2 backdrop-blur-sm focus-visible:ring-blue-500"
                  />
                ) : (
                      <p className="text-xl text-white mt-2">{lead?.email}</p>
                )}
              </div>
            </div>

                <div className="grid grid-cols-2 gap-6 mb-6">
              <div>
                    <Label className="text-sm font-medium text-white/60">Company</Label>
                {isEditing ? (
                  <Input
                        value={editData?.company || ''}
                    onChange={(e) => setEditData({ ...editData, company: e.target.value })}
                        className="bg-white/10 border-white/20 text-white mt-2 backdrop-blur-sm focus-visible:ring-blue-500"
                  />
                ) : (
                      <p className="text-xl text-white mt-2">{lead?.company}</p>
                )}
              </div>
              <div>
                    <Label className="text-sm font-medium text-white/60">Phone</Label>
                {isEditing ? (
                  <Input
                        value={editData?.phone || ''}
                    onChange={(e) => setEditData({ ...editData, phone: e.target.value })}
                        className="bg-white/10 border-white/20 text-white mt-2 backdrop-blur-sm focus-visible:ring-blue-500"
                  />
                ) : (
                      <p className="text-xl text-white mt-2">{lead?.phone}</p>
                )}
              </div>
            </div>

                {/* Business Links Section */}
                <div className="mb-6">
                  <Label className="text-sm font-medium text-white/60 mb-3 block">Business Links</Label>
                  <div className="grid grid-cols-2 gap-4">
                    {/* Current Website */}
                    {lead?.current_website_url && (
                      <div className="flex items-center gap-3 p-3 bg-white/10 rounded-xl border border-white/20 backdrop-blur-sm">
                        <Globe className="w-5 h-5 text-blue-400" />
                        <div>
                          <p className="text-xs text-white/60">Current Website</p>
                          <a 
                            href={lead.current_website_url} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="text-blue-400 hover:text-blue-300 text-sm font-medium flex items-center gap-1"
                          >
                            Visit Site <ExternalLink className="w-3 h-3" />
                          </a>
                        </div>
                      </div>
                    )}

                    {/* Placeholder for other social links */}
                    <div className="flex items-center gap-3 p-3 bg-white/5 rounded-xl border border-white/10 backdrop-blur-sm opacity-50">
                      <Linkedin className="w-5 h-5 text-blue-400" />
            <div>
                        <p className="text-xs text-white/60">LinkedIn</p>
                        <p className="text-white/40 text-sm">Not provided</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Consolidated Project Overview */}
                <div className="mb-6">
                  <Label className="text-sm font-medium text-white/60 mb-3 block">Project Overview</Label>
                  <div className="bg-white/5 rounded-2xl border border-white/10 p-6 backdrop-blur-sm">
                    <div className="grid grid-cols-3 gap-6 mb-4">
                      {/* Service Type */}
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-blue-500/20 rounded-lg">
                          <Target className="w-4 h-4 text-blue-400" />
                        </div>
                        <div>
                          <p className="text-xs text-white/50">Service</p>
                          <p className="text-sm font-medium text-white capitalize">
                            {lead?.project_type?.replace(/_/g, ' ') || 'Website Project'}
                          </p>
                        </div>
                      </div>

                      {/* Budget Range */}
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-green-500/20 rounded-lg">
                          <DollarSign className="w-4 h-4 text-green-400" />
                        </div>
                        <div>
                          <p className="text-xs text-white/50">Budget</p>
                          <p className="text-sm font-medium text-white">
                            {lead?.budget_range || 'Not specified'}
                          </p>
                        </div>
            </div>

                      {/* Timeline */}
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-orange-500/20 rounded-lg">
                          <Clock className="w-4 h-4 text-orange-400" />
                        </div>
            <div>
                          <p className="text-xs text-white/50">Timeline</p>
                          <p className="text-sm font-medium text-white">
                            {lead?.timeline || 'Not specified'}
                          </p>
                        </div>
              </div>
            </div>

            {/* Project Details */}
                    <div className="border-t border-white/10 pt-4">
                      <p className="text-xs text-white/50 mb-2">Project Details</p>
                      <p className="text-white/80 text-sm leading-relaxed">
                        {lead?.project_details || lead?.notes || 'No specific details provided.'}
                      </p>
                  </div>

                    {/* Services Needed */}
                    {lead?.source_details?.servicesNeeded && Array.isArray(lead.source_details.servicesNeeded) && lead.source_details.servicesNeeded.length > 0 && (
                      <div className="border-t border-white/10 pt-4 mt-4">
                        <p className="text-xs text-white/50 mb-2">Services Needed</p>
                        <div className="flex flex-wrap gap-2">
                          {lead.source_details.servicesNeeded.map((service: string, index: number) => (
                            <span key={index} className="bg-blue-500/20 text-blue-300 px-3 py-1 rounded-full text-xs border border-blue-500/30">
                              {service}
                            </span>
                          ))}
              </div>
                  </div>
                )}
              </div>
            </div>

              </div>
            </div>

            {/* Enhanced Sidebar */}
        <div className="space-y-6">
          {/* Status Card */}
              <div className="relative">
                <div className="relative bg-white/5 backdrop-blur-2xl border border-white/20 rounded-3xl p-6 group hover:bg-white/10 hover:border-white/30 transition-all duration-500">
                  {/* Aurora Glow effect on hover - contained within card */}
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-purple-600/20 rounded-3xl opacity-0 group-hover:opacity-100 transition duration-1000 blur-sm"></div>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl">
                      <Target className="h-5 w-5 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-white">Lead Status</h3>
                  </div>
              <div className="space-y-4">
                <div className="flex justify-center">
                      {getStatusBadge(lead?.status)}
                </div>
                    <div className="space-y-3">
                      <Button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white border-0 shadow-lg">
                    Update Status
                  </Button>
                      <Button className="w-full bg-white/10 backdrop-blur-sm border-white/20 text-white hover:bg-white/20">
                    Add Note
                  </Button>
                      <Button className="w-full bg-white/10 backdrop-blur-sm border-white/20 text-white hover:bg-white/20">
                    Schedule Follow-up
                  </Button>
                    </div>
                  </div>
                </div>
              </div>

          {/* Quick Actions */}
              <div className="relative">
                <div className="relative bg-white/5 backdrop-blur-2xl border border-white/20 rounded-3xl p-6 group hover:bg-white/10 hover:border-white/30 transition-all duration-500">
                  {/* Aurora Glow effect on hover - contained within card */}
                  <div className="absolute inset-0 bg-gradient-to-r from-orange-600/20 to-pink-600/20 rounded-3xl opacity-0 group-hover:opacity-100 transition duration-1000 blur-sm"></div>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 bg-gradient-to-br from-orange-500 to-pink-600 rounded-xl">
                      <Lightbulb className="h-5 w-5 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-white">Quick Actions</h3>
                  </div>
                  <div className="space-y-3">
                    <Button className="w-full bg-white/10 backdrop-blur-sm border-white/20 text-white hover:bg-white/20">
                Send Email Reply
              </Button>
                    <Button className="w-full bg-white/10 backdrop-blur-sm border-white/20 text-white hover:bg-white/20">
                Create Proposal
              </Button>
                    <Button className="w-full bg-gradient-to-r from-orange-600 to-pink-600 hover:from-orange-700 hover:to-pink-700 text-white border-0 shadow-lg">
                Convert to Client
              </Button>
                  </div>
                </div>
              </div>

              {/* Source Information */}
              <div className="relative">
                <div className="relative bg-white/5 backdrop-blur-2xl border border-white/20 rounded-3xl p-6 group hover:bg-white/10 hover:border-white/30 transition-all duration-500">
                  {/* Aurora Glow effect on hover - contained within card */}
                  <div className="absolute inset-0 bg-gradient-to-r from-green-600/20 to-emerald-600/20 rounded-3xl opacity-0 group-hover:opacity-100 transition duration-1000 blur-sm"></div>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl">
                      <TrendingUp className="h-5 w-5 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-white">Lead Information</h3>
                  </div>
                  <div className="space-y-4">
              <div>
                      <Label className="text-sm font-medium text-white/60">Created</Label>
                      <p className="text-white mt-1">
                        {new Date(lead?.created_at).toLocaleDateString()}
                      </p>
              </div>
              <div>
                      <Label className="text-sm font-medium text-white/60">Last Updated</Label>
                      <p className="text-white mt-1">
                        {new Date(lead?.updated_at).toLocaleDateString()}
                      </p>
              </div>
              <div>
                      <Label className="text-sm font-medium text-white/60">Source</Label>
                      <p className="text-white mt-1 capitalize">{lead?.source_type?.replace('_', ' ')}</p>
                    </div>
                    {lead?.how_heard_about_us && (
                      <div>
                        <Label className="text-sm font-medium text-white/60">How They Found Us</Label>
                        <p className="text-white mt-1">{lead.how_heard_about_us}</p>
                      </div>
                    )}
                    {lead?.assigned_to && (
                      <div>
                        <Label className="text-sm font-medium text-white/60">Assigned To</Label>
                        <p className="text-white mt-1">{lead.assigned_to}</p>
                      </div>
                    )}
                    {lead?.priority && (
                      <div>
                        <Label className="text-sm font-medium text-white/60">Priority</Label>
                        <p className="text-white mt-1 capitalize">{lead.priority}</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

