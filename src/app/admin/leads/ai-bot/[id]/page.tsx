"use client"

import React, { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { ArrowLeft, Bot, Calendar, DollarSign, MessageSquare, Target, Edit, Save, X, Globe, Linkedin, Twitter, Instagram, ExternalLink, Lightbulb, Wrench, AlertTriangle } from "lucide-react";

type LeadStatus = 'new' | 'contacted' | 'qualified' | 'proposal' | 'won' | 'lost' | 'nurturing';

// This would normally come from your database/API
const sampleAiBotLead = {
  id: 1,
  name: "John Smith",
  email: "john.smith@example.com",
  company: "TechCorp Inc",
  conversationSummary: "Customer expressed interest in modernizing their outdated website. Mentioned they're losing customers due to poor mobile experience. They discussed wanting a complete redesign with focus on mobile-first approach and e-commerce integration.",
  aiLeadScore: 8,
  budgetMentioned: "$10k-20k",
  timelineMentioned: "Q1 2024",
  serviceType: "Website Redesign", // What they want: Website, Web App, Mobile App, E-commerce, etc.
  businessLinks: {
    currentWebsite: "https://techcorp.com",
    linkedin: "https://linkedin.com/company/techcorp",
    twitter: "https://twitter.com/techcorp",
    instagram: "https://instagram.com/techcorp"
  },
  projectOverview: {
    mainGoal: "Complete website redesign with mobile-first approach",
    keyNeeds: ["Mobile optimization", "E-commerce integration", "Performance improvement"],
    challenges: ["Poor mobile experience", "Slow loading", "Low conversions"]
  },
  dateAdded: "2024-01-15",
  status: "new" as LeadStatus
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

export default function AiBotLeadDetailPage() {
  const params = useParams();
  const router = useRouter();
  const leadId = params.id;
  
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState(sampleAiBotLead);
  
  // In a real app, you'd fetch the lead data based on the ID
  const lead = sampleAiBotLead;

  const handleSave = () => {
    // Here you would save to your database/API
    console.log("Saving lead data:", editData);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditData(sampleAiBotLead);
    setIsEditing(false);
  };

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
            <div className="absolute -inset-1 bg-gradient-to-r from-orange-600 via-pink-600 to-purple-600 rounded-3xl blur opacity-15 group-hover:opacity-25 transition duration-1000"></div>
            
            {/* Glass morphism background */}
            <div className="absolute inset-0 bg-white/[0.02] rounded-3xl backdrop-blur-3xl border border-white/10"></div>
            
            {/* Header Content */}
            <div className="relative backdrop-blur-2xl bg-gradient-to-r from-white/[0.03] via-white/[0.02] to-white/[0.03] rounded-3xl shadow-[0_8px_32px_rgba(0,0,0,0.3)] p-8">
              
              {/* Navigation and Title */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-4">
                  <Button 
                    size="sm" 
                    onClick={() => router.back()}
                    className="bg-white/10 hover:bg-white/20 text-white border border-white/20 backdrop-blur-sm transition-all duration-200"
                  >
                    <ArrowLeft className="h-4 w-4 mr-2" />
                    Back to Leads
                  </Button>
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      <div className="absolute -inset-1 bg-gradient-to-r from-orange-600 to-pink-600 rounded-2xl blur opacity-30"></div>
                      <div className="relative p-3 bg-gradient-to-br from-orange-600 via-pink-600 to-red-600 rounded-2xl shadow-xl">
                        <Bot className="w-7 h-7 text-white" />
                      </div>
                    </div>
                    <div>
                      <h1 className="text-4xl font-bold text-white mb-1 bg-gradient-to-r from-white to-orange-400 bg-clip-text text-transparent">
                        AI Chatbot Lead
                      </h1>
                      <div className="flex items-center gap-3 text-white/70">
                        <span className="text-lg">Lead ID: #{leadId}</span>
                        <div className="w-1.5 h-1.5 bg-white/40 rounded-full"></div>
                        <span className="text-lg">AI-Generated Lead</span>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Action Buttons */}
                <div className="flex gap-3">
                  {!isEditing ? (
                    <Button 
                      onClick={() => setIsEditing(true)}
                      className="bg-gradient-to-r from-orange-600 to-pink-600 hover:from-orange-700 hover:to-pink-700 text-white shadow-lg transition-all duration-300"
                    >
                      <Edit className="h-4 w-4 mr-2" />
                      Edit Lead
                    </Button>
                  ) : (
                    <>
                      <Button 
                        onClick={handleCancel}
                        className="bg-white/10 hover:bg-white/20 text-white border border-white/20 backdrop-blur-sm transition-all duration-200"
                      >
                        <X className="h-4 w-4 mr-2" />
                        Cancel
                      </Button>
                      <Button 
                        onClick={handleSave}
                        className="bg-gradient-to-r from-orange-600 to-pink-600 hover:from-orange-700 hover:to-pink-700 text-white shadow-lg transition-all duration-300"
                      >
                        <Save className="h-4 w-4 mr-2" />
                        Save Changes
                      </Button>
                    </>
                  )}
                </div>
              </div>
              
              {/* Lead Summary Stats */}
              <div className="grid grid-cols-4 gap-4">
                <div className="relative group/stat">
                  <div className="absolute -inset-1 bg-gradient-to-r from-orange-500 to-pink-600 rounded-2xl blur opacity-0 group-hover/stat:opacity-20 transition duration-300"></div>
                  <div className="relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-4 hover:bg-white/10 transition-all duration-300">
                    <div className="flex items-center justify-between mb-2">
                      <Target className="w-5 h-5 text-orange-400" />
                      <span className="text-xs text-white/50 bg-white/10 px-2 py-1 rounded-full">AI Score</span>
                    </div>
                    <div className="space-y-1">
                      <p className="text-2xl font-bold text-orange-400">{lead.aiLeadScore}/10</p>
                      <p className="text-white/60 text-xs">Lead Quality</p>
                    </div>
                  </div>
                </div>
                
                <div className="relative group/stat">
                  <div className="absolute -inset-1 bg-gradient-to-r from-green-500 to-emerald-600 rounded-2xl blur opacity-0 group-hover/stat:opacity-20 transition duration-300"></div>
                  <div className="relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-4 hover:bg-white/10 transition-all duration-300">
                    <div className="flex items-center justify-between mb-2">
                      <DollarSign className="w-5 h-5 text-green-400" />
                      <span className="text-xs text-white/50 bg-white/10 px-2 py-1 rounded-full">Budget</span>
                    </div>
                    <div className="space-y-1">
                      <p className="text-xl font-bold text-white">{lead.budgetMentioned || "N/A"}</p>
                      <p className="text-white/60 text-xs">Mentioned</p>
                    </div>
                  </div>
                </div>
                
                <div className="relative group/stat">
                  <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-cyan-600 rounded-2xl blur opacity-0 group-hover/stat:opacity-20 transition duration-300"></div>
                  <div className="relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-4 hover:bg-white/10 transition-all duration-300">
                    <div className="flex items-center justify-between mb-2">
                      <Calendar className="w-5 h-5 text-blue-400" />
                      <span className="text-xs text-white/50 bg-white/10 px-2 py-1 rounded-full">Timeline</span>
                    </div>
                    <div className="space-y-1">
                      <p className="text-xl font-bold text-white">{lead.timelineMentioned || "N/A"}</p>
                      <p className="text-white/60 text-xs">Expected</p>
                    </div>
                  </div>
                </div>
                
                <div className="relative group/stat">
                  <div className="absolute -inset-1 bg-gradient-to-r from-purple-500 to-pink-600 rounded-2xl blur opacity-0 group-hover/stat:opacity-20 transition duration-300"></div>
                  <div className="relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-4 hover:bg-white/10 transition-all duration-300">
                    <div className="flex items-center justify-between mb-2">
                      <Wrench className="w-5 h-5 text-purple-400" />
                      <span className="text-xs text-white/50 bg-white/10 px-2 py-1 rounded-full">Service</span>
                    </div>
                    <div className="space-y-1">
                      <p className="text-xl font-bold text-white">{lead.serviceType}</p>
                      <p className="text-white/60 text-xs">Requested</p>
                    </div>
                  </div>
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
              <div className="relative backdrop-blur-2xl bg-white/5 border border-white/20 rounded-3xl p-8 shadow-[0_8px_32px_rgba(255,255,255,0.1)] transition-all duration-300 hover:shadow-[0_20px_60px_rgba(255,255,255,0.15)] group hover:bg-white/10 hover:border-white/30">
                {/* Aurora Glow effect on hover - contained within card */}
                <div className="absolute inset-0 bg-gradient-to-r from-orange-600/20 to-pink-600/20 rounded-3xl opacity-0 group-hover:opacity-100 transition duration-1000 blur-sm"></div>
                
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2 bg-gradient-to-br from-orange-600 to-pink-600 rounded-xl shadow-lg shadow-orange-500/20">
                    <MessageSquare className="h-6 h-6 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-white bg-gradient-to-r from-white to-orange-400 bg-clip-text text-transparent">
                    Lead Information
                  </h3>
                </div>
                {/* Basic Info */}
                <div className="grid grid-cols-2 gap-6 mb-6">
                  <div>
                    <Label className="text-sm font-medium text-white/60">Name</Label>
                    {isEditing ? (
                      <Input
                        value={editData.name}
                        onChange={(e) => setEditData({ ...editData, name: e.target.value })}
                        className="bg-white/10 border-white/20 text-white mt-2 backdrop-blur-sm focus-visible:ring-orange-500"
                      />
                    ) : (
                      <p className="text-lg font-medium text-white mt-2">{lead.name}</p>
                    )}
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-white/60">Email</Label>
                    {isEditing ? (
                      <Input
                        type="email"
                        value={editData.email}
                        onChange={(e) => setEditData({ ...editData, email: e.target.value })}
                        className="bg-white/10 border-white/20 text-white mt-2 backdrop-blur-sm focus-visible:ring-orange-500"
                      />
                    ) : (
                      <p className="text-lg text-white mt-2">{lead.email}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-6 mb-6">
                  <div>
                    <Label className="text-sm font-medium text-white/60">Company</Label>
                    {isEditing ? (
                      <Input
                        value={editData.company}
                        onChange={(e) => setEditData({ ...editData, company: e.target.value })}
                        className="bg-white/10 border-white/20 text-white mt-2 backdrop-blur-sm focus-visible:ring-orange-500"
                      />
                    ) : (
                      <p className="text-lg text-white mt-2">{lead.company}</p>
                    )}
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-white/60">Date Added</Label>
                    <p className="text-lg text-white mt-2">{lead.dateAdded}</p>
                  </div>
                </div>

                {/* Service Type */}
                <div className="mb-6">
                  <Label className="text-sm font-medium text-white/60">Service Requested</Label>
                  <div className="mt-2 p-4 bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-xl border border-purple-500/30 backdrop-blur-sm">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-gradient-to-br from-purple-600 to-pink-600 rounded-lg">
                        <Wrench className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <p className="text-xl font-bold text-white">{lead.serviceType}</p>
                        <p className="text-white/60 text-sm">Primary service interest</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Business Links */}
                <div className="mb-6">
                  <Label className="text-sm font-medium text-white/60">Business Links</Label>
                  <div className="mt-2 grid grid-cols-2 gap-3">
                    {lead.businessLinks.currentWebsite && (
                      <a 
                        href={lead.businessLinks.currentWebsite} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 p-3 bg-white/10 rounded-xl border border-white/20 backdrop-blur-sm hover:bg-white/20 transition-all duration-200 group"
                      >
                        <Globe className="w-4 h-4 text-blue-400" />
                        <span className="text-white text-sm">Website</span>
                        <ExternalLink className="w-3 h-3 text-white/40 group-hover:text-white/60" />
                      </a>
                    )}
                    {lead.businessLinks.linkedin && (
                      <a 
                        href={lead.businessLinks.linkedin} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 p-3 bg-white/10 rounded-xl border border-white/20 backdrop-blur-sm hover:bg-white/20 transition-all duration-200 group"
                      >
                        <Linkedin className="w-4 h-4 text-blue-500" />
                        <span className="text-white text-sm">LinkedIn</span>
                        <ExternalLink className="w-3 h-3 text-white/40 group-hover:text-white/60" />
                      </a>
                    )}
                    {lead.businessLinks.twitter && (
                      <a 
                        href={lead.businessLinks.twitter} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 p-3 bg-white/10 rounded-xl border border-white/20 backdrop-blur-sm hover:bg-white/20 transition-all duration-200 group"
                      >
                        <Twitter className="w-4 h-4 text-cyan-400" />
                        <span className="text-white text-sm">Twitter</span>
                        <ExternalLink className="w-3 h-3 text-white/40 group-hover:text-white/60" />
                      </a>
                    )}
                    {lead.businessLinks.instagram && (
                      <a 
                        href={lead.businessLinks.instagram} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 p-3 bg-white/10 rounded-xl border border-white/20 backdrop-blur-sm hover:bg-white/20 transition-all duration-200 group"
                      >
                        <Instagram className="w-4 h-4 text-pink-400" />
                        <span className="text-white text-sm">Instagram</span>
                        <ExternalLink className="w-3 h-3 text-white/40 group-hover:text-white/60" />
                      </a>
                    )}
                  </div>
                </div>

                {/* Conversation Summary */}
                <div className="mb-6">
                  <Label className="text-sm font-medium text-white/60">Conversation Summary</Label>
                  {isEditing ? (
                    <Textarea
                      value={editData.conversationSummary}
                      onChange={(e) => setEditData({ ...editData, conversationSummary: e.target.value })}
                      rows={4}
                      className="bg-white/10 border-white/20 text-white mt-2 backdrop-blur-sm focus-visible:ring-orange-500"
                    />
                  ) : (
                    <div className="mt-2 p-4 bg-white/10 rounded-xl border border-white/20 backdrop-blur-sm">
                      <p className="text-white leading-relaxed">{lead.conversationSummary}</p>
                    </div>
                  )}
                </div>

                {/* Budget & Timeline */}
                <div className="grid grid-cols-2 gap-6 mb-6">
                  <div>
                    <Label className="text-sm font-medium text-white/60">Budget Mentioned</Label>
                    {isEditing ? (
                      <Input
                        value={editData.budgetMentioned}
                        onChange={(e) => setEditData({ ...editData, budgetMentioned: e.target.value })}
                        placeholder="e.g., $10k-20k"
                        className="bg-white/10 border-white/20 text-white mt-2 backdrop-blur-sm focus-visible:ring-orange-500"
                      />
                    ) : (
                      <div className="flex items-center gap-2 mt-2">
                        <DollarSign className="h-4 w-4 text-green-400" />
                        <p className="text-lg text-white">{lead.budgetMentioned || "Not mentioned"}</p>
                      </div>
                    )}
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-white/60">Timeline Mentioned</Label>
                    {isEditing ? (
                      <Input
                        value={editData.timelineMentioned}
                        onChange={(e) => setEditData({ ...editData, timelineMentioned: e.target.value })}
                        placeholder="e.g., Q1 2024"
                        className="bg-white/10 border-white/20 text-white mt-2 backdrop-blur-sm focus-visible:ring-orange-500"
                      />
                    ) : (
                      <div className="flex items-center gap-2 mt-2">
                        <Calendar className="h-4 w-4 text-blue-400" />
                        <p className="text-lg text-white">{lead.timelineMentioned || "Not mentioned"}</p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Project Overview */}
                <div className="mb-6">
                  <Label className="text-sm font-medium text-white/60">Project Overview</Label>
                  <div className="mt-2 p-4 bg-white/10 rounded-xl border border-white/20 backdrop-blur-sm">
                    
                    {/* Main Goal */}
                    <div className="mb-4">
                      <div className="flex items-center gap-2 mb-2">
                        <Lightbulb className="w-4 h-4 text-yellow-400" />
                        <span className="text-white/80 font-medium text-sm">Main Goal</span>
                      </div>
                      <p className="text-white text-sm pl-6">{lead.projectOverview.mainGoal}</p>
                    </div>

                    {/* Key Needs */}
                    <div className="mb-4">
                      <div className="flex items-center gap-2 mb-2">
                        <Wrench className="w-4 h-4 text-blue-400" />
                        <span className="text-white/80 font-medium text-sm">Key Requirements</span>
                      </div>
                      <div className="pl-6 flex flex-wrap gap-1">
                        {lead.projectOverview.keyNeeds.map((need, index) => (
                          <Badge key={index} className="bg-blue-900/50 text-blue-200 border border-blue-700/50 text-xs">
                            {need}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    {/* Challenges */}
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <AlertTriangle className="w-4 h-4 text-orange-400" />
                        <span className="text-white/80 font-medium text-sm">Current Challenges</span>
                      </div>
                      <div className="pl-6 flex flex-wrap gap-1">
                        {lead.projectOverview.challenges.map((challenge, index) => (
                          <Badge key={index} className="bg-orange-900/50 text-orange-200 border border-orange-700/50 text-xs">
                            {challenge}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Side Panel */}
            <div className="space-y-6">
              {/* AI Score Card */}
              <div className="relative group">
                {/* Aurora Glow effect on hover */}
                <div className="absolute -inset-1 bg-gradient-to-r from-orange-600 to-pink-600 rounded-3xl blur opacity-0 group-hover:opacity-30 transition duration-1000"></div>
                
                {/* Glass morphism background */}
                <div className="absolute inset-0 bg-white/5 rounded-3xl backdrop-blur-3xl"></div>
                
                {/* Card Content */}
                <div className="relative backdrop-blur-2xl bg-white/5 border border-white/20 rounded-3xl p-6 shadow-[0_8px_32px_rgba(255,255,255,0.1)] transition-all duration-300 group-hover:shadow-[0_20px_60px_rgba(255,255,255,0.15)]">
                  
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 bg-gradient-to-br from-orange-600 to-pink-600 rounded-xl shadow-lg shadow-orange-500/20">
                      <Target className="h-5 w-5 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-white bg-gradient-to-r from-white to-orange-400 bg-clip-text text-transparent">
                      AI Lead Score
                    </h3>
                  </div>
                  
                  <div className="text-center">
                    <div className="text-4xl font-bold text-orange-400 mb-2">{lead.aiLeadScore}/10</div>
                    <div className="w-full h-3 bg-white/10 rounded-full overflow-hidden mb-4 backdrop-blur-sm">
                      <div 
                        className="h-full bg-gradient-to-r from-red-500 via-yellow-500 to-green-500 rounded-full transition-all"
                        style={{ width: `${(lead.aiLeadScore / 10) * 100}%` }}
                      />
                    </div>
                    <p className="text-sm text-white/60">
                      {lead.aiLeadScore >= 8 ? "High Quality Lead" : 
                       lead.aiLeadScore >= 6 ? "Medium Quality Lead" : 
                       "Low Quality Lead"}
                    </p>
                  </div>
                </div>
              </div>

              {/* Status Card */}
              <div className="relative group">
                {/* Aurora Glow effect on hover */}
                <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-blue-600 rounded-3xl blur opacity-0 group-hover:opacity-30 transition duration-1000"></div>
                
                {/* Glass morphism background */}
                <div className="absolute inset-0 bg-white/5 rounded-3xl backdrop-blur-3xl"></div>
                
                {/* Card Content */}
                <div className="relative backdrop-blur-2xl bg-white/5 border border-white/20 rounded-3xl p-6 shadow-[0_8px_32px_rgba(255,255,255,0.1)] transition-all duration-300 group-hover:shadow-[0_20px_60px_rgba(255,255,255,0.15)]">
                  
                  <h3 className="text-xl font-bold text-white mb-4">Current Status</h3>
                  
                  <div className="space-y-4">
                    <div className="flex justify-center">
                      {getStatusBadge(lead.status)}
                    </div>
                    <div className="space-y-2">
                      <Button className="w-full bg-gradient-to-r from-orange-600 to-pink-600 hover:from-orange-700 hover:to-pink-700 text-white shadow-lg transition-all duration-300">
                        Update Status
                      </Button>
                      <Button className="w-full bg-white/10 hover:bg-white/20 text-white border border-white/20 backdrop-blur-sm transition-all duration-200">
                        Add Note
                      </Button>
                      <Button className="w-full bg-white/10 hover:bg-white/20 text-white border border-white/20 backdrop-blur-sm transition-all duration-200">
                        Schedule Follow-up
                      </Button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="relative group">
                {/* Aurora Glow effect on hover */}
                <div className="absolute -inset-1 bg-gradient-to-r from-green-600 to-blue-600 rounded-3xl blur opacity-0 group-hover:opacity-30 transition duration-1000"></div>
                
                {/* Glass morphism background */}
                <div className="absolute inset-0 bg-white/5 rounded-3xl backdrop-blur-3xl"></div>
                
                {/* Card Content */}
                <div className="relative backdrop-blur-2xl bg-white/5 border border-white/20 rounded-3xl p-6 shadow-[0_8px_32px_rgba(255,255,255,0.1)] transition-all duration-300 group-hover:shadow-[0_20px_60px_rgba(255,255,255,0.15)]">
                  
                  <h3 className="text-xl font-bold text-white mb-4">Quick Actions</h3>
                  
                  <div className="space-y-2">
                    <Button className="w-full bg-white/10 hover:bg-white/20 text-white border border-white/20 backdrop-blur-sm transition-all duration-200">
                      Send Email
                    </Button>
                    <Button className="w-full bg-white/10 hover:bg-white/20 text-white border border-white/20 backdrop-blur-sm transition-all duration-200">
                      Create Proposal
                    </Button>
                    <Button className="w-full bg-gradient-to-r from-orange-600 to-pink-600 hover:from-orange-700 hover:to-pink-700 text-white shadow-lg transition-all duration-300">
                      Convert to Client
                    </Button>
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
