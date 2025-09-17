"use client"

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  ArrowLeft,
  Building2,
  Mail,
  Phone,
  Globe,
  User,
  Briefcase,
  Calendar,
  DollarSign,
  FileText,
  Sparkles,
  Send,
  Save,
  Loader2,
  CheckCircle,
  AlertCircle
} from "lucide-react";

export function NewClient() {
  const router = useRouter();
  const [isGenerating, setIsGenerating] = useState(false);
  const [clientInfo, setClientInfo] = useState({
    companyName: "",
    contactName: "",
    email: "",
    phone: "",
    website: "",
    industry: ""
  });
  
  const [projectInfo, setProjectInfo] = useState({
    projectName: "",
    projectType: "",
    budget: "",
    timeline: "",
    description: ""
  });
  
  const [aiNotes, setAiNotes] = useState("");
  const [generatedPRD, setGeneratedPRD] = useState("");

  const handleGeneratePRD = async () => {
    setIsGenerating(true);
    // Simulate AI processing
    setTimeout(() => {
      setGeneratedPRD("AI-generated PRD will appear here...");
      setIsGenerating(false);
    }, 3000);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={() => router.back()}
            className="text-purple-200/60 hover:text-orange-400 hover:bg-[#18181f]/50"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Clients
          </Button>
        </div>
        
        <div className="flex items-center space-x-3">
          <Button variant="outline" className="text-purple-100/80">
            <Save className="h-4 w-4 mr-2" />
            Save Draft
          </Button>
          <Button className="bg-orange-600 hover:bg-orange-700 text-purple-50">
            <CheckCircle className="h-4 w-4 mr-2" />
            Create Client
          </Button>
        </div>
      </div>

      {/* Page Title */}
      <div className="space-y-2">
        <h1 className="text-3xl font-bold text-purple-50">New Client & Project</h1>
        <p className="text-purple-200/60">Create a new client profile and generate a comprehensive PRD with AI assistance</p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Left Column - Client & Project Info */}
        <div className="xl:col-span-1 space-y-6">
          {/* Client Information */}
          <Card className="border-[#25252f]/50 bg-[#0f0f12]/50 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-purple-50 flex items-center space-x-2">
                <Building2 className="h-5 w-5 text-orange-400" />
                <span>Client Information</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-purple-100/80">Company Name</label>
                <input 
                  type="text" 
                  placeholder="Enter company name..."
                  value={clientInfo.companyName}
                  onChange={(e) => setClientInfo({...clientInfo, companyName: e.target.value})}
                  className="w-full bg-[#18181f]/50 border border-[#25252f]/50 rounded-lg px-3 py-2 text-purple-100/80 placeholder-gray-500 focus:outline-none focus:border-orange-400"
                />
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium text-purple-100/80">Contact Person</label>
                <input 
                  type="text" 
                  placeholder="Enter contact name..."
                  value={clientInfo.contactName}
                  onChange={(e) => setClientInfo({...clientInfo, contactName: e.target.value})}
                  className="w-full bg-[#18181f]/50 border border-[#25252f]/50 rounded-lg px-3 py-2 text-purple-100/80 placeholder-gray-500 focus:outline-none focus:border-orange-400"
                />
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium text-purple-100/80">Email</label>
                <input 
                  type="email" 
                  placeholder="Enter email address..."
                  value={clientInfo.email}
                  onChange={(e) => setClientInfo({...clientInfo, email: e.target.value})}
                  className="w-full bg-[#18181f]/50 border border-[#25252f]/50 rounded-lg px-3 py-2 text-purple-100/80 placeholder-gray-500 focus:outline-none focus:border-orange-400"
                />
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium text-purple-100/80">Phone</label>
                <input 
                  type="tel" 
                  placeholder="Enter phone number..."
                  value={clientInfo.phone}
                  onChange={(e) => setClientInfo({...clientInfo, phone: e.target.value})}
                  className="w-full bg-[#18181f]/50 border border-[#25252f]/50 rounded-lg px-3 py-2 text-purple-100/80 placeholder-gray-500 focus:outline-none focus:border-orange-400"
                />
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium text-purple-100/80">Website</label>
                <input 
                  type="url" 
                  placeholder="Enter website URL..."
                  value={clientInfo.website}
                  onChange={(e) => setClientInfo({...clientInfo, website: e.target.value})}
                  className="w-full bg-[#18181f]/50 border border-[#25252f]/50 rounded-lg px-3 py-2 text-purple-100/80 placeholder-gray-500 focus:outline-none focus:border-orange-400"
                />
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium text-purple-100/80">Industry</label>
                <select 
                  value={clientInfo.industry}
                  onChange={(e) => setClientInfo({...clientInfo, industry: e.target.value})}
                  className="w-full bg-[#18181f]/50 border border-[#25252f]/50 rounded-lg px-3 py-2 text-purple-100/80 focus:outline-none focus:border-orange-400"
                >
                  <option value="">Select industry...</option>
                  <option value="technology">Technology</option>
                  <option value="healthcare">Healthcare</option>
                  <option value="finance">Finance</option>
                  <option value="retail">Retail</option>
                  <option value="education">Education</option>
                  <option value="manufacturing">Manufacturing</option>
                  <option value="other">Other</option>
                </select>
              </div>
            </CardContent>
          </Card>

          {/* Project Information */}
          <Card className="border-[#25252f]/50 bg-[#0f0f12]/50 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-purple-50 flex items-center space-x-2">
                <Briefcase className="h-5 w-5 text-orange-400" />
                <span>Project Information</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-purple-100/80">Project Name</label>
                <input 
                  type="text" 
                  placeholder="Enter project name..."
                  value={projectInfo.projectName}
                  onChange={(e) => setProjectInfo({...projectInfo, projectName: e.target.value})}
                  className="w-full bg-[#18181f]/50 border border-[#25252f]/50 rounded-lg px-3 py-2 text-purple-100/80 placeholder-gray-500 focus:outline-none focus:border-orange-400"
                />
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium text-purple-100/80">Project Type</label>
                <select 
                  value={projectInfo.projectType}
                  onChange={(e) => setProjectInfo({...projectInfo, projectType: e.target.value})}
                  className="w-full bg-[#18181f]/50 border border-[#25252f]/50 rounded-lg px-3 py-2 text-purple-100/80 focus:outline-none focus:border-orange-400"
                >
                  <option value="">Select project type...</option>
                  <option value="website">Website Development</option>
                  <option value="webapp">Web Application</option>
                  <option value="mobile">Mobile App</option>
                  <option value="ecommerce">E-commerce Platform</option>
                  <option value="cms">Content Management System</option>
                  <option value="api">API Development</option>
                  <option value="other">Other</option>
                </select>
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium text-purple-100/80">Budget Range</label>
                <select 
                  value={projectInfo.budget}
                  onChange={(e) => setProjectInfo({...projectInfo, budget: e.target.value})}
                  className="w-full bg-[#18181f]/50 border border-[#25252f]/50 rounded-lg px-3 py-2 text-purple-100/80 focus:outline-none focus:border-orange-400"
                >
                  <option value="">Select budget range...</option>
                  <option value="5k-10k">$5,000 - $10,000</option>
                  <option value="10k-25k">$10,000 - $25,000</option>
                  <option value="25k-50k">$25,000 - $50,000</option>
                  <option value="50k-100k">$50,000 - $100,000</option>
                  <option value="100k+">$100,000+</option>
                </select>
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium text-purple-100/80">Timeline</label>
                <select 
                  value={projectInfo.timeline}
                  onChange={(e) => setProjectInfo({...projectInfo, timeline: e.target.value})}
                  className="w-full bg-[#18181f]/50 border border-[#25252f]/50 rounded-lg px-3 py-2 text-purple-100/80 focus:outline-none focus:border-orange-400"
                >
                  <option value="">Select timeline...</option>
                  <option value="1-2months">1-2 months</option>
                  <option value="3-4months">3-4 months</option>
                  <option value="5-6months">5-6 months</option>
                  <option value="6+months">6+ months</option>
                </select>
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium text-purple-100/80">Brief Description</label>
                <textarea 
                  placeholder="Brief project description..."
                  value={projectInfo.description}
                  onChange={(e) => setProjectInfo({...projectInfo, description: e.target.value})}
                  rows={3}
                  className="w-full bg-[#18181f]/50 border border-[#25252f]/50 rounded-lg px-3 py-2 text-purple-100/80 placeholder-gray-500 focus:outline-none focus:border-orange-400 resize-none"
                />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column - AI PRD Generator */}
        <div className="xl:col-span-2 space-y-6">
          {/* AI Notes Input */}
          <Card className="border-[#25252f]/50 bg-[#0f0f12]/50 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-purple-50 flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Sparkles className="h-5 w-5 text-orange-400" />
                  <span>AI PRD Generator</span>
                </div>
                <Badge variant="outline" className="text-orange-400 border-orange-500/30 bg-orange-500/10">
                  AI Powered
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium text-purple-100/80">Project Notes & Requirements</label>
                  <span className="text-xs text-gray-500">{aiNotes.length}/2000 characters</span>
                </div>
                <div className="relative">
                  <textarea 
                    placeholder="Describe your project requirements, features, goals, target audience, technical specifications, and any other relevant details. The more detailed your input, the better the AI-generated PRD will be.

Example:
- Build an e-commerce platform for selling handmade jewelry
- Target audience: women aged 25-45
- Features needed: product catalog, shopping cart, payment processing, user accounts
- Design: modern, elegant, mobile-first
- Integrations: Stripe for payments, email marketing
- Timeline: 3 months
- Special requirements: inventory management, order tracking..."
                    value={aiNotes}
                    onChange={(e) => setAiNotes(e.target.value)}
                    rows={12}
                    maxLength={2000}
                    className="w-full bg-[#18181f]/50 border border-[#25252f]/50 rounded-lg px-4 py-3 text-purple-100/80 placeholder-gray-500 focus:outline-none focus:border-orange-400 resize-none leading-relaxed"
                  />
                  <div className="absolute bottom-3 right-3">
                    <Button 
                      onClick={handleGeneratePRD}
                      disabled={!aiNotes.trim() || isGenerating}
                      className="bg-orange-600 hover:bg-orange-700 text-purple-50 disabled:bg-gray-700 disabled:text-purple-200/60"
                    >
                      {isGenerating ? (
                        <>
                          <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                          Generating...
                        </>
                      ) : (
                        <>
                          <Sparkles className="h-4 w-4 mr-2" />
                          Generate PRD
                        </>
                      )}
                    </Button>
                  </div>
                </div>
              </div>

              {/* AI Tips */}
              <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-4">
                <div className="flex items-start space-x-3">
                  <AlertCircle className="h-5 w-5 text-blue-400 mt-0.5 flex-shrink-0" />
                  <div className="space-y-2">
                    <h4 className="text-blue-400 font-medium">Tips for better PRD generation:</h4>
                    <ul className="text-sm text-purple-100/80 space-y-1">
                      <li>• Be specific about features and functionality</li>
                      <li>• Mention your target audience and user personas</li>
                      <li>• Include technical requirements and constraints</li>
                      <li>• Describe the problem you're solving</li>
                      <li>• Mention any integrations or third-party services needed</li>
                    </ul>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Generated PRD Output */}
          {(generatedPRD || isGenerating) && (
            <Card className="border-[#25252f]/50 bg-[#0f0f12]/50 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-purple-50 flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <FileText className="h-5 w-5 text-orange-400" />
                    <span>Generated PRD</span>
                  </div>
                  {generatedPRD && (
                    <div className="flex items-center space-x-2">
                      <Button variant="outline" size="sm">
                        <Save className="h-4 w-4 mr-1" />
                        Save PRD
                      </Button>
                      <Button variant="outline" size="sm">
                        <Send className="h-4 w-4 mr-1" />
                        Export
                      </Button>
                    </div>
                  )}
                </CardTitle>
              </CardHeader>
              <CardContent>
                {isGenerating ? (
                  <div className="flex items-center justify-center py-12">
                    <div className="text-center space-y-4">
                      <Loader2 className="h-8 w-8 animate-spin text-orange-400 mx-auto" />
                      <div className="space-y-2">
                        <h3 className="text-purple-50 font-medium">Generating your PRD...</h3>
                        <p className="text-purple-200/60 text-sm">AI is analyzing your requirements and creating a comprehensive document</p>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="bg-[#18181f]/30 rounded-lg p-4 border border-[#25252f]/30">
                      <div className="prose prose-invert max-w-none">
                        <div className="text-purple-100/80 whitespace-pre-wrap leading-relaxed">
                          {generatedPRD}
                        </div>
                      </div>
                    </div>
                    
                    {generatedPRD && (
                      <div className="flex items-center justify-between p-3 bg-green-500/10 border border-green-500/30 rounded-lg">
                        <div className="flex items-center space-x-2">
                          <CheckCircle className="h-4 w-4 text-green-400" />
                          <span className="text-green-400 text-sm font-medium">PRD generated successfully!</span>
                        </div>
                        <Button 
                          onClick={handleGeneratePRD}
                          variant="ghost" 
                          size="sm"
                          className="text-green-400 hover:text-green-300 hover:bg-green-500/10"
                        >
                          <Sparkles className="h-4 w-4 mr-1" />
                          Regenerate
                        </Button>
                      </div>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
