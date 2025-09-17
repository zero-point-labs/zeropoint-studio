"use client"

import React, { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { useSupabaseLeads } from "@/hooks/useSupabaseLeads";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { 
  Search,
  Plus,
  Edit,
  Trash2,
  Eye,
  ExternalLink,
  Bot,
  Globe,
  Users,
  FileText,
  MessageSquare,
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  Filter,
  Calendar,
  Bell,
  Clock,
  AlertCircle,
  CheckCircle,
  Activity,
  TrendingUp,
  Target,
  Settings,
  Sparkles
} from "lucide-react";
import {
  useReactTable,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  createColumnHelper,
  flexRender,
  type SortingState,
  type ColumnFiltersState,
} from "@tanstack/react-table";

type LeadStatus = 'new' | 'contacted' | 'qualified' | 'proposal' | 'won' | 'lost' | 'nurturing';

// Sample data for each table
const aiBotLeads = [
  {
    id: 1,
    name: "John Smith",
    email: "john.smith@example.com",
    company: "TechCorp Inc",
    conversationSummary: "Customer expressed interest in modernizing their outdated website. Mentioned they're losing customers due to poor mobile experience.",
    aiLeadScore: 8,
    budgetMentioned: "$10k-20k",
    timelineMentioned: "Q1 2024",
    detectedIntent: ["website_redesign", "mobile_optimization", "e-commerce"],
    painPoints: ["Poor mobile experience", "Slow loading times", "Outdated design"],
    dateAdded: "2024-01-15",
    status: "new" as LeadStatus
  },
  {
    id: 2,
    name: "Emma Wilson",
    email: "emma@startup.co",
    company: "GrowthCo",
    conversationSummary: "Asked about e-commerce solutions and inventory management systems. Mentioned current platform limitations.",
    aiLeadScore: 9,
    budgetMentioned: "$15k-25k",
    timelineMentioned: "Next quarter",
    detectedIntent: ["e-commerce", "inventory_management", "platform_migration"],
    painPoints: ["Platform limitations", "Poor inventory tracking", "Mobile checkout issues"],
    dateAdded: "2024-01-14",
    status: "qualified" as LeadStatus
  }
];

// Website leads are now loaded from Supabase via useSupabaseLeads hook

const socialMediaLeads = [
  {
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
    dateEngaged: "2024-01-12",
    status: "proposal" as LeadStatus
  },
  {
    id: 2,
    name: "Alex Rodriguez",
    email: "alex@restaurant.com",
    company: "Rodriguez Restaurant Group",
    platform: "instagram" as const,
    engagementType: "story_reply" as const,
    socialProfileUrl: "https://instagram.com/rodriguezrestaurants",
    postOrAdId: "story_67890",
    campaignName: "restaurant_branding_2024",
    audienceSegment: "restaurant_owners",
    socialFollowingSize: "5000+",
    dateEngaged: "2024-01-11",
    status: "contacted" as LeadStatus
  }
];

const customLeads = [
  {
    id: 1,
    name: "Robert Johnson",
    email: "robert@consulting.com",
    phone: "+1 (555) 234-5678",
    company: "Johnson Consulting",
    title: "Managing Partner",
    leadSource: "Conference - Web Summit 2024",
    industry: "Business Consulting",
    companySize: "51-200",
    notes: "Met at Web Summit, interested in redesigning consulting website with client portal",
    estimatedValue: 35000,
    priority: "high" as "low" | "medium" | "high" | "urgent",
    assignedTo: "Sarah M.",
    dateAdded: "2024-01-10",
    status: "contacted" as LeadStatus
  }
];

// Follow-up data
const followUps = [
  {
    id: 1,
    title: "Q1 Website Redesign Follow-up",
    leadId: 1,
    leadName: "John Smith",
    leadEmail: "john.smith@techcorp.com",
    leadCompany: "TechCorp Inc",
    type: "sales_follow_up",
    status: "pending",
    priority: "high",
    dueDate: "2024-12-20",
    reminderDate: "2024-12-18",
    description: "Following up on the initial conversation about modernizing their corporate website.",
    createdDate: "2024-12-10",
    lastUpdated: "2024-12-12"
  },
  {
    id: 2,
    title: "Proposal Review Check-in",
    leadId: 2,
    leadName: "Lisa Chen",
    leadEmail: "lisa@healthtech.com",
    leadCompany: "HealthTech Solutions",
    type: "proposal_follow_up",
    status: "pending",
    priority: "medium",
    dueDate: "2024-12-18",
    reminderDate: "2024-12-17",
    description: "Check if client has reviewed the healthcare website proposal and answer any questions.",
    createdDate: "2024-12-08",
    lastUpdated: "2024-12-10"
  },
  {
    id: 3,
    title: "Contract Signature Follow-up",
    leadId: 3,
    leadName: "Michael Brown",
    leadEmail: "mbrown@startup.io",
    leadCompany: "StartupXYZ",
    type: "contract_follow_up",
    status: "completed",
    priority: "high",
    dueDate: "2024-12-15",
    reminderDate: "2024-12-14",
    description: "Follow up on contract signature and project kickoff scheduling.",
    createdDate: "2024-12-05",
    lastUpdated: "2024-12-15",
    completedDate: "2024-12-15"
  }
];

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

function getFollowUpStatusBadge(status: string) {
  const colors = {
    "pending": "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
    "completed": "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
    "overdue": "bg-red-500/20 text-red-400 border-red-500/30",
    "cancelled": "bg-gray-500/20 text-purple-200/60 border-gray-500/30",
  };

  return (
    <Badge 
      variant="outline"
      className={`${colors[status as keyof typeof colors] || colors.pending} border backdrop-blur-sm text-xs`}
    >
      {status}
    </Badge>
  );
}

function getFollowUpTypeLabel(type: string) {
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

export function LeadsManagement() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("website"); // Start with website tab as main
  
  // Load website leads from Supabase
  const { 
    leads: websiteLeads, 
    loading: websiteLoading, 
    error: websiteError 
  } = useSupabaseLeads({
    filter: { source_type: 'website' },
    realTimeUpdates: true
  });
  
  // States for editable tables
  const [customLeadsList, setCustomLeadsList] = useState(customLeads);
  const [followUpsList, setFollowUpsList] = useState(followUps);
  
  // Table states for each tab
  const [aiBotSearch, setAiBotSearch] = useState("");
  const [aiBotStatusFilter, setAiBotStatusFilter] = useState("all");
  const [aiBotSorting, setAiBotSorting] = useState<SortingState>([]);
  
  const [websiteSearch, setWebsiteSearch] = useState("");
  const [websiteStatusFilter, setWebsiteStatusFilter] = useState("all");
  const [websiteSorting, setWebsiteSorting] = useState<SortingState>([]);
  
  const [socialSearch, setSocialSearch] = useState("");
  const [socialStatusFilter, setSocialStatusFilter] = useState("all");
  const [socialPlatformFilter, setSocialPlatformFilter] = useState("all");
  const [socialSorting, setSocialSorting] = useState<SortingState>([]);
  
  const [customSearch, setCustomSearch] = useState("");
  const [customStatusFilter, setCustomStatusFilter] = useState("all");
  const [customPriorityFilter, setCustomPriorityFilter] = useState("all");
  const [customSorting, setCustomSorting] = useState<SortingState>([]);
  
  const [followUpSearch, setFollowUpSearch] = useState("");
  const [followUpStatusFilter, setFollowUpStatusFilter] = useState("all");
  const [followUpTypeFilter, setFollowUpTypeFilter] = useState("all");
  
  // Dialog states (only for add forms now)
  const [isAddCustomDialogOpen, setIsAddCustomDialogOpen] = useState(false);
  const [isAddFollowUpDialogOpen, setIsAddFollowUpDialogOpen] = useState(false);
  
  // Form states
  const [customForm, setCustomForm] = useState({
    name: "", email: "", phone: "", company: "", title: "",
    leadSource: "", industry: "", companySize: "", notes: "", estimatedValue: "", priority: "medium", assignedTo: ""
  });
  
  const [followUpForm, setFollowUpForm] = useState({
    title: "",
    leadId: "",
    leadName: "",
    leadEmail: "",
    leadCompany: "",
    type: "sales_follow_up",
    priority: "medium",
    dueDate: "",
    reminderDate: "",
    reminderTime: "09:00",
    description: "",
    notes: ""
  });

  // Form handlers
  const handleAddCustomLead = () => {
    if (!customForm.name || !customForm.email) return;
    
    const newLead = {
      id: Math.max(...customLeadsList.map(l => l.id), 0) + 1,
      name: customForm.name,
      email: customForm.email,
      phone: customForm.phone || "",
      company: customForm.company || "",
      title: customForm.title || "",
      leadSource: customForm.leadSource || "",
      industry: customForm.industry || "",
      companySize: customForm.companySize || "",
      notes: customForm.notes || "",
      estimatedValue: parseInt(customForm.estimatedValue) || 0,
      priority: customForm.priority as "low" | "medium" | "high" | "urgent",
      assignedTo: customForm.assignedTo || "",
      dateAdded: new Date().toISOString().split('T')[0],
      status: "new" as LeadStatus
    };
    
    setCustomLeadsList([...customLeadsList, newLead]);
    setCustomForm({ name: "", email: "", phone: "", company: "", title: "", leadSource: "", industry: "", companySize: "", notes: "", estimatedValue: "", priority: "medium", assignedTo: "" });
    setIsAddCustomDialogOpen(false);
  };

  const handleAddFollowUp = () => {
    if (!followUpForm.title || !followUpForm.leadName) return;
    
    const newFollowUp = {
      id: Math.max(...followUpsList.map(f => f.id), 0) + 1,
      title: followUpForm.title,
      leadId: parseInt(followUpForm.leadId) || Math.max(...followUpsList.map(f => f.leadId), 0) + 1,
      leadName: followUpForm.leadName,
      leadEmail: followUpForm.leadEmail,
      leadCompany: followUpForm.leadCompany,
      type: followUpForm.type,
      status: "pending",
      priority: followUpForm.priority,
      dueDate: followUpForm.dueDate,
      reminderDate: followUpForm.reminderDate,
      description: followUpForm.description,
      createdDate: new Date().toISOString().split('T')[0],
      lastUpdated: new Date().toISOString().split('T')[0]
    };
    
    setFollowUpsList([...followUpsList, newFollowUp]);
    setFollowUpForm({
      title: "",
      leadId: "",
      leadName: "",
      leadEmail: "",
      leadCompany: "",
      type: "sales_follow_up",
      priority: "medium",
      dueDate: "",
      reminderDate: "",
      reminderTime: "09:00",
      description: "",
      notes: ""
    });
    setIsAddFollowUpDialogOpen(false);
  };

  // Filtered data for each table
  const filteredAiBotLeads = useMemo(() => {
    return aiBotLeads.filter(lead => {
      const matchesSearch = lead.name.toLowerCase().includes(aiBotSearch.toLowerCase()) ||
                           lead.email.toLowerCase().includes(aiBotSearch.toLowerCase()) ||
                           lead.company.toLowerCase().includes(aiBotSearch.toLowerCase());
      const matchesStatus = aiBotStatusFilter === "all" || lead.status === aiBotStatusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [aiBotSearch, aiBotStatusFilter]);

  const filteredWebsiteLeads = useMemo(() => {
    if (!websiteLeads) return [];
    
    return websiteLeads.filter(lead => {
      const matchesSearch = lead.name.toLowerCase().includes(websiteSearch.toLowerCase()) ||
                           lead.email.toLowerCase().includes(websiteSearch.toLowerCase()) ||
                           (lead.company && lead.company.toLowerCase().includes(websiteSearch.toLowerCase()));
      const matchesStatus = websiteStatusFilter === "all" || lead.status === websiteStatusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [websiteLeads, websiteSearch, websiteStatusFilter]);

  const filteredSocialLeads = useMemo(() => {
    return socialMediaLeads.filter(lead => {
      const matchesSearch = lead.name.toLowerCase().includes(socialSearch.toLowerCase()) ||
                           lead.email.toLowerCase().includes(socialSearch.toLowerCase()) ||
                           lead.company.toLowerCase().includes(socialSearch.toLowerCase());
      const matchesStatus = socialStatusFilter === "all" || lead.status === socialStatusFilter;
      const matchesPlatform = socialPlatformFilter === "all" || lead.platform === socialPlatformFilter;
      return matchesSearch && matchesStatus && matchesPlatform;
    });
  }, [socialSearch, socialStatusFilter, socialPlatformFilter]);

  const filteredCustomLeads = useMemo(() => {
    return customLeadsList.filter(lead => {
      const matchesSearch = lead.name.toLowerCase().includes(customSearch.toLowerCase()) ||
                           lead.email.toLowerCase().includes(customSearch.toLowerCase()) ||
                           (lead.company && lead.company.toLowerCase().includes(customSearch.toLowerCase()));
      const matchesStatus = customStatusFilter === "all" || lead.status === customStatusFilter;
      const matchesPriority = customPriorityFilter === "all" || lead.priority === customPriorityFilter;
      return matchesSearch && matchesStatus && matchesPriority;
    });
  }, [customLeadsList, customSearch, customStatusFilter, customPriorityFilter]);

  const filteredFollowUps = useMemo(() => {
    return followUpsList.filter(followUp => {
      const matchesSearch = followUp.title.toLowerCase().includes(followUpSearch.toLowerCase()) ||
                           followUp.leadName.toLowerCase().includes(followUpSearch.toLowerCase()) ||
                           followUp.leadCompany.toLowerCase().includes(followUpSearch.toLowerCase());
      const matchesStatus = followUpStatusFilter === "all" || followUp.status === followUpStatusFilter;
      const matchesType = followUpTypeFilter === "all" || followUp.type === followUpTypeFilter;
      
      return matchesSearch && matchesStatus && matchesType;
    });
  }, [followUpsList, followUpSearch, followUpStatusFilter, followUpTypeFilter]);

  // Row click handlers - navigate to detail pages
  const handleAiBotRowClick = (lead: any) => {
    router.push(`/admin/leads/ai-bot/${lead.id}`);
  };

  const handleWebsiteRowClick = (lead: any) => {
    router.push(`/admin/leads/website/${lead.id}`);
  };

  const handleSocialRowClick = (lead: any) => {
    router.push(`/admin/leads/social/${lead.id}`);
  };

  const handleCustomRowClick = (lead: any) => {
    router.push(`/admin/leads/custom/${lead.id}`);
  };

  const handleFollowUpRowClick = (followUp: any) => {
    router.push(`/admin/leads/follow-up/${followUp.id}`);
  };

  // Enhanced Table Component with Controls
  const EnhancedTable = ({ 
    data, 
    columns, 
    searchValue, 
    onSearchChange, 
    filters, 
    sorting, 
    onSortingChange,
    theme = "gray",
    onRowClick 
  }: {
    data: any[];
    columns: any[];
    searchValue: string;
    onSearchChange: (value: string) => void;
    filters?: React.ReactNode;
    sorting: SortingState;
    onSortingChange: (sorting: SortingState | ((prev: SortingState) => SortingState)) => void;
    theme?: string;
    onRowClick?: (row: any) => void;
  }) => {
    const table = useReactTable({
      data,
      columns,
      getCoreRowModel: getCoreRowModel(),
      getPaginationRowModel: getPaginationRowModel(),
      getSortedRowModel: getSortedRowModel(),
      state: {
        sorting,
        pagination: {
          pageIndex: 0,
          pageSize: 10,
        },
      },
      onSortingChange,
      initialState: {
        pagination: {
          pageSize: 10,
        },
      },
    });

    const themeColors = {
      orange: { border: "border-orange-500/30", bg: "bg-orange-950/10", row: "border-orange-700/20 hover:bg-orange-900/10" },
      blue: { border: "border-blue-500/30", bg: "bg-blue-950/10", row: "border-blue-700/20 hover:bg-blue-900/10" },
      purple: { border: "border-purple-500/30", bg: "bg-purple-950/10", row: "border-purple-700/20 hover:bg-purple-900/10" },
      green: { border: "border-green-500/30", bg: "bg-green-950/10", row: "border-green-700/20 hover:bg-green-900/10" },
      cyan: { border: "border-cyan-500/30", bg: "bg-cyan-950/10", row: "border-cyan-700/20 hover:bg-cyan-900/10" },
      gray: { border: "border-[#25252f]/30", bg: "bg-[#0f0f12]/30", row: "border-[#25252f]/20 hover:bg-[#18181f]/30" }
    };

    const colors = themeColors[theme as keyof typeof themeColors] || themeColors.gray;

    return (
      <div className="space-y-4">
        {/* Search and Filter Controls */}
        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-purple-200/60 h-4 w-4" />
            <Input
              placeholder="Search leads..."
              value={searchValue}
              onChange={(e) => onSearchChange(e.target.value)}
              className="pl-10 bg-[#18181f]/50 border-gray-600 text-purple-100 placeholder-gray-400"
            />
          </div>
          {filters && (
            <div className="flex gap-2">
              {filters}
            </div>
          )}
        </div>

        {/* Table */}
        <div className={`rounded-md border ${colors.border} ${colors.bg} backdrop-blur-sm`}>
          <Table>
            <TableHeader>
              {table.getHeaderGroups().map((headerGroup) => (
                <TableRow key={headerGroup.id} className={`${colors.row.split(' ')[0]} hover:bg-[#18181f]/50`}>
                  {headerGroup.headers.map((header) => (
                    <TableHead key={header.id} className="text-purple-100">
                      {header.isPlaceholder ? null : (
                        <div
                          className={header.column.getCanSort() ? "cursor-pointer select-none flex items-center gap-2" : ""}
                          onClick={header.column.getToggleSortingHandler()}
                        >
                          {flexRender(header.column.columnDef.header, header.getContext())}
                          {header.column.getCanSort() && (
                            <span className="text-purple-200/60">
                              {header.column.getIsSorted() === "desc" ? (
                                <ArrowDown className="h-3 w-3" />
                              ) : header.column.getIsSorted() === "asc" ? (
                                <ArrowUp className="h-3 w-3" />
                              ) : (
                                <ArrowUpDown className="h-3 w-3" />
                              )}
                            </span>
                          )}
                        </div>
                      )}
                    </TableHead>
                  ))}
                </TableRow>
              ))}
            </TableHeader>
            <TableBody>
              {table.getRowModel().rows?.length ? (
                table.getRowModel().rows.map((row) => (
                  <TableRow 
                    key={row.id} 
                    className={`${colors.row} ${onRowClick ? 'cursor-pointer' : ''}`}
                    onClick={() => onRowClick && onRowClick(row.original)}
                  >
                    {row.getVisibleCells().map((cell) => (
                      <TableCell 
                        key={cell.id}
                        onClick={(e) => {
                          // Prevent row click when clicking on action buttons
                          if ((e.target as HTMLElement).closest('button')) {
                            e.stopPropagation();
                          }
                        }}
                      >
                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                      </TableCell>
                    ))}
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={columns.length} className="h-24 text-center text-purple-200/60">
                    No results found.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between px-2">
          <div className="flex-1 text-sm text-purple-200/60">
            {table.getFilteredRowModel().rows.length} total leads
          </div>
          <div className="flex items-center space-x-6 lg:space-x-8">
            <div className="flex items-center space-x-2">
              <p className="text-sm font-medium text-purple-100">Rows per page</p>
              <Select
                value={`${table.getState().pagination.pageSize}`}
                onValueChange={(value) => {
                  table.setPageSize(Number(value))
                }}
              >
                <SelectTrigger className="h-8 w-[70px] bg-[#18181f]/50 border-gray-600 text-purple-100">
                  <SelectValue placeholder={table.getState().pagination.pageSize} />
                </SelectTrigger>
                <SelectContent side="top" className="bg-[#18181f] border-[#25252f]">
                  {[10, 20, 30, 40, 50].map((pageSize) => (
                    <SelectItem key={pageSize} value={`${pageSize}`} className="text-purple-100 focus:bg-gray-700">
                      {pageSize}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="flex w-[100px] items-center justify-center text-sm font-medium text-purple-100">
              Page {table.getState().pagination.pageIndex + 1} of{" "}
              {table.getPageCount()}
            </div>
            <div className="flex items-center space-x-2">
              <Button
                className="hidden h-8 w-8 p-0 lg:flex bg-[#25252f] hover:bg-[#18181f] text-purple-50 disabled:bg-[#18181f] disabled:text-purple-300/60"
                onClick={() => table.setPageIndex(0)}
                disabled={!table.getCanPreviousPage()}
              >
                <span className="sr-only">Go to first page</span>
                <ChevronsLeft className="h-4 w-4" />
              </Button>
              <Button
                className="h-8 w-8 p-0 bg-[#25252f] hover:bg-[#18181f] text-purple-50 disabled:bg-[#18181f] disabled:text-purple-300/60"
                onClick={() => table.previousPage()}
                disabled={!table.getCanPreviousPage()}
              >
                <span className="sr-only">Go to previous page</span>
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <Button
                className="h-8 w-8 p-0 bg-[#25252f] hover:bg-[#18181f] text-purple-50 disabled:bg-[#18181f] disabled:text-purple-300/60"
                onClick={() => table.nextPage()}
                disabled={!table.getCanNextPage()}
              >
                <span className="sr-only">Go to next page</span>
                <ChevronRight className="h-4 w-4" />
              </Button>
              <Button
                className="hidden h-8 w-8 p-0 lg:flex bg-[#25252f] hover:bg-[#18181f] text-purple-50 disabled:bg-[#18181f] disabled:text-purple-300/60"
                onClick={() => table.setPageIndex(table.getPageCount() - 1)}
                disabled={!table.getCanNextPage()}
              >
                <span className="sr-only">Go to last page</span>
                <ChevronsRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // Column definitions for each table
  const aiBotColumns = useMemo(() => [
    {
      accessorKey: "name",
      header: "Name & Contact",
      cell: ({ row }: any) => (
        <div>
          <div className="font-medium text-purple-100">{row.original.name}</div>
          <div className="text-sm text-purple-200/60">{row.original.email}</div>
          <div className="text-xs text-gray-500">{row.original.company}</div>
        </div>
      )
    },
    {
      accessorKey: "conversationSummary",
      header: "Conversation",
      cell: ({ row }: any) => (
        <div className="max-w-xs">
          <p className="text-sm text-purple-100/80 line-clamp-2">{row.original.conversationSummary}</p>
        </div>
      )
    },
    {
      accessorKey: "aiLeadScore",
      header: "AI Score",
      cell: ({ row }: any) => (
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-orange-400">{row.original.aiLeadScore}/10</span>
          <div className="w-16 h-1.5 bg-gray-700 rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-red-500 via-yellow-500 to-green-500 rounded-full"
              style={{ width: `${(row.original.aiLeadScore / 10) * 100}%` }}
            />
          </div>
        </div>
      )
    },
    {
      accessorKey: "budgetMentioned",
      header: "Budget",
      cell: ({ row }: any) => (
        <span className="text-sm text-purple-100/80">{row.original.budgetMentioned || "—"}</span>
      )
    },
    {
      accessorKey: "detectedIntent",
      header: "Intent",
      cell: ({ row }: any) => (
        <div className="flex flex-wrap gap-1">
          {row.original.detectedIntent.slice(0, 2).map((intent: string, index: number) => (
            <Badge key={index} className="bg-orange-900/50 text-orange-200 text-xs">
              {intent.replace(/_/g, ' ')}
            </Badge>
          ))}
          {row.original.detectedIntent.length > 2 && (
            <Badge className="bg-[#18181f] text-purple-200/60 text-xs">+{row.original.detectedIntent.length - 2}</Badge>
          )}
        </div>
      )
    },
    {
      accessorKey: "status",
      header: "Status",
      cell: ({ row }: any) => getStatusBadge(row.original.status)
    },
    {
      id: "actions",
      header: "",
      cell: ({ row }: any) => (
        <div className="flex justify-end">
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={() => router.push(`/admin/leads/ai-bot/${row.original.id}`)}
            className="text-purple-200/60 hover:text-orange-400 hover:bg-[#18181f]/50"
          >
            <Eye className="h-4 w-4" />
          </Button>
        </div>
      )
    }
  ], [router]);

  const websiteColumns = useMemo(() => [
    {
      accessorKey: "name",
      header: "Contact Info",
      cell: ({ row }: any) => (
        <div>
          <div className="font-medium text-purple-100">{row.original.name}</div>
          <div className="text-sm text-purple-200/60">{row.original.email}</div>
          <div className="text-xs text-gray-500">{row.original.company || "—"}</div>
          {row.original.phone && <div className="text-xs text-gray-500">{row.original.phone}</div>}
        </div>
      )
    },
    {
      accessorKey: "form_type",
      header: "Form",
      cell: ({ row }: any) => (
        <div className="flex flex-wrap gap-1">
          <Badge className="bg-blue-900/50 text-blue-200 text-xs">
            {row.original.form_type || "Simple Form"}
          </Badge>
        </div>
      )
    },
    {
      accessorKey: "source_details.projectType",
      header: "Project Type",
      cell: ({ row }: any) => (
        <div className="flex flex-wrap gap-1">
          {row.original.source_details?.projectType ? (
            <Badge className="bg-blue-900/50 text-blue-200 text-xs">
              {row.original.source_details.projectType.replace(/_/g, ' ')}
            </Badge>
          ) : (
            <span className="text-sm text-purple-100/60">—</span>
          )}
        </div>
      )
    },
    {
      accessorKey: "budget_range",
      header: "Budget",
      cell: ({ row }: any) => (
        <span className="text-sm text-purple-100/80">{row.original.budget_range || "—"}</span>
      )
    },
    {
      accessorKey: "timeline",
      header: "Timeline",
      cell: ({ row }: any) => (
        <span className="text-sm text-purple-100/80">{row.original.timeline || "—"}</span>
      )
    },
    {
      accessorKey: "status",
      header: "Status",
      cell: ({ row }: any) => getStatusBadge(row.original.status)
    },
    {
      id: "actions",
      header: "",
      cell: ({ row }: any) => (
        <div className="flex justify-end">
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={() => router.push(`/admin/leads/website/${row.original.id}`)}
            className="text-purple-200/60 hover:text-blue-400 hover:bg-[#18181f]/50"
          >
            <Eye className="h-4 w-4" />
          </Button>
        </div>
      )
    }
  ], [router]);

  const socialColumns = useMemo(() => [
    {
      accessorKey: "name",
      header: "Contact Info",
      cell: ({ row }: any) => (
        <div>
          <div className="font-medium text-purple-100">{row.original.name}</div>
          <div className="text-sm text-purple-200/60">{row.original.email}</div>
          <div className="text-xs text-gray-500">{row.original.company}</div>
        </div>
      )
    },
    {
      accessorKey: "platform",
      header: "Platform",
      cell: ({ row }: any) => (
        <div className="flex items-center gap-2">
          <span className="text-lg">
            {row.original.platform === "linkedin" ? "💼" : 
             row.original.platform === "facebook" ? "📘" : 
             row.original.platform === "instagram" ? "📸" : "🐦"}
          </span>
          <span className="text-sm text-purple-100/80 capitalize">{row.original.platform}</span>
        </div>
      )
    },
    {
      accessorKey: "engagementType",
      header: "Engagement",
      cell: ({ row }: any) => (
        <Badge className="bg-purple-900/50 text-purple-200 text-xs">
          {row.original.engagementType.replace(/_/g, ' ')}
        </Badge>
      )
    },
    {
      accessorKey: "socialProfileUrl",
      header: "Profile",
      cell: ({ row }: any) => (
        row.original.socialProfileUrl ? (
          <a href={row.original.socialProfileUrl} target="_blank" rel="noopener noreferrer" className="text-purple-400 hover:text-purple-300 text-sm flex items-center gap-1">
            Profile <ExternalLink className="h-3 w-3" />
          </a>
        ) : "—"
      )
    },
    {
      accessorKey: "campaignName",
      header: "Campaign",
      cell: ({ row }: any) => (
        <span className="text-sm text-purple-100/80">{row.original.campaignName || "—"}</span>
      )
    },
    {
      accessorKey: "status",
      header: "Status",
      cell: ({ row }: any) => getStatusBadge(row.original.status)
    },
    {
      id: "actions",
      header: "",
      cell: ({ row }: any) => (
        <div className="flex justify-end">
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={() => router.push(`/admin/leads/social/${row.original.id}`)}
            className="text-purple-200/60 hover:text-purple-400 hover:bg-[#18181f]/50"
          >
            <Eye className="h-4 w-4" />
          </Button>
        </div>
      )
    }
  ], [router]);

  const customColumns = useMemo(() => [
    {
      accessorKey: "name",
      header: "Contact Info",
      cell: ({ row }: any) => (
        <div>
          <div className="font-medium text-purple-100">{row.original.name}</div>
          <div className="text-sm text-purple-200/60">{row.original.email}</div>
          <div className="text-xs text-gray-500">{row.original.company}</div>
          {row.original.title && <div className="text-xs text-gray-500">{row.original.title}</div>}
        </div>
      )
    },
    {
      accessorKey: "leadSource",
      header: "Source",
      cell: ({ row }: any) => (
        <span className="text-sm text-purple-100/80">{row.original.leadSource || "—"}</span>
      )
    },
    {
      accessorKey: "industry",
      header: "Industry",
      cell: ({ row }: any) => (
        <span className="text-sm text-purple-100/80">{row.original.industry || "—"}</span>
      )
    },
    {
      accessorKey: "estimatedValue",
      header: "Est. Value",
      cell: ({ row }: any) => (
        <span className="text-orange-400 font-medium">
          {row.original.estimatedValue ? `$${row.original.estimatedValue.toLocaleString()}` : "—"}
        </span>
      )
    },
    {
      accessorKey: "priority",
      header: "Priority",
      cell: ({ row }: any) => getPriorityBadge(row.original.priority)
    },
    {
      accessorKey: "assignedTo",
      header: "Assigned",
      cell: ({ row }: any) => (
        <span className="text-sm text-purple-100/80">{row.original.assignedTo || "—"}</span>
      )
    },
    {
      accessorKey: "status",
      header: "Status",
      cell: ({ row }: any) => getStatusBadge(row.original.status)
    },
    {
      id: "actions",
      header: "",
      cell: ({ row }: any) => (
        <div className="flex justify-end gap-2">
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={() => router.push(`/admin/leads/custom/${row.original.id}`)}
            className="text-purple-200/60 hover:text-green-400 hover:bg-[#18181f]/50"
          >
            <Eye className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="sm" className="text-purple-200/60 hover:text-red-400 hover:bg-[#18181f]/50">
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      )
    }
  ], [router]);

  const coldOutreachColumns = useMemo(() => [
    {
      accessorKey: "name",
      header: "Contact Info",
      cell: ({ row }: any) => (
        <div>
          <div className="font-medium text-purple-100">{row.original.name}</div>
          <div className="text-sm text-purple-200/60">{row.original.email}</div>
          <div className="text-xs text-gray-500">{row.original.company}</div>
          {row.original.title && <div className="text-xs text-gray-500">{row.original.title}</div>}
        </div>
      )
    },
    {
      accessorKey: "outreachCampaignName",
      header: "Campaign",
      cell: ({ row }: any) => (
        <span className="text-sm text-purple-100/80">{row.original.outreachCampaignName || "—"}</span>
      )
    },
    {
      accessorKey: "platformUsed",
      header: "Platform",
      cell: ({ row }: any) => (
        <div className="flex items-center gap-1">
          <span className="text-lg">
            {row.original.platformUsed === "linkedin" ? "💼" : 
             row.original.platformUsed === "email" ? "📧" : "📞"}
          </span>
          <span className="text-sm text-purple-100/80 capitalize">{row.original.platformUsed}</span>
        </div>
      )
    },
    {
      accessorKey: "templateUsed",
      header: "Template",
      cell: ({ row }: any) => (
        <span className="text-sm text-purple-100/80">{row.original.templateUsed || "—"}</span>
      )
    },
    {
      accessorKey: "leadTemperature",
      header: "Temperature",
      cell: ({ row }: any) => (
        <Badge className={
          row.original.leadTemperature === "hot" ? "bg-red-900/50 text-red-200" :
          row.original.leadTemperature === "warm" ? "bg-yellow-900/50 text-yellow-200" :
          "bg-cyan-900/50 text-cyan-200"
        }>
          {row.original.leadTemperature}
        </Badge>
      )
    },
    {
      accessorKey: "nextFollowupDate",
      header: "Next Follow-up",
      cell: ({ row }: any) => (
        <span className="text-sm text-purple-100/80">{row.original.nextFollowupDate || "—"}</span>
      )
    },
    {
      accessorKey: "status",
      header: "Status",
      cell: ({ row }: any) => getStatusBadge(row.original.status)
    },
    {
      id: "actions",
      header: "",
      cell: ({ row }: any) => (
        <div className="flex justify-end gap-2">
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={() => router.push(`/admin/leads/cold-outreach/${row.original.id}`)}
            className="text-purple-200/60 hover:text-cyan-400 hover:bg-[#18181f]/50"
          >
            <Eye className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="sm" className="text-purple-200/60 hover:text-red-400 hover:bg-[#18181f]/50">
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      )
    }
  ], [router]);

  const FormField = ({ label, children, error }: { label: string; children: React.ReactNode; error?: string }) => (
    <div className="space-y-2">
      <Label className="text-sm font-medium text-purple-100">{label}</Label>
      {children}
      {error && <p className="text-xs text-red-400">{error}</p>}
    </div>
  );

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
            <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-600 rounded-3xl blur opacity-15 group-hover:opacity-25 transition duration-1000"></div>
            
            {/* Glass morphism background */}
            <div className="absolute inset-0 bg-white/[0.02] rounded-3xl backdrop-blur-3xl border border-white/10"></div>
            
            {/* Header Content */}
            <div className="relative backdrop-blur-2xl bg-gradient-to-r from-white/[0.03] via-white/[0.02] to-white/[0.03] rounded-3xl shadow-[0_8px_32px_rgba(0,0,0,0.3)] p-8">
              
              {/* Top Section - Title */}
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-4">
                  <div className="relative">
                    <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl blur opacity-30"></div>
                    <div className="relative p-3 bg-gradient-to-br from-purple-600 via-blue-600 to-indigo-600 rounded-2xl shadow-xl">
                      <Target className="w-7 h-7 text-white" />
                    </div>
                  </div>
                  <div>
                    <h1 className="text-4xl font-bold text-white mb-1 bg-gradient-to-r from-white to-blue-400 bg-clip-text text-transparent">
                      Leads Management
                    </h1>
                    <div className="flex items-center gap-3 text-white/70">
                      <span className="text-lg">Manage and track all your leads</span>
                      <div className="w-1.5 h-1.5 bg-white/40 rounded-full"></div>
                      <span className="text-lg">Convert prospects to clients</span>
                    </div>
                  </div>
                </div>
                
                {/* Quick Stats */}
                <div className="flex items-center gap-6">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-orange-400">47</div>
                    <div className="text-xs text-white/60">Total Leads</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-400">15</div>
                    <div className="text-xs text-white/60">Qualified</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-400">8.5%</div>
                    <div className="text-xs text-white/60">Conversion</div>
                  </div>
                </div>
              </div>
              
              {/* Bottom Section - Lead Sources Overview */}
              <div className="grid grid-cols-5 gap-4">
                <div className="relative group/stat">
                  <div className="absolute -inset-1 bg-gradient-to-r from-orange-500 to-pink-600 rounded-2xl blur opacity-0 group-hover/stat:opacity-20 transition duration-300"></div>
                  <div className="relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-4 hover:bg-white/10 transition-all duration-300">
                    <div className="flex items-center justify-between mb-2">
                      <Bot className="w-5 h-5 text-orange-400" />
                      <span className="text-xs text-white/50 bg-white/10 px-2 py-1 rounded-full">AI Bot</span>
                    </div>
                    <div className="space-y-1">
                      <p className="text-xl font-bold text-white">12</p>
                      <p className="text-white/60 text-xs">2 conversions</p>
                    </div>
                  </div>
                </div>
                
                <div className="relative group/stat">
                  <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-cyan-600 rounded-2xl blur opacity-0 group-hover/stat:opacity-20 transition duration-300"></div>
                  <div className="relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-4 hover:bg-white/10 transition-all duration-300">
                    <div className="flex items-center justify-between mb-2">
                      <Globe className="w-5 h-5 text-blue-400" />
                      <span className="text-xs text-white/50 bg-white/10 px-2 py-1 rounded-full">Website</span>
                    </div>
                    <div className="space-y-1">
                      <p className="text-xl font-bold text-white">18</p>
                      <p className="text-white/60 text-xs">1 conversion</p>
                    </div>
                  </div>
                </div>
                
                <div className="relative group/stat">
                  <div className="absolute -inset-1 bg-gradient-to-r from-purple-500 to-pink-600 rounded-2xl blur opacity-0 group-hover/stat:opacity-20 transition duration-300"></div>
                  <div className="relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-4 hover:bg-white/10 transition-all duration-300">
                    <div className="flex items-center justify-between mb-2">
                      <Users className="w-5 h-5 text-purple-400" />
                      <span className="text-xs text-white/50 bg-white/10 px-2 py-1 rounded-full">Social</span>
                    </div>
                    <div className="space-y-1">
                      <p className="text-xl font-bold text-white">8</p>
                      <p className="text-white/60 text-xs">1 conversion</p>
                    </div>
                  </div>
                </div>
                
                <div className="relative group/stat">
                  <div className="absolute -inset-1 bg-gradient-to-r from-green-500 to-emerald-600 rounded-2xl blur opacity-0 group-hover/stat:opacity-20 transition duration-300"></div>
                  <div className="relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-4 hover:bg-white/10 transition-all duration-300">
                    <div className="flex items-center justify-between mb-2">
                      <FileText className="w-5 h-5 text-green-400" />
                      <span className="text-xs text-white/50 bg-white/10 px-2 py-1 rounded-full">Custom</span>
                    </div>
                    <div className="space-y-1">
                      <p className="text-xl font-bold text-white">4</p>
                      <p className="text-white/60 text-xs">0 conversions</p>
                    </div>
                  </div>
                </div>
                
                <div className="relative group/stat">
                  <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 to-teal-600 rounded-2xl blur opacity-0 group-hover/stat:opacity-20 transition duration-300"></div>
                  <div className="relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-4 hover:bg-white/10 transition-all duration-300">
                    <div className="flex items-center justify-between mb-2">
                      <MessageSquare className="w-5 h-5 text-cyan-400" />
                      <span className="text-xs text-white/50 bg-white/10 px-2 py-1 rounded-full">Follow-ups</span>
                    </div>
                    <div className="space-y-1">
                      <p className="text-xl font-bold text-white">5</p>
                      <p className="text-white/60 text-xs">3 pending</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content Card */}
        <div className="max-w-7xl mx-auto">
          <div className="relative group">
            {/* Aurora Glow effect on hover */}
            <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-blue-600 rounded-3xl blur opacity-0 group-hover:opacity-30 transition duration-1000"></div>
            
            {/* Glass morphism background */}
            <div className="absolute inset-0 bg-white/5 rounded-3xl backdrop-blur-3xl"></div>
            
            {/* Main Content */}
            <div className="relative backdrop-blur-2xl bg-white/5 border border-white/20 rounded-3xl p-10 shadow-[0_8px_32px_rgba(255,255,255,0.1)] transition-all duration-300 group-hover:shadow-[0_20px_60px_rgba(255,255,255,0.15)]">
              
              <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                <TabsList className="grid w-full grid-cols-5 bg-white/5 backdrop-blur-lg border border-white/10 rounded-xl p-1 h-14 mb-8">
                  <TabsTrigger 
                    value="ai_bot" 
                    className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-orange-500 data-[state=active]:to-pink-500 data-[state=active]:text-white data-[state=active]:shadow-lg text-white/50 rounded-lg transition-all duration-200 h-full flex items-center justify-center"
                  >
                    <Bot className="mr-2 h-4 w-4" />
                    AI Bot
                  </TabsTrigger>
                  <TabsTrigger 
                    value="website" 
                    className="data-[state=active]:bg-blue-600 data-[state=active]:text-white data-[state=active]:shadow-lg text-white/50 rounded-lg transition-all duration-200 h-full flex items-center justify-center"
                  >
                    <Globe className="mr-2 h-4 w-4" />
                    Website
                  </TabsTrigger>
                  <TabsTrigger 
                    value="social" 
                    className="data-[state=active]:bg-purple-600 data-[state=active]:text-white data-[state=active]:shadow-lg text-white/50 rounded-lg transition-all duration-200 h-full flex items-center justify-center"
                  >
                    <Users className="mr-2 h-4 w-4" />
                    Socials
                  </TabsTrigger>
                  <TabsTrigger 
                    value="custom" 
                    className="data-[state=active]:bg-green-600 data-[state=active]:text-white data-[state=active]:shadow-lg text-white/50 rounded-lg transition-all duration-200 h-full flex items-center justify-center"
                  >
                    <FileText className="mr-2 h-4 w-4" />
                    Custom
                  </TabsTrigger>
                  <TabsTrigger 
                    value="follow_ups" 
                    className="data-[state=active]:bg-cyan-600 data-[state=active]:text-white data-[state=active]:shadow-lg text-white/50 rounded-lg transition-all duration-200 h-full flex items-center justify-center"
                  >
                    <MessageSquare className="mr-2 h-4 w-4" />
                    Follow-ups
                  </TabsTrigger>
                </TabsList>

        {/* AI Bot Leads Table */}
        <TabsContent value="ai_bot" className="mt-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Bot className="h-5 w-5 text-orange-400" />
                <h3 className="text-xl font-semibold text-purple-50">AI Chatbot Leads</h3>
                <Badge className="bg-orange-900/50 text-orange-200">Read-only</Badge>
              </div>
              <div className="text-sm text-purple-200/60">Auto-populated from chatbot interactions</div>
            </div>
            
            <EnhancedTable
              data={filteredAiBotLeads}
              columns={aiBotColumns}
              searchValue={aiBotSearch}
              onSearchChange={setAiBotSearch}
              sorting={aiBotSorting}
              onSortingChange={setAiBotSorting}
              theme="orange"
              onRowClick={handleAiBotRowClick}
              filters={
                <Select value={aiBotStatusFilter} onValueChange={setAiBotStatusFilter}>
                  <SelectTrigger className="w-[140px] bg-[#18181f]/50 border-gray-600 text-purple-100">
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent className="bg-[#18181f] border-[#25252f]">
                    <SelectItem value="all" className="text-purple-100 focus:bg-gray-700">All Status</SelectItem>
                    <SelectItem value="new" className="text-purple-100 focus:bg-gray-700">New</SelectItem>
                    <SelectItem value="contacted" className="text-purple-100 focus:bg-gray-700">Contacted</SelectItem>
                    <SelectItem value="qualified" className="text-purple-100 focus:bg-gray-700">Qualified</SelectItem>
                  </SelectContent>
                </Select>
              }
            />
          </div>
        </TabsContent>

        {/* Website Leads Table */}
        <TabsContent value="website" className="mt-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Globe className="h-5 w-5 text-blue-400" />
                <h3 className="text-xl font-semibold text-purple-50">Website Contact Form Leads</h3>
                <Badge className="bg-blue-900/50 text-blue-200">Live Data</Badge>
                {websiteLoading && <Badge className="bg-yellow-900/50 text-yellow-200">Loading...</Badge>}
              </div>
              <div className="text-sm text-purple-200/60">
                {websiteError ? "Connection error" : "Auto-populated from website forms"}
              </div>
            </div>
            
            {websiteError && (
              <div className="p-4 bg-red-900/20 border border-red-700/50 rounded-lg">
                <p className="text-red-400 text-sm">
                  Error loading website leads: {websiteError}
                </p>
              </div>
            )}
            
            <EnhancedTable
              data={filteredWebsiteLeads}
              columns={websiteColumns}
              searchValue={websiteSearch}
              onSearchChange={setWebsiteSearch}
              sorting={websiteSorting}
              onSortingChange={setWebsiteSorting}
              theme="blue"
              onRowClick={handleWebsiteRowClick}
              filters={
                <Select value={websiteStatusFilter} onValueChange={setWebsiteStatusFilter}>
                  <SelectTrigger className="w-[140px] bg-[#18181f]/50 border-gray-600 text-purple-100">
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent className="bg-[#18181f] border-[#25252f]">
                    <SelectItem value="all" className="text-purple-100 focus:bg-gray-700">All Status</SelectItem>
                    <SelectItem value="new" className="text-purple-100 focus:bg-gray-700">New</SelectItem>
                    <SelectItem value="contacted" className="text-purple-100 focus:bg-gray-700">Contacted</SelectItem>
                    <SelectItem value="qualified" className="text-purple-100 focus:bg-gray-700">Qualified</SelectItem>
                    <SelectItem value="proposal" className="text-purple-100 focus:bg-gray-700">Proposal</SelectItem>
                  </SelectContent>
                </Select>
              }
            />
          </div>
        </TabsContent>

        {/* Social Media Leads Table */}
        <TabsContent value="social" className="mt-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Users className="h-5 w-5 text-purple-400" />
                <h3 className="text-xl font-semibold text-purple-50">Social Media Leads</h3>
                <Badge className="bg-purple-900/50 text-purple-200">Read-only</Badge>
              </div>
              <div className="text-sm text-purple-200/60">Auto-populated from social platforms</div>
            </div>
            
            <EnhancedTable
              data={filteredSocialLeads}
              columns={socialColumns}
              searchValue={socialSearch}
              onSearchChange={setSocialSearch}
              sorting={socialSorting}
              onSortingChange={setSocialSorting}
              theme="purple"
              onRowClick={handleSocialRowClick}
              filters={
                <>
                  <Select value={socialStatusFilter} onValueChange={setSocialStatusFilter}>
                    <SelectTrigger className="w-[140px] bg-[#18181f]/50 border-gray-600 text-purple-100">
                      <SelectValue placeholder="Status" />
                    </SelectTrigger>
                    <SelectContent className="bg-[#18181f] border-[#25252f]">
                      <SelectItem value="all" className="text-purple-100 focus:bg-gray-700">All Status</SelectItem>
                      <SelectItem value="new" className="text-purple-100 focus:bg-gray-700">New</SelectItem>
                      <SelectItem value="contacted" className="text-purple-100 focus:bg-gray-700">Contacted</SelectItem>
                      <SelectItem value="proposal" className="text-purple-100 focus:bg-gray-700">Proposal</SelectItem>
                    </SelectContent>
                  </Select>
                  <Select value={socialPlatformFilter} onValueChange={setSocialPlatformFilter}>
                    <SelectTrigger className="w-[140px] bg-[#18181f]/50 border-gray-600 text-purple-100">
                      <SelectValue placeholder="Platform" />
                    </SelectTrigger>
                    <SelectContent className="bg-[#18181f] border-[#25252f]">
                      <SelectItem value="all" className="text-purple-100 focus:bg-gray-700">All Platforms</SelectItem>
                      <SelectItem value="linkedin" className="text-purple-100 focus:bg-gray-700">💼 LinkedIn</SelectItem>
                      <SelectItem value="facebook" className="text-purple-100 focus:bg-gray-700">📘 Facebook</SelectItem>
                      <SelectItem value="instagram" className="text-purple-100 focus:bg-gray-700">📸 Instagram</SelectItem>
                      <SelectItem value="twitter" className="text-purple-100 focus:bg-gray-700">🐦 Twitter</SelectItem>
                    </SelectContent>
                  </Select>
                </>
              }
            />
          </div>
        </TabsContent>

        {/* Custom Leads Table */}
        <TabsContent value="custom" className="mt-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <FileText className="h-5 w-5 text-green-400" />
                <h3 className="text-xl font-semibold text-purple-50">Custom Leads</h3>
                <Badge className="bg-green-900/50 text-green-200">Manual Entry</Badge>
              </div>
              <Button 
                onClick={() => setIsAddCustomDialogOpen(true)}
                className="bg-green-600 hover:bg-green-700 text-purple-50"
              >
                <Plus className="mr-2 h-4 w-4" />
                Add Custom Lead
              </Button>
            </div>
            
            <EnhancedTable
              data={filteredCustomLeads}
              columns={customColumns}
              searchValue={customSearch}
              onSearchChange={setCustomSearch}
              sorting={customSorting}
              onSortingChange={setCustomSorting}
              theme="green"
              onRowClick={handleCustomRowClick}
              filters={
                <>
                  <Select value={customStatusFilter} onValueChange={setCustomStatusFilter}>
                    <SelectTrigger className="w-[140px] bg-[#18181f]/50 border-gray-600 text-purple-100">
                      <SelectValue placeholder="Status" />
                    </SelectTrigger>
                    <SelectContent className="bg-[#18181f] border-[#25252f]">
                      <SelectItem value="all" className="text-purple-100 focus:bg-gray-700">All Status</SelectItem>
                      <SelectItem value="new" className="text-purple-100 focus:bg-gray-700">New</SelectItem>
                      <SelectItem value="contacted" className="text-purple-100 focus:bg-gray-700">Contacted</SelectItem>
                      <SelectItem value="qualified" className="text-purple-100 focus:bg-gray-700">Qualified</SelectItem>
                      <SelectItem value="proposal" className="text-purple-100 focus:bg-gray-700">Proposal</SelectItem>
                    </SelectContent>
                  </Select>
                  <Select value={customPriorityFilter} onValueChange={setCustomPriorityFilter}>
                    <SelectTrigger className="w-[140px] bg-[#18181f]/50 border-gray-600 text-purple-100">
                      <SelectValue placeholder="Priority" />
                    </SelectTrigger>
                    <SelectContent className="bg-[#18181f] border-[#25252f]">
                      <SelectItem value="all" className="text-purple-100 focus:bg-gray-700">All Priorities</SelectItem>
                      <SelectItem value="urgent" className="text-purple-100 focus:bg-gray-700">Urgent</SelectItem>
                      <SelectItem value="high" className="text-purple-100 focus:bg-gray-700">High</SelectItem>
                      <SelectItem value="medium" className="text-purple-100 focus:bg-gray-700">Medium</SelectItem>
                      <SelectItem value="low" className="text-purple-100 focus:bg-gray-700">Low</SelectItem>
                    </SelectContent>
                  </Select>
                </>
              }
            />
          </div>
        </TabsContent>

        {/* Follow-ups Tab */}
        <TabsContent value="follow_ups" className="mt-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <MessageSquare className="h-5 w-5 text-cyan-400" />
                <h3 className="text-xl font-semibold text-purple-50">Follow-ups</h3>
                <Badge className="bg-cyan-900/50 text-cyan-200">Manual Entry</Badge>
              </div>
              <Button 
                onClick={() => setIsAddFollowUpDialogOpen(true)}
                className="bg-cyan-600 hover:bg-cyan-700 text-purple-50"
              >
                <Plus className="mr-2 h-4 w-4" />
                Add Follow-up
              </Button>
            </div>
            
            {/* Filters */}
            <div className="flex items-center space-x-4">
              <div className="relative flex-1 max-w-sm">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-500" />
                <Input
                  value={followUpSearch}
                  onChange={(e) => setFollowUpSearch(e.target.value)}
                  placeholder="Search follow-ups..."
                  className="pl-10 bg-[#18181f]/50 border-gray-600 text-purple-100"
                />
              </div>
              
              <Select value={followUpStatusFilter} onValueChange={setFollowUpStatusFilter}>
                <SelectTrigger className="w-[140px] bg-[#18181f]/50 border-gray-600 text-purple-100">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent className="bg-[#18181f] border-[#25252f]">
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                  <SelectItem value="overdue">Overdue</SelectItem>
                </SelectContent>
              </Select>

              <Select value={followUpTypeFilter} onValueChange={setFollowUpTypeFilter}>
                <SelectTrigger className="w-[180px] bg-[#18181f]/50 border-gray-600 text-purple-100">
                  <SelectValue placeholder="Type" />
                </SelectTrigger>
                <SelectContent className="bg-[#18181f] border-[#25252f]">
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="sales_follow_up">Sales Follow-up</SelectItem>
                  <SelectItem value="proposal_follow_up">Proposal Follow-up</SelectItem>
                  <SelectItem value="contract_follow_up">Contract Follow-up</SelectItem>
                  <SelectItem value="project_check_in">Project Check-in</SelectItem>
                  <SelectItem value="meeting_follow_up">Meeting Follow-up</SelectItem>
                  <SelectItem value="general_follow_up">General Follow-up</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-3">
              {filteredFollowUps.map((followUp) => {
                const isOverdue = followUp.status === 'pending' && new Date() > new Date(followUp.dueDate);
                const actualStatus = isOverdue ? 'overdue' : followUp.status;
                
                return (
                  <Card key={followUp.id} className="border-[#25252f]/50 bg-[#0f0f12]/50 backdrop-blur-sm hover:border-cyan-500/30 transition-all cursor-pointer"
                        onClick={() => handleFollowUpRowClick(followUp)}>
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center space-x-3 mb-2">
                            <h4 className="text-lg font-medium text-purple-50">{followUp.title}</h4>
                            {getFollowUpStatusBadge(actualStatus)}
                            {getPriorityBadge(followUp.priority)}
                          </div>
                          <div className="flex items-center space-x-4 text-sm text-purple-300/60 mb-2">
                            <span>{followUp.leadName}</span>
                            <span>•</span>
                            <span>{followUp.leadCompany}</span>
                            <span>•</span>
                            <span>{getFollowUpTypeLabel(followUp.type)}</span>
                          </div>
                          <p className="text-purple-200/80 text-sm mb-2">{followUp.description}</p>
                          <div className="flex items-center space-x-4 text-xs text-purple-300/60">
                            <div className="flex items-center space-x-1">
                              <Calendar className="h-3 w-3" />
                              <span>Due: {new Date(followUp.dueDate).toLocaleDateString()}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <Bell className="h-3 w-3" />
                              <span>Reminder: {new Date(followUp.reminderDate).toLocaleDateString()}</span>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          {isOverdue && (
                            <AlertCircle className="h-5 w-5 text-red-400" />
                          )}
                          {followUp.status === 'completed' && (
                            <CheckCircle className="h-5 w-5 text-emerald-400" />
                          )}
                          <Button
                            variant="ghost"
                            size="sm"
                            className="text-purple-200/60 hover:text-cyan-400 hover:bg-cyan-500/10"
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
              
              {filteredFollowUps.length === 0 && (
                <div className="text-center py-12">
                  <MessageSquare className="h-12 w-12 text-gray-600 mx-auto mb-4" />
                  <h4 className="text-lg font-medium text-purple-50 mb-2">No follow-ups found</h4>
                  <p className="text-sm text-purple-200/60 mb-4">
                    {followUpSearch || followUpStatusFilter !== "all" || followUpTypeFilter !== "all" 
                      ? "Try adjusting your filters or search terms" 
                      : "Create your first follow-up to get started"}
                  </p>
                  <Button 
                    onClick={() => setIsAddFollowUpDialogOpen(true)}
                    className="bg-cyan-600 hover:bg-cyan-700 text-purple-50"
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    Add Follow-up
                  </Button>
                </div>
              )}
            </div>
          </div>
        </TabsContent>
      </Tabs>

            </div>
          </div>
        </div>
      </div>

      {/* Add Custom Lead Dialog */}
      <Dialog open={isAddCustomDialogOpen} onOpenChange={setIsAddCustomDialogOpen}>
        <DialogContent className="sm:max-w-[500px] bg-gray-900/95 backdrop-blur-xl border-gray-700 text-white">
          <DialogHeader>
            <DialogTitle className="text-purple-50">Add Custom Lead</DialogTitle>
            <DialogDescription className="text-purple-200/60">
              Add a lead from conferences, networking, partners, or other custom sources.
            </DialogDescription>
          </DialogHeader>
          
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <FormField label="Name *">
                <Input
                  value={customForm.name}
                  onChange={(e) => setCustomForm({ ...customForm, name: e.target.value })}
                  placeholder="Enter full name"
                  className="bg-[#18181f]/50 border-gray-600 text-purple-100 placeholder-gray-400"
                />
              </FormField>
              <FormField label="Email *">
                <Input
                  type="email"
                  value={customForm.email}
                  onChange={(e) => setCustomForm({ ...customForm, email: e.target.value })}
                  placeholder="Enter email address"
                  className="bg-[#18181f]/50 border-gray-600 text-purple-100 placeholder-gray-400"
                />
              </FormField>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <FormField label="Company">
                <Input
                  value={customForm.company}
                  onChange={(e) => setCustomForm({ ...customForm, company: e.target.value })}
                  placeholder="Company name"
                  className="bg-[#18181f]/50 border-gray-600 text-purple-100 placeholder-gray-400"
                />
              </FormField>
              <FormField label="Title">
                <Input
                  value={customForm.title}
                  onChange={(e) => setCustomForm({ ...customForm, title: e.target.value })}
                  placeholder="Job title"
                  className="bg-[#18181f]/50 border-gray-600 text-purple-100 placeholder-gray-400"
                />
              </FormField>
            </div>

            <FormField label="Lead Source">
              <Select
                value={customForm.leadSource}
                onValueChange={(value) => setCustomForm({ ...customForm, leadSource: value })}
              >
                <SelectTrigger className="bg-[#18181f]/50 border-gray-600 text-purple-100">
                  <SelectValue placeholder="Select lead source" />
                </SelectTrigger>
                <SelectContent className="bg-[#18181f] border-[#25252f]">
                  <SelectItem value="conference" className="text-purple-100 focus:bg-gray-700">Conference</SelectItem>
                  <SelectItem value="networking" className="text-purple-100 focus:bg-gray-700">Networking Event</SelectItem>
                  <SelectItem value="partner" className="text-purple-100 focus:bg-gray-700">Partner Referral</SelectItem>
                  <SelectItem value="word_of_mouth" className="text-purple-100 focus:bg-gray-700">Word of Mouth</SelectItem>
                  <SelectItem value="existing_client" className="text-purple-100 focus:bg-gray-700">Existing Client</SelectItem>
                  <SelectItem value="other" className="text-purple-100 focus:bg-gray-700">Other</SelectItem>
                </SelectContent>
              </Select>
            </FormField>

            <div className="grid grid-cols-2 gap-4">
              <FormField label="Industry">
                <Input
                  value={customForm.industry}
                  onChange={(e) => setCustomForm({ ...customForm, industry: e.target.value })}
                  placeholder="e.g., Technology, Healthcare"
                  className="bg-[#18181f]/50 border-gray-600 text-purple-100 placeholder-gray-400"
                />
              </FormField>
              <FormField label="Estimated Value ($)">
                <Input
                  type="number"
                  value={customForm.estimatedValue}
                  onChange={(e) => setCustomForm({ ...customForm, estimatedValue: e.target.value })}
                  placeholder="25000"
                  className="bg-[#18181f]/50 border-gray-600 text-purple-100 placeholder-gray-400"
                />
              </FormField>
            </div>

            <FormField label="Notes">
              <Textarea
                value={customForm.notes}
                onChange={(e) => setCustomForm({ ...customForm, notes: e.target.value })}
                placeholder="Context, conversation details, next steps..."
                rows={3}
                className="bg-[#18181f]/50 border-gray-600 text-purple-100 placeholder-gray-400"
              />
            </FormField>
          </div>

          <DialogFooter>
            <Button 
              onClick={() => setIsAddCustomDialogOpen(false)}
              className="bg-[#18181f] hover:bg-[#25252f] text-purple-50"
            >
              Cancel
            </Button>
            <Button 
              onClick={handleAddCustomLead}
              disabled={!customForm.name || !customForm.email}
              className="bg-green-600 hover:bg-green-700 text-purple-50"
            >
              Add Custom Lead
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Add Follow-up Dialog */}
      <Dialog open={isAddFollowUpDialogOpen} onOpenChange={setIsAddFollowUpDialogOpen}>
        <DialogContent className="sm:max-w-[600px] bg-gray-900/95 backdrop-blur-xl border-gray-700 text-white">
          <DialogHeader>
            <DialogTitle className="text-purple-50">Add Follow-up</DialogTitle>
            <DialogDescription className="text-purple-200/60">
              Create a follow-up task for a lead or client.
            </DialogDescription>
          </DialogHeader>
          
          <div className="grid gap-4 py-4">
            <div>
              <Label className="text-purple-100/80">Title *</Label>
              <Input
                value={followUpForm.title}
                onChange={(e) => setFollowUpForm({ ...followUpForm, title: e.target.value })}
                placeholder="e.g., Q1 Website Redesign Follow-up"
                className="bg-[#18181f]/50 border-gray-600 text-purple-100 placeholder-gray-400"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label className="text-purple-100/80">Lead Name *</Label>
                <Input
                  value={followUpForm.leadName}
                  onChange={(e) => setFollowUpForm({ ...followUpForm, leadName: e.target.value })}
                  placeholder="Enter lead name"
                  className="bg-[#18181f]/50 border-gray-600 text-purple-100 placeholder-gray-400"
                />
              </div>
              <div>
                <Label className="text-purple-100/80">Company</Label>
                <Input
                  value={followUpForm.leadCompany}
                  onChange={(e) => setFollowUpForm({ ...followUpForm, leadCompany: e.target.value })}
                  placeholder="Company name"
                  className="bg-[#18181f]/50 border-gray-600 text-purple-100 placeholder-gray-400"
                />
              </div>
            </div>

            <div>
              <Label className="text-purple-100/80">Email</Label>
              <Input
                type="email"
                value={followUpForm.leadEmail}
                onChange={(e) => setFollowUpForm({ ...followUpForm, leadEmail: e.target.value })}
                placeholder="Lead email address"
                className="bg-[#18181f]/50 border-gray-600 text-purple-100 placeholder-gray-400"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label className="text-purple-100/80">Type</Label>
                <Select value={followUpForm.type} onValueChange={(value) => setFollowUpForm({ ...followUpForm, type: value })}>
                  <SelectTrigger className="bg-[#18181f]/50 border-gray-600 text-purple-100">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-[#18181f] border-[#25252f]">
                    <SelectItem value="sales_follow_up">Sales Follow-up</SelectItem>
                    <SelectItem value="proposal_follow_up">Proposal Follow-up</SelectItem>
                    <SelectItem value="contract_follow_up">Contract Follow-up</SelectItem>
                    <SelectItem value="project_check_in">Project Check-in</SelectItem>
                    <SelectItem value="meeting_follow_up">Meeting Follow-up</SelectItem>
                    <SelectItem value="general_follow_up">General Follow-up</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label className="text-purple-100/80">Priority</Label>
                <Select value={followUpForm.priority} onValueChange={(value) => setFollowUpForm({ ...followUpForm, priority: value })}>
                  <SelectTrigger className="bg-[#18181f]/50 border-gray-600 text-purple-100">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-[#18181f] border-[#25252f]">
                    <SelectItem value="low">Low</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="high">High</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label className="text-purple-100/80">Due Date</Label>
                <Input
                  type="date"
                  value={followUpForm.dueDate}
                  onChange={(e) => setFollowUpForm({ ...followUpForm, dueDate: e.target.value })}
                  className="bg-[#18181f]/50 border-gray-600 text-purple-100"
                />
              </div>
              <div>
                <Label className="text-purple-100/80">Reminder Date</Label>
                <Input
                  type="date"
                  value={followUpForm.reminderDate}
                  onChange={(e) => setFollowUpForm({ ...followUpForm, reminderDate: e.target.value })}
                  className="bg-[#18181f]/50 border-gray-600 text-purple-100"
                />
              </div>
            </div>

            <div>
              <Label className="text-purple-100/80">Description</Label>
              <Textarea
                value={followUpForm.description}
                onChange={(e) => setFollowUpForm({ ...followUpForm, description: e.target.value })}
                placeholder="Describe what this follow-up is about..."
                rows={3}
                className="bg-[#18181f]/50 border-gray-600 text-purple-100 placeholder-gray-400"
              />
            </div>
          </div>

          <DialogFooter>
            <Button 
              onClick={() => setIsAddFollowUpDialogOpen(false)}
              className="bg-[#18181f] hover:bg-[#25252f] text-purple-50"
            >
              Cancel
            </Button>
            <Button 
              onClick={handleAddFollowUp}
              disabled={!followUpForm.title || !followUpForm.leadName}
              className="bg-cyan-600 hover:bg-cyan-700 text-purple-50"
            >
              Add Follow-up
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>


    </div>
  );
}
