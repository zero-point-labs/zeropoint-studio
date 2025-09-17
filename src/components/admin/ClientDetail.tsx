"use client"

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  ArrowLeft,
  Phone,
  Mail,
  Building2,
  Calendar,
  DollarSign,
  Users,
  Globe,
  MessageSquare,
  Edit,
  MoreHorizontal,
  TrendingUp,
  Clock,
  CheckCircle,
  AlertCircle,
  Star,
  Activity,
  Eye,
  Plus,
  Receipt
} from "lucide-react";

// Mock client data - in real app this would come from API
const getClientData = (id: string) => ({
  id: parseInt(id),
  name: "Acme Corporation",
  contact: "John Doe",
  email: "john@acme.com",
  phone: "+1 (555) 111-2222",
  industry: "Technology",
  status: "Active",
  joinedDate: "2024-01-15",
  lastContact: "2 days ago",
  totalRevenue: 25000,
  revenueGrowth: "+15%",
  website: "https://acme.com",
  address: "123 Business St, Tech City, TC 12345",
  notes: "Great client, always pays on time. Interested in expanding to mobile app development.",
  projects: [
    {
      id: 1,
      title: "Corporate Website Redesign",
      status: "Live",
      startDate: "2024-01-15",
      completedDate: "2024-03-10",
      revenue: "$15,000",
      description: "Complete overhaul of their corporate website with modern design and CMS integration.",
      screenshotUrl: "/zeropoint-web.png",
      liveUrl: "https://acme.com",
      progress: 100
    },
    {
      id: 2,
      title: "E-commerce Platform",
      status: "In Progress",
      startDate: "2024-03-15",
      revenue: "$8,000",
      description: "Building a custom e-commerce solution for their product catalog.",
      screenshotUrl: "/zeropoint-web.png",
      liveUrl: "https://shop.acme.com",
      progress: 65
    },
    {
      id: 3,
      title: "Mobile App Development",
      status: "Discovery",
      startDate: "2024-09-01",
      revenue: "$12,000",
      description: "Native mobile application for iOS and Android platforms.",
      screenshotUrl: "/zeropoint-web.png",
      liveUrl: null,
      progress: 15
    }
  ]
});

function getStatusBadge(status: string) {
  const colors = {
    "Active": "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
    "Inactive": "bg-gray-500/20 text-purple-200/60 border-gray-500/30",
    "Onboarding": "bg-blue-500/20 text-blue-400 border-blue-500/30",
    "Churned": "bg-red-500/20 text-red-400 border-red-500/30",
  };

  return (
    <Badge 
      variant="outline"
      className={`${colors[status as keyof typeof colors] || colors.Active} border backdrop-blur-sm`}
    >
      {status}
    </Badge>
  );
}

function getProjectStatusBadge(status: string) {
  const colors = {
    "Live": "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
    "In Progress": "bg-blue-500/20 text-blue-400 border-blue-500/30",
    "Discovery": "bg-orange-500/20 text-orange-400 border-orange-500/30",
    "Review": "bg-purple-500/20 text-purple-400 border-purple-500/30",
    "Completed": "bg-gray-500/20 text-purple-200/60 border-gray-500/30",
  };

  return (
    <Badge 
      variant="outline"
      className={`${colors[status as keyof typeof colors] || colors["In Progress"]} border backdrop-blur-sm text-xs`}
    >
      {status}
    </Badge>
  );
}

interface ClientDetailProps {
  clientId: string;
}

export function ClientDetail({ clientId }: ClientDetailProps) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("overview");
  
  const client = getClientData(clientId);

  return (
    <div className="min-h-screen bg-[#050505] p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Button
              variant="ghost"
              onClick={() => router.push('/admin/clients')}
              className="text-purple-200/60 hover:text-orange-400 hover:bg-orange-500/10 p-2"
            >
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <div>
              <h1 className="text-3xl font-bold text-purple-50">{client.name}</h1>
              <p className="text-purple-200/60">Client Details & Management</p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            {getStatusBadge(client.status)}
            <Button
              variant="outline"
              className="bg-[#18181f]/50 border-[#25252f] text-purple-100/80 hover:text-orange-400 hover:border-orange-500/50 hover:bg-[#25252f]/50"
            >
              <Edit className="h-4 w-4 mr-2" />
              Edit Client
            </Button>
            <Button
              variant="ghost"
              className="text-purple-200/60 hover:text-orange-400 hover:bg-orange-500/10 p-2"
            >
              <MoreHorizontal className="h-5 w-5" />
            </Button>
          </div>
        </div>

        {/* Client Summary Card */}
        <Card className="border-[#25252f]/50 bg-[#0f0f12]/50 backdrop-blur-sm">
          <CardContent className="p-6">
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
              {/* Contact Info */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-purple-50 flex items-center space-x-2">
                  <MessageSquare className="h-5 w-5 text-orange-400" />
                  <span>Contact Information</span>
                </h3>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <Building2 className="h-4 w-4 text-purple-200/60" />
                    <div>
                      <p className="text-sm text-purple-200/60">Contact Person</p>
                      <p className="text-purple-50 font-medium">{client.contact}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Mail className="h-4 w-4 text-purple-200/60" />
                    <div>
                      <p className="text-sm text-purple-200/60">Email</p>
                      <p className="text-purple-50 font-medium">{client.email}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Phone className="h-4 w-4 text-purple-200/60" />
                    <div>
                      <p className="text-sm text-purple-200/60">Phone</p>
                      <p className="text-purple-50 font-medium">{client.phone}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Globe className="h-4 w-4 text-purple-200/60" />
                    <div>
                      <p className="text-sm text-purple-200/60">Website</p>
                      <p className="text-purple-50 font-medium">{client.website}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Business Info */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-purple-50 flex items-center space-x-2">
                  <Building2 className="h-5 w-5 text-orange-400" />
                  <span>Business Details</span>
                </h3>
                <div className="space-y-3">
                  <div>
                    <p className="text-sm text-purple-200/60">Industry</p>
                    <p className="text-purple-50 font-medium">{client.industry}</p>
                  </div>
                  <div>
                    <p className="text-sm text-purple-200/60">Client Since</p>
                    <p className="text-purple-50 font-medium">{new Date(client.joinedDate).toLocaleDateString()}</p>
                  </div>
                  <div>
                    <p className="text-sm text-purple-200/60">Last Contact</p>
                    <p className="text-purple-50 font-medium">{client.lastContact}</p>
                  </div>
                  <div>
                    <p className="text-sm text-purple-200/60">Projects</p>
                    <p className="text-purple-50 font-medium">{client.projects.length} active</p>
                  </div>
                </div>
              </div>

              {/* Revenue Stats */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-purple-50 flex items-center space-x-2">
                  <DollarSign className="h-5 w-5 text-orange-400" />
                  <span>Revenue</span>
                </h3>
                <div className="space-y-3">
                  <div>
                    <p className="text-sm text-purple-200/60">Total Revenue</p>
                    <p className="text-2xl font-bold text-emerald-400">${client.totalRevenue.toLocaleString()}</p>
                  </div>
                  <div>
                    <p className="text-sm text-purple-200/60">Growth Rate</p>
                    <div className="flex items-center space-x-2">
                      <TrendingUp className="h-4 w-4 text-emerald-400" />
                      <p className="text-emerald-400 font-medium">{client.revenueGrowth}</p>
                    </div>
                  </div>
                  <div>
                    <p className="text-sm text-purple-200/60">Avg Project Value</p>
                    <p className="text-purple-50 font-medium">
                      ${Math.round(client.totalRevenue / client.projects.length).toLocaleString()}
                    </p>
                  </div>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-purple-50 flex items-center space-x-2">
                  <Activity className="h-5 w-5 text-orange-400" />
                  <span>Quick Actions</span>
                </h3>
                <div className="space-y-2">
                  <Button 
                    className="w-full justify-start bg-orange-600 hover:bg-orange-700 text-purple-50"
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    New Project
                  </Button>
                  <Button 
                    variant="outline" 
                    className="w-full justify-start bg-[#18181f]/50 border-[#25252f] text-purple-100/80 hover:text-orange-400 hover:border-orange-500/50 hover:bg-[#25252f]/50"
                  >
                    <Mail className="h-4 w-4 mr-2" />
                    Send Email
                  </Button>
                  <Button 
                    variant="outline" 
                    className="w-full justify-start bg-[#18181f]/50 border-[#25252f] text-purple-100/80 hover:text-orange-400 hover:border-orange-500/50 hover:bg-[#25252f]/50"
                  >
                    <Calendar className="h-4 w-4 mr-2" />
                    Schedule Meeting
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-3 bg-[#18181f]/50 border border-[#25252f]/50">
            <TabsTrigger value="overview" className="text-purple-100/80 data-[state=active]:bg-orange-600 data-[state=active]:text-purple-50 hover:text-orange-400">
              Overview
            </TabsTrigger>
            <TabsTrigger value="projects" className="text-purple-100/80 data-[state=active]:bg-orange-600 data-[state=active]:text-purple-50 hover:text-orange-400">
              Projects
            </TabsTrigger>
            <TabsTrigger value="settings" className="text-purple-100/80 data-[state=active]:bg-orange-600 data-[state=active]:text-purple-50 hover:text-orange-400">
              Settings
            </TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            {/* Contact Information */}
            <Card className="border-[#25252f]/50 bg-[#0f0f12]/50 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-purple-50 flex items-center space-x-2">
                  <MessageSquare className="h-5 w-5 text-orange-400" />
                  <span>Client Notes & Information</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <h4 className="text-sm font-medium text-purple-100/80 mb-2">Address</h4>
                    <p className="text-purple-200/60">{client.address}</p>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-purple-100/80 mb-2">Notes</h4>
                    <p className="text-purple-200/60">{client.notes}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Recent Activity */}
            <Card className="border-[#25252f]/50 bg-[#0f0f12]/50 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-purple-50 flex items-center space-x-2">
                  <Activity className="h-5 w-5 text-orange-400" />
                  <span>Recent Activity</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3 p-3 rounded-lg bg-[#18181f]/30">
                    <CheckCircle className="h-5 w-5 text-emerald-400" />
                    <div>
                      <p className="text-purple-50 font-medium">Project Completed</p>
                      <p className="text-sm text-purple-200/60">Corporate Website Redesign - 2 days ago</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3 p-3 rounded-lg bg-[#18181f]/30">
                    <DollarSign className="h-5 w-5 text-emerald-400" />
                    <div>
                      <p className="text-purple-50 font-medium">Payment Received</p>
                      <p className="text-sm text-purple-200/60">$15,000 for website redesign - 3 days ago</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3 p-3 rounded-lg bg-[#18181f]/30">
                    <Activity className="h-5 w-5 text-blue-400" />
                    <div>
                      <p className="text-purple-50 font-medium">Project Started</p>
                      <p className="text-sm text-purple-200/60">E-commerce Platform Development - 1 week ago</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Projects Tab */}
          <TabsContent value="projects" className="space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-purple-50">Client Projects</h3>
              <Button className="bg-orange-600 hover:bg-orange-700 text-purple-50">
                <Plus className="mr-2 h-4 w-4" />
                New Project
              </Button>
            </div>
            
            <div className="grid gap-6">
              {client.projects.map((project) => (
                <Card key={project.id} className="border-[#25252f]/50 bg-[#0f0f12]/50 backdrop-blur-sm group hover:border-orange-500/30 transition-all">
                  <CardContent className="p-6">
                    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                      {/* Project Screenshot */}
                      <div className="lg:col-span-1">
                        <div 
                          className="w-full h-32 bg-[#18181f]/30 rounded-lg border border-[#25252f]/50 overflow-hidden cursor-pointer group-hover:border-orange-500/30 transition-all"
                          onClick={() => project.liveUrl && window.open(project.liveUrl, '_blank')}
                        >
                          <img
                            src="/zeropoint-web.png"
                            alt={`${project.title} Preview`}
                            className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                            onError={(e) => {
                              const target = e.target as HTMLImageElement;
                              target.style.display = 'none';
                              if (target.nextSibling) {
                                (target.nextSibling as HTMLElement).style.display = 'flex';
                              }
                            }}
                          />
                          <div 
                            className="w-full h-full hidden items-center justify-center bg-[#18181f]/50"
                            style={{ display: 'none' }}
                          >
                            <div className="text-center">
                              <div className="w-8 h-8 mx-auto bg-orange-500/20 rounded-full flex items-center justify-center mb-2">
                                <Globe className="h-4 w-4 text-orange-400" />
                              </div>
                              <p className="text-purple-200/60 text-xs text-center">Preview</p>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Project Details */}
                      <div className="lg:col-span-2">
                        <div className="flex items-center space-x-3 mb-3">
                          <h4 className="text-xl font-semibold text-purple-50">{project.title}</h4>
                          {getProjectStatusBadge(project.status)}
                        </div>
                        <p className="text-purple-200/60 mb-4 leading-relaxed">{project.description}</p>
                        
                        {/* Progress Bar */}
                        <div className="mb-4">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm text-purple-200/60">Progress</span>
                            <span className="text-sm font-medium text-purple-50">{project.progress}%</span>
                          </div>
                          <div className="w-full bg-gray-700/50 rounded-full h-2">
                            <div 
                              className="bg-gradient-to-r from-orange-500 to-orange-600 h-2 rounded-full transition-all duration-500"
                              style={{ width: `${project.progress}%` }}
                            ></div>
                          </div>
                        </div>

                        <div className="flex items-center space-x-6 text-sm text-purple-300/60">
                          <div className="flex items-center space-x-2">
                            <Calendar className="h-4 w-4" />
                            <span>Started: {new Date(project.startDate).toLocaleDateString()}</span>
                          </div>
                          {project.completedDate && (
                            <div className="flex items-center space-x-2">
                              <CheckCircle className="h-4 w-4" />
                              <span>Completed: {new Date(project.completedDate).toLocaleDateString()}</span>
                            </div>
                          )}
                          <div className="flex items-center space-x-2">
                            <DollarSign className="h-4 w-4" />
                            <span>Value: {project.revenue}</span>
                          </div>
                        </div>
                      </div>

                      {/* Project Actions */}
                      <div className="lg:col-span-1 flex flex-col justify-between">
                        <div className="space-y-3">
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => router.push(`/admin/projects/${project.id}`)}
                            className="w-full bg-gray-800/50 border-gray-600 text-gray-300 hover:text-orange-400 hover:border-orange-500/50"
                          >
                            <Eye className="h-4 w-4 mr-2" />
                            View Details
                          </Button>
                          
                          {project.liveUrl && (
                            <Button 
                              variant="outline" 
                              size="sm"
                              onClick={() => window.open(project.liveUrl, '_blank')}
                              className="w-full bg-gray-800/50 border-gray-600 text-gray-300 hover:text-blue-400 hover:border-blue-500/50"
                            >
                              <Globe className="h-4 w-4 mr-2" />
                              Live Site
                            </Button>
                          )}
                          
                          <Button 
                            variant="outline" 
                            size="sm"
                            className="w-full bg-gray-800/50 border-gray-600 text-gray-300 hover:text-green-400 hover:border-green-500/50"
                          >
                            <Receipt className="h-4 w-4 mr-2" />
                            Invoices
                          </Button>
                        </div>
                        
                        {/* Quick Stats */}
                        <div className="bg-[#18181f]/30 rounded-lg p-3 border border-[#25252f]/30 mt-4">
                          <div className="text-center">
                            <div className="text-lg font-bold text-purple-50">{project.progress}%</div>
                            <div className="text-xs text-purple-200/60">Complete</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Settings Tab */}
          <TabsContent value="settings" className="space-y-6">
            {/* Contact Details Settings */}
            <Card className="border-[#25252f]/50 bg-[#0f0f12]/50 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-purple-50 flex items-center space-x-2">
                  <MessageSquare className="h-5 w-5 text-orange-400" />
                  <span>Contact Details</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-purple-100/80">Company Name</label>
                    <input 
                      type="text" 
                      defaultValue={client.name}
                      className="w-full bg-[#18181f]/50 border border-[#25252f]/50 rounded-lg px-3 py-2 text-purple-100/80 focus:outline-none focus:border-orange-400"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-purple-100/80">Contact Person</label>
                    <input 
                      type="text" 
                      defaultValue={client.contact}
                      className="w-full bg-[#18181f]/50 border border-[#25252f]/50 rounded-lg px-3 py-2 text-purple-100/80 focus:outline-none focus:border-orange-400"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-purple-100/80">Email</label>
                    <input 
                      type="email" 
                      defaultValue={client.email}
                      className="w-full bg-[#18181f]/50 border border-[#25252f]/50 rounded-lg px-3 py-2 text-purple-100/80 focus:outline-none focus:border-orange-400"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-purple-100/80">Phone</label>
                    <input 
                      type="tel" 
                      defaultValue={client.phone}
                      className="w-full bg-[#18181f]/50 border border-[#25252f]/50 rounded-lg px-3 py-2 text-purple-100/80 focus:outline-none focus:border-orange-400"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-purple-100/80">Industry</label>
                    <input 
                      type="text" 
                      defaultValue={client.industry}
                      className="w-full bg-[#18181f]/50 border border-[#25252f]/50 rounded-lg px-3 py-2 text-purple-100/80 focus:outline-none focus:border-orange-400"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-purple-100/80">Website</label>
                    <input 
                      type="url" 
                      defaultValue={client.website}
                      className="w-full bg-[#18181f]/50 border border-[#25252f]/50 rounded-lg px-3 py-2 text-purple-100/80 focus:outline-none focus:border-orange-400"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-purple-100/80">Address</label>
                  <textarea 
                    defaultValue={client.address}
                    rows={3}
                    className="w-full bg-[#18181f]/50 border border-[#25252f]/50 rounded-lg px-3 py-2 text-purple-100/80 focus:outline-none focus:border-orange-400 resize-none"
                  ></textarea>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-purple-100/80">Notes</label>
                  <textarea 
                    defaultValue={client.notes}
                    rows={4}
                    className="w-full bg-[#18181f]/50 border border-[#25252f]/50 rounded-lg px-3 py-2 text-purple-100/80 focus:outline-none focus:border-orange-400 resize-none"
                  ></textarea>
                </div>
                <div className="flex justify-end space-x-3">
                  <Button 
                    variant="outline"
                    className="bg-[#18181f]/50 border-[#25252f] text-purple-100/80 hover:text-orange-400 hover:border-orange-500/50 hover:bg-[#25252f]/50"
                  >
                    Cancel
                  </Button>
                  <Button className="bg-orange-600 hover:bg-orange-700 text-purple-50">
                    Save Changes
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Danger Zone */}
            <Card className="border-red-500/50 bg-red-900/10 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-red-400 flex items-center space-x-2">
                  <AlertCircle className="h-5 w-5" />
                  <span>Danger Zone</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-purple-50 font-medium">Delete Client</h4>
                    <p className="text-purple-200/60 text-sm">Permanently delete this client and all associated data.</p>
                  </div>
                  <Button 
                    variant="outline"
                    className="border-red-500/50 text-red-400 hover:bg-red-500/10 hover:border-red-400"
                  >
                    Delete Client
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}