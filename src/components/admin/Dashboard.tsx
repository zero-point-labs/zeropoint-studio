"use client"

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar
} from 'recharts';
import { 
  BarChart3, 
  Users, 
  UserPlus, 
  DollarSign, 
  TrendingUp, 
  Target, 
  Clock, 
  Star,
  AlertCircle,
  CheckCircle,
  ArrowUpRight,
  ArrowDownRight,
  Calendar,
  Phone,
  Mail,
  FileText,
  Plus,
  Bell,
  Activity,
  Zap,
  Globe,
  Bot,
  Building2,
  ChevronLeft,
  ChevronRight,
  CalendarDays
} from "lucide-react";

// Comprehensive data aggregation from all lead sources
const dashboardData = {
  // Revenue Metrics
  totalRevenue: 90500, // Sum of all client revenue
  monthlyGrowth: 15.2,
  averageClientValue: 22625, // totalRevenue / activeClients
  pipelineValue: 185000, // Sum of qualified lead estimated values
  
  // Lead Metrics
  totalLeads: 47, // All leads across all sources
  activeClients: 4,
  conversionRate: 8.5, // (won leads / total leads) * 100
  avgSalesCycle: 45, // days
  
  // Lead Sources Performance
  leadSources: [
    { name: "AI Bot", leads: 12, conversions: 2, avgScore: 8.5, revenue: 30000 },
    { name: "Website Forms", leads: 18, conversions: 1, avgScore: 7.2, revenue: 25000 },
    { name: "Social Media", leads: 8, conversions: 1, avgScore: 6.8, revenue: 18500 },
    { name: "Cold Outreach", leads: 5, conversions: 0, avgScore: 6.2, revenue: 0 },
    { name: "Custom/Referral", leads: 4, conversions: 0, avgScore: 8.9, revenue: 17000 }
  ],
  
  // Lead Status Distribution
  leadsByStatus: {
    new: 12,
    contacted: 8,
    qualified: 15,
    proposal: 7,
    won: 4,
    lost: 1
  },
  
  // Industry Distribution
  industries: [
    { name: "Technology", count: 8, revenue: 32000 },
    { name: "Healthcare", count: 6, revenue: 25000 },
    { name: "Finance", count: 5, revenue: 18500 },
    { name: "Manufacturing", count: 4, revenue: 15000 },
    { name: "Other", count: 6, revenue: 0 }
  ],
  
  // Recent High-Value Activities
  recentActivities: [
    { id: 1, type: "lead_qualified", title: "HealthTech Solutions qualified for $30k project", time: "2 hours ago", priority: "high" },
    { id: 2, type: "proposal_sent", title: "Proposal sent to StartupXYZ ($20k)", time: "4 hours ago", priority: "medium" },
    { id: 3, type: "client_payment", title: "Payment received from Acme Corp ($15k)", time: "1 day ago", priority: "low" },
    { id: 4, type: "lead_won", title: "Digital Dynamics converted to client", time: "2 days ago", priority: "high" },
    { id: 5, type: "follow_up_due", title: "Follow up with TechCorp Enterprise", time: "3 days ago", priority: "medium" }
  ],
  
  // Alerts & Notifications
  alerts: [
    { id: 1, type: "overdue", message: "3 follow-ups overdue", priority: "high" },
    { id: 2, type: "hot_lead", message: "2 high-score leads need attention", priority: "medium" },
    { id: 3, type: "proposal_expiring", message: "1 proposal expires in 2 days", priority: "medium" }
  ],
  
  // Team Performance (mock data)
  teamStats: [
    { name: "Sarah M.", leads: 12, conversions: 2, revenue: 35000 },
    { name: "Mike J.", leads: 8, conversions: 1, revenue: 25000 },
    { name: "Alex C.", leads: 6, conversions: 1, revenue: 30500 }
  ]
};

export function Dashboard() {
  const router = useRouter();
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth());
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());
  const [dateRange, setDateRange] = useState("monthly");
  const [customStartDate, setCustomStartDate] = useState("");
  const [customEndDate, setCustomEndDate] = useState("");
  const [isDateModalOpen, setIsDateModalOpen] = useState(false);
  
  // Monthly revenue data
  const monthlyRevenueData = [
    { month: 0, name: "Jan", revenue: 45000, invoices: 8, paid: 42000, pending: 3000, overdue: 0 },
    { month: 1, name: "Feb", revenue: 52000, invoices: 10, paid: 48000, pending: 4000, overdue: 0 },
    { month: 2, name: "Mar", revenue: 38000, invoices: 7, paid: 35000, pending: 2000, overdue: 1000 },
    { month: 3, name: "Apr", revenue: 67000, invoices: 12, paid: 60000, pending: 5000, overdue: 2000 },
    { month: 4, name: "May", revenue: 71000, invoices: 14, paid: 68000, pending: 3000, overdue: 0 },
    { month: 5, name: "Jun", revenue: 59000, invoices: 11, paid: 55000, pending: 4000, overdue: 0 },
    { month: 6, name: "Jul", revenue: 82000, invoices: 15, paid: 75000, pending: 7000, overdue: 0 },
    { month: 7, name: "Aug", revenue: 74000, invoices: 13, paid: 70000, pending: 4000, overdue: 0 },
    { month: 8, name: "Sep", revenue: 90500, invoices: 16, paid: 75000, pending: 12500, overdue: 3000 },
  ];
  
  const currentMonthData = monthlyRevenueData.find(m => m.month === selectedMonth) || monthlyRevenueData[8];
  const maxRevenue = Math.max(...monthlyRevenueData.map(m => m.revenue));
  
  // Calculate derived metrics
  const pipelineConversionRate = (dashboardData.pipelineValue > 0 ? 
    (dashboardData.totalRevenue / dashboardData.pipelineValue) * 100 : 0).toFixed(1);
  
  const leadQualityScore = dashboardData.leadSources.reduce((acc, source) => 
    acc + (source.avgScore * source.leads), 0) / dashboardData.totalLeads;

  const navigateMonth = (direction: 'prev' | 'next') => {
    if (direction === 'prev') {
      if (selectedMonth === 0) {
        setSelectedMonth(11);
        setSelectedYear(selectedYear - 1);
      } else {
        setSelectedMonth(selectedMonth - 1);
      }
    } else {
      if (selectedMonth === 11) {
        setSelectedMonth(0);
        setSelectedYear(selectedYear + 1);
      } else {
        setSelectedMonth(selectedMonth + 1);
      }
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-purple-50">Agency Dashboard</h2>
          <p className="text-purple-200/60 mt-1">Strategic overview of your business performance</p>
        </div>
        <Button className="bg-orange-600 hover:bg-orange-700 text-purple-50">
          <Plus className="h-4 w-4 mr-2" />
          Quick Add Lead
        </Button>
      </div>
      
      {/* Triple Bar Summary */}
      <div className="space-y-3">
        {/* Revenue Bar */}
        <div className="flex items-center justify-between p-4 bg-gray-800/30 rounded-lg border border-gray-700/50 backdrop-blur-sm">
          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-emerald-500/20 rounded-lg border border-emerald-500/30">
                <DollarSign className="h-4 w-4 text-emerald-400" />
              </div>
              <div>
                <h3 className="text-sm font-medium text-gray-300 uppercase tracking-wide">Revenue</h3>
                <div className="flex items-center space-x-4">
                  <span className="text-xl font-bold text-purple-50">${dashboardData.totalRevenue.toLocaleString()}</span>
                  <span className="text-sm text-purple-200/60">•</span>
                  <span className="text-sm text-emerald-400 font-medium">+{dashboardData.monthlyGrowth}% growth</span>
                  <span className="text-sm text-purple-200/60">•</span>
                  <span className="text-sm text-gray-300">${dashboardData.pipelineValue.toLocaleString()} pipeline</span>
                  <span className="text-sm text-purple-200/60">•</span>
                  <span className="text-sm text-gray-300">${dashboardData.averageClientValue.toLocaleString()} avg/client</span>
                </div>
              </div>
            </div>
          </div>
          <div className="flex items-center space-x-4 text-sm text-purple-200/60">
            <div className="text-right">
              <div className="text-emerald-400 font-medium">↗ {pipelineConversionRate}%</div>
              <div className="text-xs">conversion est.</div>
            </div>
          </div>
        </div>

        {/* Projects & Clients Bar */}
        <div className="flex items-center justify-between p-4 bg-gray-800/30 rounded-lg border border-gray-700/50 backdrop-blur-sm">
          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-blue-500/20 rounded-lg border border-blue-500/30">
                <Users className="h-4 w-4 text-blue-400" />
              </div>
              <div>
                <h3 className="text-sm font-medium text-gray-300 uppercase tracking-wide">Projects & Clients</h3>
                <div className="flex items-center space-x-4">
                  <span className="text-xl font-bold text-purple-50">{dashboardData.activeClients} active clients</span>
                  <span className="text-sm text-purple-200/60">•</span>
                  <span className="text-sm text-blue-400 font-medium">{dashboardData.leadsByStatus.qualified + dashboardData.leadsByStatus.proposal} pending projects</span>
                  <span className="text-sm text-purple-200/60">•</span>
                  <span className="text-sm text-gray-300">{dashboardData.leadsByStatus.proposal} in proposal</span>
                  <span className="text-sm text-purple-200/60">•</span>
                  <span className="text-sm text-gray-300">{dashboardData.leadsByStatus.won} won this month</span>
                </div>
              </div>
            </div>
          </div>
          <div className="flex items-center space-x-4 text-sm text-purple-200/60">
            <div className="text-right">
              <div className="text-blue-400 font-medium">{dashboardData.avgSalesCycle}d</div>
              <div className="text-xs">avg cycle</div>
            </div>
          </div>
        </div>

        {/* Leads Bar */}
        <div className="flex items-center justify-between p-4 bg-gray-800/30 rounded-lg border border-gray-700/50 backdrop-blur-sm">
          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-orange-500/20 rounded-lg border border-orange-500/30">
                <Target className="h-4 w-4 text-orange-400" />
              </div>
              <div>
                <h3 className="text-sm font-medium text-gray-300 uppercase tracking-wide">Leads</h3>
                <div className="flex items-center space-x-4">
                  <span className="text-xl font-bold text-purple-50">{dashboardData.totalLeads} total</span>
                  <span className="text-sm text-purple-200/60">•</span>
                  <span className="text-sm text-orange-400 font-medium">{leadQualityScore.toFixed(1)}/10 quality</span>
                  <span className="text-sm text-purple-200/60">•</span>
                  <span className="text-sm text-gray-300">{dashboardData.leadsByStatus.new} new</span>
                  <span className="text-sm text-purple-200/60">•</span>
                  <span className="text-sm text-gray-300">{dashboardData.leadsByStatus.qualified} qualified</span>
                  <span className="text-sm text-purple-200/60">•</span>
                  <span className="text-sm text-gray-300">{dashboardData.leadsByStatus.contacted} contacted</span>
                </div>
              </div>
            </div>
          </div>
          <div className="flex items-center space-x-4 text-sm text-purple-200/60">
            <div className="text-right">
              <div className="text-orange-400 font-medium">{dashboardData.conversionRate}%</div>
              <div className="text-xs">conversion</div>
            </div>
          </div>
        </div>
      </div>

      {/* Revenue Analytics with Graph - Full Width */}
      <Card className="bg-gray-900/50 border-gray-700/50 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="text-purple-50 flex items-center space-x-2">
            <BarChart3 className="h-5 w-5 text-orange-400" />
            <span>Revenue Analytics</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          {/* Revenue Chart */}
          <div className="bg-gray-800/20 rounded-lg p-6 border border-gray-700/30">
            <ResponsiveContainer width="100%" height={400}>
              <AreaChart data={monthlyRevenueData}>
                <defs>
                  <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f97316" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#f97316" stopOpacity={0.05}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis 
                  dataKey="name" 
                  stroke="#9CA3AF"
                  fontSize={12}
                />
                <YAxis 
                  stroke="#9CA3AF"
                  fontSize={12}
                  tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`}
                />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: '#1F2937',
                    border: '1px solid #374151',
                    borderRadius: '8px',
                    color: '#F9FAFB'
                  }}
                  formatter={(value: any) => [`$${value.toLocaleString()}`, 'Revenue']}
                  labelStyle={{ color: '#F97316' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="revenue" 
                  stroke="#f97316" 
                  strokeWidth={3}
                  fill="url(#revenueGradient)"
                  dot={{ fill: '#f97316', strokeWidth: 2, r: 5 }}
                  activeDot={{ r: 8, fill: '#f97316', strokeWidth: 2 }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Date Controls - Below Chart */}
          <div className="flex items-center justify-between p-4 bg-gray-800/30 rounded-lg border border-gray-700/50">
            {/* Month Navigation */}
            <div className="flex items-center space-x-4">
              <Button 
                variant="ghost" 
                size="sm"
                onClick={() => navigateMonth('prev')}
                className="text-purple-200/60 hover:text-orange-400 hover:bg-[#18181f]/50"
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <div className="text-center min-w-[120px]">
                <div className="text-lg font-semibold text-purple-50">
                  {currentMonthData.name} {selectedYear}
                </div>
              </div>
              <Button 
                variant="ghost" 
                size="sm"
                onClick={() => navigateMonth('next')}
                className="text-purple-200/60 hover:text-orange-400 hover:bg-[#18181f]/50"
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>

            {/* Date Range Presets */}
            <div className="flex items-center space-x-4">
              <span className="text-sm text-purple-200/60">Quick:</span>
              <Select value={dateRange} onValueChange={setDateRange}>
                <SelectTrigger className="w-40 bg-gray-800 border-gray-600 text-gray-200">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-gray-800 border-gray-600">
                  <SelectItem value="7d">Last 7 days</SelectItem>
                  <SelectItem value="30d">Last 30 days</SelectItem>
                  <SelectItem value="90d">Last 90 days</SelectItem>
                  <SelectItem value="6m">Last 6 months</SelectItem>
                  <SelectItem value="ytd">Year to Date</SelectItem>
                  <SelectItem value="12m">Last 12 months</SelectItem>
                  <SelectItem value="custom">Custom Range</SelectItem>
                </SelectContent>
              </Select>
              
              {/* Custom Date Modal */}
              <Dialog open={isDateModalOpen} onOpenChange={setIsDateModalOpen}>
                <DialogTrigger asChild>
                  <Button 
                    variant="outline"
                    size="sm"
                    className="bg-gray-800/50 border-gray-600 text-gray-300 hover:text-orange-400 hover:border-orange-500/50"
                    onClick={() => setIsDateModalOpen(true)}
                  >
                    <CalendarDays className="h-4 w-4 mr-1" />
                    Custom
                  </Button>
                </DialogTrigger>
                <DialogContent className="bg-gray-900 border-gray-700 text-purple-50">
                  <DialogHeader>
                    <DialogTitle className="text-purple-50">Select Custom Date Range</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4 py-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-300">Start Date</label>
                        <Input
                          type="date"
                          value={customStartDate}
                          onChange={(e) => setCustomStartDate(e.target.value)}
                          className="bg-gray-800 border-gray-600 text-gray-200"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-300">End Date</label>
                        <Input
                          type="date"
                          value={customEndDate}
                          onChange={(e) => setCustomEndDate(e.target.value)}
                          className="bg-gray-800 border-gray-600 text-gray-200"
                        />
                      </div>
                    </div>
                    
                    <div className="flex justify-end space-x-3">
                      <Button 
                        variant="outline"
                        onClick={() => setIsDateModalOpen(false)}
                        className="bg-gray-800/50 border-gray-600 text-gray-300 hover:text-orange-400 hover:border-orange-500/50"
                      >
                        Cancel
                      </Button>
                      <Button 
                        className="bg-orange-600 hover:bg-orange-700 text-purple-50"
                        onClick={() => {
                          setDateRange("custom");
                          setIsDateModalOpen(false);
                        }}
                        disabled={!customStartDate || !customEndDate}
                      >
                        Apply Range
                      </Button>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            </div>
          </div>

          {/* Current Period Summary */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="bg-gray-800/30 rounded-lg p-4 border border-gray-700/30">
              <div className="flex items-center space-x-2 mb-2">
                <DollarSign className="h-4 w-4 text-emerald-400" />
                <span className="text-sm text-purple-200/60">Total Revenue</span>
              </div>
              <div className="text-2xl font-bold text-purple-50">${currentMonthData.revenue.toLocaleString()}</div>
              <div className="text-xs text-purple-200/60">{currentMonthData.invoices} invoices</div>
            </div>
            
            <div className="bg-gray-800/30 rounded-lg p-4 border border-gray-700/30">
              <div className="flex items-center space-x-2 mb-2">
                <CheckCircle className="h-4 w-4 text-emerald-400" />
                <span className="text-sm text-purple-200/60">Paid</span>
              </div>
              <div className="text-2xl font-bold text-emerald-400">${currentMonthData.paid.toLocaleString()}</div>
              <div className="text-xs text-purple-200/60">{Math.round((currentMonthData.paid / currentMonthData.revenue) * 100)}% of total</div>
            </div>
            
            <div className="bg-gray-800/30 rounded-lg p-4 border border-gray-700/30">
              <div className="flex items-center space-x-2 mb-2">
                <Clock className="h-4 w-4 text-yellow-400" />
                <span className="text-sm text-purple-200/60">Pending</span>
              </div>
              <div className="text-2xl font-bold text-yellow-400">${currentMonthData.pending.toLocaleString()}</div>
              <div className="text-xs text-purple-200/60">{Math.round((currentMonthData.pending / currentMonthData.revenue) * 100)}% of total</div>
            </div>
            
            <div className="bg-gray-800/30 rounded-lg p-4 border border-gray-700/30">
              <div className="flex items-center space-x-2 mb-2">
                <AlertCircle className="h-4 w-4 text-red-400" />
                <span className="text-sm text-purple-200/60">Overdue</span>
              </div>
              <div className="text-2xl font-bold text-red-400">${currentMonthData.overdue.toLocaleString()}</div>
              <div className="text-xs text-purple-200/60">{currentMonthData.overdue > 0 ? `${Math.round((currentMonthData.overdue / currentMonthData.revenue) * 100)}% of total` : 'All up to date'}</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Bottom Section - Actions and Activities */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Recent High-Value Activities */}
        <div className="lg:col-span-2">
          <Card className="bg-gray-900/50 border-gray-700/50 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-purple-50 flex items-center space-x-2">
                <Activity className="h-5 w-5 text-orange-400" />
                <span>Recent High-Value Activities</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {dashboardData.recentActivities.map((activity) => (
                  <div key={activity.id} className="flex items-start space-x-3 p-3 rounded-lg hover:bg-[#18181f]/30 transition-colors">
                    <div className={`w-2 h-2 rounded-full mt-2 ${
                      activity.priority === "high" ? "bg-red-400" :
                      activity.priority === "medium" ? "bg-yellow-400" : "bg-green-400"
                    }`}></div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-200">{activity.title}</p>
                      <p className="text-xs text-purple-300/60">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column - Quick Actions and Alerts */}
        <div className="space-y-6">
          {/* Quick Actions */}
          <Card className="bg-gray-900/50 border-gray-700/50 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-purple-50 flex items-center space-x-2">
                <Zap className="h-5 w-5 text-orange-400" />
                <span>Quick Actions</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button 
                className="w-full justify-start bg-orange-600 hover:bg-orange-700 text-purple-50"
                onClick={() => router.push('/admin/leads')}
              >
                <Plus className="h-4 w-4 mr-2" />
                Add New Lead
              </Button>
              <Button 
                variant="outline" 
                className="w-full justify-start bg-[#18181f]/50 border-[#25252f] text-purple-100/80 hover:text-orange-400 hover:border-orange-500/50 hover:bg-[#25252f]/50"
              >
                <Calendar className="h-4 w-4 mr-2" />
                Schedule Follow-up
              </Button>
              <Button 
                variant="outline" 
                className="w-full justify-start bg-[#18181f]/50 border-[#25252f] text-purple-100/80 hover:text-orange-400 hover:border-orange-500/50 hover:bg-[#25252f]/50"
              >
                <FileText className="h-4 w-4 mr-2" />
                Create Proposal
              </Button>
              <Button 
                variant="outline" 
                className="w-full justify-start bg-[#18181f]/50 border-[#25252f] text-purple-100/80 hover:text-orange-400 hover:border-orange-500/50 hover:bg-[#25252f]/50"
                onClick={() => router.push('/admin/clients')}
              >
                <Users className="h-4 w-4 mr-2" />
                View All Clients
              </Button>
            </CardContent>
          </Card>

          {/* Alerts & Notifications */}
          <Card className="bg-gray-900/50 border-gray-700/50 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-purple-50 flex items-center space-x-2">
                <Bell className="h-5 w-5 text-orange-400" />
                <span>Alerts & Notifications</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {dashboardData.alerts.map((alert) => (
                <div key={alert.id} className={`p-3 rounded-lg border ${
                  alert.priority === "high" ? "bg-red-900/20 border-red-700/50" :
                  "bg-yellow-900/20 border-yellow-700/50"
                }`}>
                  <div className="flex items-center space-x-2">
                    <AlertCircle className={`h-4 w-4 ${
                      alert.priority === "high" ? "text-red-400" : "text-yellow-400"
                    }`} />
                    <p className="text-sm text-gray-200">{alert.message}</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

        </div>
      </div>
    </div>
  );
}
