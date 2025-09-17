"use client"

import React, { useState, useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar as CalendarComponent } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  ShoppingCart,
  Users,
  Calendar,
  Download,
  RefreshCw,
  ArrowUpRight,
  ArrowDownRight,
  Filter,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CalendarDays
} from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Area,
  AreaChart
} from "recharts";
import { format, subDays, addDays, startOfDay, endOfDay, startOfWeek, endOfWeek, startOfMonth, endOfMonth, startOfYear, isWithinInterval, addMonths, subMonths, addYears, subYears } from "date-fns";

interface RevenueData {
  date: Date;
  revenue: number;
  orders: number;
}

type TimeRange = 'today' | 'yesterday' | '7days' | '30days' | '90days' | 'month' | 'year' | 'custom';
type Granularity = 'hourly' | 'daily' | 'weekly' | 'monthly';

export function RevenueAnalytics() {
  const [selectedRange, setSelectedRange] = useState<TimeRange>('30days');
  const [granularity, setGranularity] = useState<Granularity>('daily');
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [customDateRange, setCustomDateRange] = useState<{ start: Date; end: Date } | null>(null);
  const [dateOffset, setDateOffset] = useState(0); // For back/forward navigation
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [selectedDates, setSelectedDates] = useState<{ from: Date | undefined; to: Date | undefined }>({
    from: undefined,
    to: undefined
  });

  // Generate sample data based on selected range
  const generateData = useMemo(() => {
    const now = new Date();
    const data: RevenueData[] = [];
    
    let startDate: Date;
    let endDate: Date = now;
    let dataPoints: number;

    // Handle custom date range
    if (selectedRange === 'custom' && customDateRange) {
      startDate = customDateRange.start;
      endDate = customDateRange.end;
      dataPoints = Math.ceil((endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24));
    } else {
      // Apply date offset for navigation
      const offsetDays = dateOffset * (selectedRange === 'month' ? 30 : selectedRange === 'year' ? 365 : 
        selectedRange === '7days' ? 7 : selectedRange === '30days' ? 30 : selectedRange === '90days' ? 90 : 1);
      const baseDate = subDays(now, offsetDays);

      switch (selectedRange) {
        case 'today':
          startDate = startOfDay(baseDate);
          endDate = endOfDay(baseDate);
          dataPoints = 24; // Hourly data
          break;
        case 'yesterday':
          startDate = startOfDay(subDays(baseDate, 1));
          endDate = endOfDay(subDays(baseDate, 1));
          dataPoints = 24;
          break;
        case '7days':
          endDate = baseDate;
          startDate = subDays(endDate, 7);
          dataPoints = 7;
          break;
        case '30days':
          endDate = baseDate;
          startDate = subDays(endDate, 30);
          dataPoints = 30;
          break;
        case '90days':
          endDate = baseDate;
          startDate = subDays(endDate, 90);
          dataPoints = 90;
          break;
        case 'month':
          const offsetMonth = subMonths(baseDate, dateOffset);
          startDate = startOfMonth(offsetMonth);
          endDate = endOfMonth(offsetMonth);
          dataPoints = 30;
          break;
        case 'year':
          const offsetYear = subYears(baseDate, dateOffset);
          startDate = startOfYear(offsetYear);
          endDate = endOfDay(offsetYear);
          dataPoints = 12;
          break;
        default:
          endDate = baseDate;
          startDate = subDays(endDate, 30);
          dataPoints = 30;
      }
    }

    // Generate sample revenue data with realistic patterns
    for (let i = 0; i < dataPoints; i++) {
      const date = new Date(startDate);
      if (selectedRange === 'today' || selectedRange === 'yesterday') {
        date.setHours(startDate.getHours() + i);
      } else if (selectedRange === 'year') {
        date.setMonth(startDate.getMonth() + i);
      } else {
        date.setDate(startDate.getDate() + i);
      }
      
      // Create realistic revenue patterns
      const baseRevenue = 3000 + Math.random() * 2000;
      const dayOfWeek = date.getDay();
      const weekendMultiplier = (dayOfWeek === 0 || dayOfWeek === 6) ? 0.7 : 1.2;
      const revenue = Math.floor(baseRevenue * weekendMultiplier + Math.random() * 1000);
      const orders = Math.floor(revenue / (100 + Math.random() * 50));
      
      data.push({
        date,
        revenue,
        orders
      });
    }
    
    return data;
  }, [selectedRange, dateOffset, customDateRange]);

  // Navigation functions
  const navigateBack = () => {
    setDateOffset(prev => prev + 1);
  };

  const navigateForward = () => {
    setDateOffset(prev => Math.max(0, prev - 1));
  };

  const canNavigateForward = dateOffset > 0;

  // Handle custom date selection
  const handleDateSelect = () => {
    if (selectedDates.from && selectedDates.to) {
      setCustomDateRange({ start: selectedDates.from, end: selectedDates.to });
      setSelectedRange('custom');
      setDateOffset(0);
      setShowDatePicker(false);
    }
  };

  // Reset offset when changing time range
  const handleRangeChange = (range: TimeRange) => {
    setSelectedRange(range);
    setDateOffset(0);
    if (range !== 'custom') {
      setCustomDateRange(null);
    }
  };

  // Calculate metrics
  const metrics = useMemo(() => {
    const totalRevenue = generateData.reduce((sum, d) => sum + d.revenue, 0);
    const totalOrders = generateData.reduce((sum, d) => sum + d.orders, 0);
    const avgOrderValue = totalOrders > 0 ? totalRevenue / totalOrders : 0;
    
    // Calculate growth (comparing to previous period)
    const midPoint = Math.floor(generateData.length / 2);
    const firstHalf = generateData.slice(0, midPoint).reduce((sum, d) => sum + d.revenue, 0);
    const secondHalf = generateData.slice(midPoint).reduce((sum, d) => sum + d.revenue, 0);
    const growth = firstHalf > 0 ? ((secondHalf - firstHalf) / firstHalf) * 100 : 0;
    
    return {
      totalRevenue,
      totalOrders,
      avgOrderValue,
      growth
    };
  }, [generateData]);

  // Format chart data
  const chartData = useMemo(() => {
    return generateData.map(d => ({
      date: selectedRange === 'year' 
        ? format(d.date, 'MMM')
        : selectedRange === 'today' || selectedRange === 'yesterday'
        ? format(d.date, 'HH:mm')
        : format(d.date, 'MMM dd'),
      revenue: d.revenue,
      orders: d.orders
    }));
  }, [generateData, selectedRange]);

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => setIsRefreshing(false), 1000);
  };

  const handleExport = () => {
    // Export logic here
    console.log('Exporting data...');
  };

  const getDateRangeText = () => {
    const now = new Date();
    
    if (selectedRange === 'custom' && customDateRange) {
      return `${format(customDateRange.start, 'MMM dd')} - ${format(customDateRange.end, 'MMM dd, yyyy')}`;
    }
    
    const offsetDays = dateOffset * (selectedRange === 'month' ? 30 : selectedRange === 'year' ? 365 : 
      selectedRange === '7days' ? 7 : selectedRange === '30days' ? 30 : selectedRange === '90days' ? 90 : 1);
    const baseDate = subDays(now, offsetDays);
    
    switch (selectedRange) {
      case 'today':
        return format(baseDate, 'MMM dd, yyyy');
      case 'yesterday':
        return format(subDays(baseDate, 1), 'MMM dd, yyyy');
      case '7days':
        return `${format(subDays(baseDate, 7), 'MMM dd')} - ${format(baseDate, 'MMM dd, yyyy')}`;
      case '30days':
        return `${format(subDays(baseDate, 30), 'MMM dd')} - ${format(baseDate, 'MMM dd, yyyy')}`;
      case '90days':
        return `${format(subDays(baseDate, 90), 'MMM dd')} - ${format(baseDate, 'MMM dd, yyyy')}`;
      case 'month':
        const offsetMonth = subMonths(baseDate, dateOffset);
        return format(offsetMonth, 'MMMM yyyy');
      case 'year':
        const offsetYear = subYears(baseDate, dateOffset);
        return format(offsetYear, 'yyyy');
      default:
        return 'Custom Range';
    }
  };

  const timeRangeButtons = [
    { value: 'today', label: 'Today' },
    { value: 'yesterday', label: 'Yesterday' },
    { value: '7days', label: 'Last 7 days' },
    { value: '30days', label: 'Last 30 days' },
    { value: '90days', label: 'Last 90 days' },
    { value: 'month', label: 'This month' },
    { value: 'year', label: 'This year' }
  ];

  return (
    <div className="space-y-6">
      {/* Header with Time Range Selector */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-xl font-semibold text-purple-50">Revenue Analytics</h3>
          <p className="text-sm text-purple-200/60 mt-1">{getDateRangeText()}</p>
        </div>
        <div className="flex items-center space-x-2">
          <Button
            size="sm"
            variant="ghost"
            onClick={handleRefresh}
            className={`text-purple-200/60 hover:text-purple-50 ${isRefreshing ? 'animate-spin' : ''}`}
          >
            <RefreshCw className="h-4 w-4" />
          </Button>
          <Button
            size="sm"
            variant="ghost"
            onClick={handleExport}
            className="text-purple-200/60 hover:text-purple-50"
          >
            <Download className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Time Range Selector Bar */}
      <div className="flex items-center justify-between p-1 bg-gray-800/30 rounded-lg border border-gray-700/30">
        <div className="flex items-center space-x-2">
          {timeRangeButtons.map((button) => (
            <Button
              key={button.value}
              size="sm"
              variant={selectedRange === button.value ? "default" : "ghost"}
              onClick={() => handleRangeChange(button.value as TimeRange)}
              className={`
                ${selectedRange === button.value 
                  ? 'bg-orange-600 hover:bg-orange-700 text-purple-50' 
                  : 'text-purple-200/60 hover:text-purple-50 hover:bg-[#25252f]/50'
                }
              `}
            >
              {button.label}
            </Button>
          ))}
          
          {/* Custom Date Picker */}
          <Popover>
            <PopoverTrigger asChild>
              <Button
                size="sm"
                variant={selectedRange === 'custom' ? "default" : "ghost"}
                className={`
                  ${selectedRange === 'custom' 
                    ? 'bg-orange-600 hover:bg-orange-700 text-purple-50' 
                    : 'text-purple-200/60 hover:text-purple-50 hover:bg-[#25252f]/50'
                  }
                `}
              >
                <CalendarDays className="h-4 w-4 mr-2" />
                Custom
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0 bg-gray-900 border-gray-700" align="start">
              <div className="p-4 space-y-4">
                <div className="space-y-2">
                  <h4 className="font-medium text-purple-50">Select Date Range</h4>
                  <p className="text-sm text-purple-200/60">Choose start and end dates</p>
                </div>
                <CalendarComponent
                  mode="range"
                  selected={selectedDates}
                  onSelect={(range: any) => setSelectedDates(range || { from: undefined, to: undefined })}
                  numberOfMonths={2}
                  className="rounded-md border border-gray-700"
                />
                <div className="flex justify-end space-x-2">
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => setSelectedDates({ from: undefined, to: undefined })}
                    className="text-purple-200/60 hover:text-purple-50"
                  >
                    Clear
                  </Button>
                  <Button
                    size="sm"
                    onClick={handleDateSelect}
                    disabled={!selectedDates.from || !selectedDates.to}
                    className="bg-orange-600 hover:bg-orange-700 text-purple-50"
                  >
                    Apply
                  </Button>
                </div>
              </div>
            </PopoverContent>
          </Popover>
        </div>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-4 gap-4">
        <Card className="bg-gray-900/20 border-gray-800/30 backdrop-blur-sm">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-purple-200/60 mb-1">Total Revenue</p>
                <p className="text-2xl font-bold text-purple-50">
                  ${metrics.totalRevenue.toLocaleString()}
                </p>
                <div className="flex items-center mt-2">
                  {metrics.growth > 0 ? (
                    <>
                      <ArrowUpRight className="h-4 w-4 text-green-500 mr-1" />
                      <span className="text-xs text-green-500">+{metrics.growth.toFixed(1)}%</span>
                    </>
                  ) : (
                    <>
                      <ArrowDownRight className="h-4 w-4 text-red-500 mr-1" />
                      <span className="text-xs text-red-500">{metrics.growth.toFixed(1)}%</span>
                    </>
                  )}
                </div>
              </div>
              <div className="w-10 h-10 bg-gradient-to-br from-green-500/20 to-green-600/20 rounded-lg flex items-center justify-center">
                <DollarSign className="h-5 w-5 text-green-500" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gray-900/20 border-gray-800/30 backdrop-blur-sm">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-purple-200/60 mb-1">Total Orders</p>
                <p className="text-2xl font-bold text-purple-50">
                  {metrics.totalOrders}
                </p>
                <div className="flex items-center mt-2">
                  <Badge className="bg-blue-500/10 text-blue-400 border-blue-500/20 text-xs">
                    Active
                  </Badge>
                </div>
              </div>
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500/20 to-blue-600/20 rounded-lg flex items-center justify-center">
                <ShoppingCart className="h-5 w-5 text-blue-500" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gray-900/20 border-gray-800/30 backdrop-blur-sm">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-purple-200/60 mb-1">Avg Order Value</p>
                <p className="text-2xl font-bold text-purple-50">
                  ${metrics.avgOrderValue.toFixed(0)}
                </p>
                <div className="flex items-center mt-2">
                  <TrendingUp className="h-4 w-4 text-orange-500 mr-1" />
                  <span className="text-xs text-orange-500">Optimal</span>
                </div>
              </div>
              <div className="w-10 h-10 bg-gradient-to-br from-orange-500/20 to-orange-600/20 rounded-lg flex items-center justify-center">
                <TrendingUp className="h-5 w-5 text-orange-500" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gray-900/20 border-gray-800/30 backdrop-blur-sm">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-purple-200/60 mb-1">Active Clients</p>
                <p className="text-2xl font-bold text-purple-50">
                  {Math.floor(metrics.totalOrders * 0.7)}
                </p>
                <div className="flex items-center mt-2">
                  <Users className="h-4 w-4 text-purple-500 mr-1" />
                  <span className="text-xs text-purple-500">Engaged</span>
                </div>
              </div>
              <div className="w-10 h-10 bg-gradient-to-br from-purple-500/20 to-purple-600/20 rounded-lg flex items-center justify-center">
                <Users className="h-5 w-5 text-purple-500" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Revenue Chart */}
      <Card className="bg-gray-900/20 border-gray-800/30 backdrop-blur-sm">
        <CardHeader className="pb-2">
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg text-purple-50">Revenue Overview</CardTitle>
            <div className="flex items-center space-x-2">
              <Badge variant="outline" className="text-xs border-gray-700 text-purple-200/60">
                {granularity.charAt(0).toUpperCase() + granularity.slice(1)}
              </Badge>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f97316" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#f97316" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.3} />
                <XAxis 
                  dataKey="date" 
                  stroke="#9CA3AF"
                  tick={{ fill: '#9CA3AF', fontSize: 12 }}
                  axisLine={{ stroke: '#374151' }}
                />
                <YAxis 
                  stroke="#9CA3AF"
                  tick={{ fill: '#9CA3AF', fontSize: 12 }}
                  axisLine={{ stroke: '#374151' }}
                  tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#1F2937', 
                    border: '1px solid #374151',
                    borderRadius: '8px'
                  }}
                  labelStyle={{ color: '#9CA3AF' }}
                  itemStyle={{ color: '#F97316' }}
                  formatter={(value: number) => [`$${value.toLocaleString()}`, 'Revenue']}
                />
                <Area 
                  type="monotone" 
                  dataKey="revenue" 
                  stroke="#f97316" 
                  strokeWidth={2}
                  fill="url(#colorRevenue)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          
          {/* Navigation Controls */}
          <div className="flex items-center justify-center space-x-4 mt-4 pb-2">
            <Button
              size="sm"
              onClick={navigateBack}
              className="bg-gray-800/50 hover:bg-[#25252f]/50 text-purple-50 border border-[#25252f]/50"
            >
              <ChevronLeft className="h-4 w-4 mr-1" />
              Previous {selectedRange === 'month' ? 'Month' : selectedRange === 'year' ? 'Year' : 'Period'}
            </Button>
            
            <div className="px-4 py-1 bg-gray-800/30 rounded-lg border border-gray-700/30">
              <p className="text-sm text-gray-300 font-medium">
                {getDateRangeText()}
              </p>
            </div>
            
            <Button
              size="sm"
              onClick={navigateForward}
              disabled={!canNavigateForward}
              className={`
                ${canNavigateForward 
                  ? 'bg-gray-800/50 hover:bg-[#25252f]/50 text-purple-50 border border-[#25252f]/50' 
                  : 'bg-gray-800/20 text-gray-600 border border-gray-800/20 cursor-not-allowed'
                }
              `}
            >
              Next {selectedRange === 'month' ? 'Month' : selectedRange === 'year' ? 'Year' : 'Period'}
              <ChevronRight className="h-4 w-4 ml-1" />
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
