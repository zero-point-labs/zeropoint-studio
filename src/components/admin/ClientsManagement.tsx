"use client"

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Search,
  Plus,
  Edit,
  Trash2,
  Eye,
  Phone,
  Mail,
  Building2,
  TrendingUp,
  Users,
  DollarSign,
  Calendar,
  MoreHorizontal,
  Filter,
  Grid3X3,
  List
} from "lucide-react";
import { Client } from "@/types/admin";

// Enhanced sample data for clients with more details
const clientsData: (Client & { 
  avatar?: string; 
  lastContact?: string; 
  totalRevenue: number;
  activeProjects: number;
  completedProjects: number;
  revenueGrowth: string;
  joinedDate: string;
})[] = [
  {
    id: 1,
    name: "Acme Corporation",
    contact: "John Doe",
    email: "john@acme.com",
    phone: "+1 (555) 111-2222",
    industry: "Technology",
    status: "Active",
    projects: 3,
    revenue: "$25,000",
    totalRevenue: 25000,
    activeProjects: 2,
    completedProjects: 1,
    revenueGrowth: "+15%",
    joinedDate: "2024-01-15",
    lastContact: "2 days ago",
  },
  {
    id: 2,
    name: "Global Innovations",
    contact: "Jane Smith",
    email: "jane@global.com",
    phone: "+1 (555) 333-4444",
    industry: "Manufacturing",
    status: "Active",
    projects: 1,
    revenue: "$15,000",
    totalRevenue: 15000,
    activeProjects: 1,
    completedProjects: 0,
    revenueGrowth: "+8%",
    joinedDate: "2024-02-20",
    lastContact: "1 week ago",
  },
  {
    id: 3,
    name: "Digital Dynamics",
    contact: "Mike Johnson",
    email: "mike@digitaldynamics.com",
    phone: "+1 (555) 555-6666",
    industry: "Marketing",
    status: "Active",
    projects: 2,
    revenue: "$18,500",
    totalRevenue: 18500,
    activeProjects: 1,
    completedProjects: 1,
    revenueGrowth: "+22%",
    joinedDate: "2023-11-10",
    lastContact: "3 days ago",
  },
  {
    id: 4,
    name: "StartupX",
    contact: "Sarah Wilson",
    email: "sarah@startupx.io",
    phone: "+1 (555) 777-8888",
    industry: "Fintech",
    status: "Active",
    projects: 4,
    revenue: "$32,000",
    totalRevenue: 32000,
    activeProjects: 3,
    completedProjects: 1,
    revenueGrowth: "+35%",
    joinedDate: "2023-09-05",
    lastContact: "Today",
  },
];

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

function getInitials(name: string) {
  return name
    .split(' ')
    .map(word => word[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
}

function ClientCard({ client }: { client: typeof clientsData[0] }) {
  const router = useRouter();
  
  const handleCardClick = () => {
    router.push(`/admin/clients/${client.id}`);
  };

  return (
    <Card 
      className="group relative overflow-hidden border-[#25252f] bg-gradient-to-br from-[#0f0f12]/90 to-[#18181f]/50 backdrop-blur-sm hover:from-[#18181f]/90 hover:to-[#25252f]/50 transition-all duration-300 hover:scale-[1.02] hover:shadow-xl hover:shadow-orange-500/10 cursor-pointer"
      onClick={handleCardClick}
    >
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex items-center space-x-3">
            {/* Avatar */}
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-orange-500 to-pink-500 flex items-center justify-center text-purple-50 font-semibold text-sm shadow-lg">
              {getInitials(client.name)}
            </div>
            <div className="flex-1 min-w-0">
              <CardTitle className="text-purple-50 text-lg font-semibold truncate">
                {client.name}
              </CardTitle>
              <p className="text-purple-200/60 text-sm truncate">{client.contact}</p>
            </div>
          </div>
          <div className="flex items-center space-x-1 opacity-0 group-hover:opacity-100 transition-opacity">
            <Button 
              variant="ghost" 
              size="sm" 
              className="h-8 w-8 p-0 text-purple-200/60 hover:text-orange-400 hover:bg-orange-500/10"
              onClick={(e) => {
                e.stopPropagation();
                router.push(`/admin/clients/${client.id}`);
              }}
            >
              <Eye className="h-4 w-4" />
            </Button>
            <Button 
              variant="ghost" 
              size="sm" 
              className="h-8 w-8 p-0 text-purple-200/60 hover:text-orange-400 hover:bg-orange-500/10"
              onClick={(e) => e.stopPropagation()}
            >
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-4">
        {/* Status and Industry */}
        <div className="flex items-center justify-between">
          {getStatusBadge(client.status)}
          <span className="text-xs text-gray-500 bg-gray-800/50 px-2 py-1 rounded-md">
            {client.industry}
          </span>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-gray-800/30 rounded-lg p-3 border border-gray-700/30">
            <div className="flex items-center space-x-2 mb-1">
              <DollarSign className="h-4 w-4 text-emerald-400" />
              <span className="text-xs text-purple-200/60">Revenue</span>
            </div>
            <div className="flex items-center space-x-1">
              <span className="text-lg font-semibold text-purple-50">{client.revenue}</span>
              <span className="text-xs text-emerald-400 font-medium">{client.revenueGrowth}</span>
            </div>
          </div>
          
          <div className="bg-gray-800/30 rounded-lg p-3 border border-gray-700/30">
            <div className="flex items-center space-x-2 mb-1">
              <Users className="h-4 w-4 text-blue-400" />
              <span className="text-xs text-purple-200/60">Projects</span>
            </div>
            <div className="flex items-center space-x-1">
              <span className="text-lg font-semibold text-purple-50">{client.activeProjects}</span>
              <span className="text-xs text-purple-200/60">active</span>
            </div>
          </div>
        </div>

        {/* Contact Info */}
        <div className="space-y-2">
          <div className="flex items-center space-x-2 text-gray-300 text-sm">
            <Mail className="h-3 w-3 text-gray-500" />
            <span className="truncate">{client.email}</span>
          </div>
          <div className="flex items-center justify-between text-xs text-gray-500">
            <div className="flex items-center space-x-1">
              <Calendar className="h-3 w-3" />
              <span>Joined {new Date(client.joinedDate).toLocaleDateString()}</span>
            </div>
            <span>Last contact: {client.lastContact}</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex space-x-2 pt-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <Button 
            variant="ghost" 
            size="sm" 
            className="flex-1 h-8 text-purple-200/60 hover:text-orange-400 hover:bg-orange-500/10"
            onClick={(e) => e.stopPropagation()}
          >
            <Phone className="h-3 w-3 mr-1" />
            Call
          </Button>
          <Button 
            variant="ghost" 
            size="sm" 
            className="flex-1 h-8 text-purple-200/60 hover:text-orange-400 hover:bg-orange-500/10"
            onClick={(e) => e.stopPropagation()}
          >
            <Mail className="h-3 w-3 mr-1" />
            Email
          </Button>
          <Button 
            variant="ghost" 
            size="sm" 
            className="flex-1 h-8 text-purple-200/60 hover:text-orange-400 hover:bg-orange-500/10"
            onClick={(e) => e.stopPropagation()}
          >
            <Edit className="h-3 w-3 mr-1" />
            Edit
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

export function ClientsManagement() {
  const router = useRouter();
  const [searchTerm, setSearchTerm] = useState("");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [statusFilter, setStatusFilter] = useState<string>("all");

  const filteredClients = clientsData.filter(client => {
    const matchesSearch = 
      client.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      client.contact.toLowerCase().includes(searchTerm.toLowerCase()) ||
      client.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      client.industry.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === "all" || client.status.toLowerCase() === statusFilter.toLowerCase();
    
    return matchesSearch && matchesStatus;
  });

  const totalRevenue = clientsData.reduce((sum, client) => sum + client.totalRevenue, 0);
  const activeClients = clientsData.filter(client => client.status === "Active").length;
  const totalProjects = clientsData.reduce((sum, client) => sum + client.activeProjects, 0);

  return (
    <div className="space-y-6">
      {/* Header with Integrated Stats */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-purple-50">Clients</h2>
            <p className="text-purple-200/60 mt-1">Manage and track your client relationships</p>
          </div>
          <Button 
            onClick={() => router.push('/admin/clients/new')}
            className="bg-gradient-to-r from-orange-600 to-orange-500 hover:from-orange-700 hover:to-orange-600 text-purple-50 shadow-lg hover:shadow-xl transition-all"
          >
            <Plus className="mr-2 h-4 w-4" />
            Add Client
          </Button>
        </div>

        {/* Integrated Stats Bar */}
        <div className="flex items-center justify-between p-4 rounded-xl bg-gradient-to-r from-[#0f0f12]/80 via-[#18181f]/60 to-[#0f0f12]/80 border border-[#25252f]/50 backdrop-blur-sm">
          <div className="flex items-center space-x-8">
            <div className="flex items-center space-x-3">
              <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-emerald-500/20 border border-emerald-500/30">
                <DollarSign className="h-4 w-4 text-emerald-400" />
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-wide">Revenue</p>
                <p className="text-lg font-bold text-purple-50">${totalRevenue.toLocaleString()}</p>
              </div>
            </div>
            
            <div className="w-px h-8 bg-gray-700/50"></div>
            
            <div className="flex items-center space-x-3">
              <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-blue-500/20 border border-blue-500/30">
                <Building2 className="h-4 w-4 text-blue-400" />
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-wide">Active</p>
                <p className="text-lg font-bold text-purple-50">{activeClients} clients</p>
              </div>
            </div>
            
            <div className="w-px h-8 bg-gray-700/50"></div>
            
            <div className="flex items-center space-x-3">
              <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-orange-500/20 border border-orange-500/30">
                <Users className="h-4 w-4 text-orange-400" />
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-wide">Projects</p>
                <p className="text-lg font-bold text-purple-50">{totalProjects} active</p>
              </div>
            </div>
          </div>
          
          {/* Quick Stats on the Right */}
          <div className="hidden lg:flex items-center space-x-4 text-sm text-purple-200/60">
            <div className="flex items-center space-x-1">
              <div className="w-2 h-2 rounded-full bg-emerald-400"></div>
              <span>Avg: ${Math.round(totalRevenue / clientsData.length).toLocaleString()}/client</span>
            </div>
            <div className="flex items-center space-x-1">
              <div className="w-2 h-2 rounded-full bg-orange-400"></div>
              <span>{Math.round((totalProjects / activeClients) * 10) / 10} projects/client</span>
            </div>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
        <div className="flex flex-col sm:flex-row gap-3 flex-1">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-purple-200/60 h-4 w-4" />
            <Input
              placeholder="Search clients, contacts, or industries..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 bg-gray-800/50 border-gray-600 text-gray-200 placeholder-gray-400 focus:border-orange-500/50 focus:ring-orange-500/20"
            />
          </div>
          
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setStatusFilter(statusFilter === "all" ? "active" : "all")}
              className="border-[#25252f] bg-[#18181f]/50 text-purple-100/80 hover:text-orange-400 hover:border-orange-500/50 hover:bg-[#25252f]/50"
            >
              <Filter className="mr-2 h-4 w-4" />
              {statusFilter === "all" ? "All Status" : "Active Only"}
            </Button>
            
            <div className="flex border border-gray-600 rounded-md p-1 bg-gray-800/50">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setViewMode("grid")}
                className={`h-7 px-2 ${viewMode === "grid" ? "bg-orange-600 text-purple-50" : "text-purple-200/60 hover:text-orange-400"}`}
              >
                <Grid3X3 className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setViewMode("list")}
                className={`h-7 px-2 ${viewMode === "list" ? "bg-orange-600 text-purple-50" : "text-purple-200/60 hover:text-orange-400"}`}
              >
                <List className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Clients Grid */}
      <div className={`grid gap-6 ${viewMode === "grid" ? "grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4" : "grid-cols-1"}`}>
        {filteredClients.map((client) => (
          <ClientCard key={client.id} client={client} />
        ))}
      </div>

      {/* Empty State */}
      {filteredClients.length === 0 && (
        <div className="text-center py-12">
          <Building2 className="h-12 w-12 text-gray-600 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-300 mb-2">No clients found</h3>
          <p className="text-gray-500 mb-4">
            {searchTerm ? "Try adjusting your search terms" : "Get started by adding your first client"}
          </p>
          <Button 
            onClick={() => router.push('/admin/clients/new')}
            className="bg-orange-600 hover:bg-orange-700 text-purple-50"
          >
            <Plus className="mr-2 h-4 w-4" />
            Add Your First Client
          </Button>
        </div>
      )}
    </div>
  );
}
