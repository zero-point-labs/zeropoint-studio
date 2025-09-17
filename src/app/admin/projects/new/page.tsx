"use client"

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  ArrowLeft,
  Building2,
  Calendar,
  DollarSign,
  FileText,
  Save,
  Plus,
  Minus,
  Receipt,
  Clock,
  AlertCircle,
  CheckCircle,
  Trash2,
  Upload
} from "lucide-react";

// Mock clients data
const mockClients = [
  { id: 1, name: "Acme Corporation", contact: "John Doe" },
  { id: 2, name: "Global Innovations", contact: "Jane Smith" },
  { id: 3, name: "Digital Dynamics", contact: "Mike Johnson" },
  { id: 4, name: "StartupX", contact: "Sarah Wilson" }
];

interface InvoicePlan {
  id: string;
  amount: number;
  dueDate: string;
  description: string;
  status: 'pending' | 'sent' | 'paid';
}

export default function NewProject() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("details");
  
  const [projectForm, setProjectForm] = useState({
    title: "",
    clientId: "",
    description: "",
    budget: "",
    startDate: "",
    expectedEndDate: "",
    status: "discovery",
    repoUrl: "",
    liveUrl: "",
    notes: ""
  });

  const [invoicePlans, setInvoicePlans] = useState<InvoicePlan[]>([
    {
      id: "1",
      amount: 0,
      dueDate: "",
      description: "Project Deposit",
      status: "pending"
    }
  ]);

  const [uploadedFiles, setUploadedFiles] = useState<Array<{
    id: string;
    name: string;
    type: string;
    size: string;
    uploadDate: string;
  }>>([]);

  const selectedClient = mockClients.find(c => c.id.toString() === projectForm.clientId);
  const totalBudget = parseFloat(projectForm.budget) || 0;
  const totalInvoicePlanned = invoicePlans.reduce((sum, plan) => sum + plan.amount, 0);
  const remainingBudget = totalBudget - totalInvoicePlanned;

  const addInvoicePlan = () => {
    const newPlan: InvoicePlan = {
      id: Date.now().toString(),
      amount: remainingBudget > 0 ? remainingBudget : 1000,
      dueDate: "",
      description: `Payment ${invoicePlans.length + 1}`,
      status: "pending"
    };
    setInvoicePlans([...invoicePlans, newPlan]);
  };

  const removeInvoicePlan = (id: string) => {
    if (invoicePlans.length > 1) {
      setInvoicePlans(invoicePlans.filter(plan => plan.id !== id));
    }
  };

  const updateInvoicePlan = (id: string, field: keyof InvoicePlan, value: any) => {
    setInvoicePlans(invoicePlans.map(plan => 
      plan.id === id ? { ...plan, [field]: value } : plan
    ));
  };

  const generateEqualPayments = () => {
    if (!totalBudget || invoicePlans.length === 0) return;
    
    const amountPerInvoice = totalBudget / invoicePlans.length;
    const today = new Date();
    
    setInvoicePlans(invoicePlans.map((plan, index) => ({
      ...plan,
      amount: Math.round(amountPerInvoice * 100) / 100,
      dueDate: new Date(today.getFullYear(), today.getMonth() + index, 1).toISOString().split('T')[0],
      description: index === 0 ? "Project Deposit" : `Payment ${index + 1}`
    })));
  };

  const handleSaveProject = () => {
    // In real app, this would make API calls to save project and invoice plans
    console.log("Saving project:", projectForm);
    console.log("Invoice plans:", invoicePlans);
    console.log("Files:", uploadedFiles);
    
    // Navigate to the new project detail page
    router.push(`/admin/projects/1`); // In real app, use actual project ID
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || []);
    const newFiles = files.map(file => ({
      id: Date.now().toString() + Math.random(),
      name: file.name,
      type: file.type,
      size: (file.size / 1024 / 1024).toFixed(2) + " MB",
      uploadDate: new Date().toISOString().split('T')[0]
    }));
    setUploadedFiles([...uploadedFiles, ...newFiles]);
  };

  const removeFile = (id: string) => {
    setUploadedFiles(uploadedFiles.filter(file => file.id !== id));
  };

  return (
    <div className="min-h-screen bg-[#050505] p-6">
      <div className="max-w-6xl mx-auto space-y-6">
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
              <h1 className="text-3xl font-bold text-purple-50">Create New Project</h1>
              <p className="text-purple-200/60">Set up a comprehensive project with budget planning and management</p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <Button
              variant="outline"
              onClick={() => router.push('/admin/clients')}
              className="bg-gray-800/50 border-gray-600 text-gray-300 hover:text-orange-400 hover:border-orange-500/50"
            >
              Cancel
            </Button>
            <Button
              onClick={handleSaveProject}
              disabled={!projectForm.title || !projectForm.clientId || !projectForm.budget}
              className="bg-orange-600 hover:bg-orange-700 text-purple-50"
            >
              <Save className="h-4 w-4 mr-2" />
              Create Project
            </Button>
          </div>
        </div>

        {/* Progress Indicator */}
        <Card className="border-[#25252f]/50 bg-[#0f0f12]/50 backdrop-blur-sm">
          <CardContent className="p-4">
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center space-x-4">
                <div className={`flex items-center space-x-2 ${activeTab === 'details' ? 'text-orange-400' : 'text-purple-200/60'}`}>
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-medium ${
                    activeTab === 'details' ? 'bg-orange-600 text-white' : 'bg-gray-700 text-gray-300'
                  }`}>
                    1
                  </div>
                  <span>Project Details</span>
                </div>
                <div className={`flex items-center space-x-2 ${activeTab === 'invoicing' ? 'text-orange-400' : 'text-purple-200/60'}`}>
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-medium ${
                    activeTab === 'invoicing' ? 'bg-orange-600 text-white' : 'bg-gray-700 text-gray-300'
                  }`}>
                    2
                  </div>
                  <span>Invoice Planning</span>
                </div>
                <div className={`flex items-center space-x-2 ${activeTab === 'files' ? 'text-orange-400' : 'text-purple-200/60'}`}>
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-medium ${
                    activeTab === 'files' ? 'bg-orange-600 text-white' : 'bg-gray-700 text-gray-300'
                  }`}>
                    3
                  </div>
                  <span>Initial Files</span>
                </div>
              </div>
              <div className="text-purple-200/60">
                Step {activeTab === 'details' ? '1' : activeTab === 'invoicing' ? '2' : '3'} of 3
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Main Form */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-3 bg-[#18181f]/50 border border-[#25252f]/50">
            <TabsTrigger value="details" className="text-purple-100/80 data-[state=active]:bg-orange-600 data-[state=active]:text-purple-50 hover:text-orange-400">
              Project Details
            </TabsTrigger>
            <TabsTrigger value="invoicing" className="text-purple-100/80 data-[state=active]:bg-orange-600 data-[state=active]:text-purple-50 hover:text-orange-400">
              Invoice Planning
            </TabsTrigger>
            <TabsTrigger value="files" className="text-purple-100/80 data-[state=active]:bg-orange-600 data-[state=active]:text-purple-50 hover:text-orange-400">
              Initial Files
            </TabsTrigger>
          </TabsList>

          {/* Project Details Tab */}
          <TabsContent value="details" className="space-y-6">
            <Card className="border-[#25252f]/50 bg-[#0f0f12]/50 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-purple-50 flex items-center space-x-2">
                  <FileText className="h-5 w-5 text-orange-400" />
                  <span>Project Information</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div>
                      <Label className="text-gray-300">Project Title *</Label>
                      <Input
                        value={projectForm.title}
                        onChange={(e) => setProjectForm({...projectForm, title: e.target.value})}
                        placeholder="e.g., Corporate Website Redesign"
                        className="bg-gray-800 border-gray-600 text-gray-200"
                      />
                    </div>
                    
                    <div>
                      <Label className="text-gray-300">Client *</Label>
                      <Select value={projectForm.clientId} onValueChange={(value) => setProjectForm({...projectForm, clientId: value})}>
                        <SelectTrigger className="bg-gray-800 border-gray-600 text-gray-200">
                          <SelectValue placeholder="Select client" />
                        </SelectTrigger>
                        <SelectContent className="bg-gray-800 border-gray-600">
                          {mockClients.map(client => (
                            <SelectItem key={client.id} value={client.id.toString()}>
                              {client.name} ({client.contact})
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    
                    <div>
                      <Label className="text-gray-300">Project Budget *</Label>
                      <div className="relative">
                        <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-500" />
                        <Input
                          type="number"
                          value={projectForm.budget}
                          onChange={(e) => setProjectForm({...projectForm, budget: e.target.value})}
                          placeholder="15000"
                          className="pl-10 bg-gray-800 border-gray-600 text-gray-200"
                        />
                      </div>
                    </div>
                    
                    <div>
                      <Label className="text-gray-300">Project Status</Label>
                      <Select value={projectForm.status} onValueChange={(value) => setProjectForm({...projectForm, status: value})}>
                        <SelectTrigger className="bg-gray-800 border-gray-600 text-gray-200">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent className="bg-gray-800 border-gray-600">
                          <SelectItem value="discovery">Discovery</SelectItem>
                          <SelectItem value="planning">Planning</SelectItem>
                          <SelectItem value="in_progress">In Progress</SelectItem>
                          <SelectItem value="review">Review</SelectItem>
                          <SelectItem value="live">Live</SelectItem>
                          <SelectItem value="completed">Completed</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <div>
                      <Label className="text-gray-300">Start Date</Label>
                      <Input
                        type="date"
                        value={projectForm.startDate}
                        onChange={(e) => setProjectForm({...projectForm, startDate: e.target.value})}
                        className="bg-gray-800 border-gray-600 text-gray-200"
                      />
                    </div>
                    
                    <div>
                      <Label className="text-gray-300">Expected End Date</Label>
                      <Input
                        type="date"
                        value={projectForm.expectedEndDate}
                        onChange={(e) => setProjectForm({...projectForm, expectedEndDate: e.target.value})}
                        className="bg-gray-800 border-gray-600 text-gray-200"
                      />
                    </div>
                    
                    <div>
                      <Label className="text-gray-300">Repository URL (Optional)</Label>
                      <Input
                        value={projectForm.repoUrl}
                        onChange={(e) => setProjectForm({...projectForm, repoUrl: e.target.value})}
                        placeholder="https://github.com/agency/project-name"
                        className="bg-gray-800 border-gray-600 text-gray-200"
                      />
                    </div>
                    
                    <div>
                      <Label className="text-gray-300">Live URL (Optional)</Label>
                      <Input
                        value={projectForm.liveUrl}
                        onChange={(e) => setProjectForm({...projectForm, liveUrl: e.target.value})}
                        placeholder="https://client-website.com"
                        className="bg-gray-800 border-gray-600 text-gray-200"
                      />
                    </div>
                  </div>
                </div>
                
                <div>
                  <Label className="text-gray-300">Project Description</Label>
                  <Textarea
                    value={projectForm.description}
                    onChange={(e) => setProjectForm({...projectForm, description: e.target.value})}
                    placeholder="Describe the project scope, objectives, and deliverables..."
                    rows={4}
                    className="bg-gray-800 border-gray-600 text-gray-200"
                  />
                </div>
                
                <div>
                  <Label className="text-gray-300">Additional Notes</Label>
                  <Textarea
                    value={projectForm.notes}
                    onChange={(e) => setProjectForm({...projectForm, notes: e.target.value})}
                    placeholder="Any additional notes or special requirements..."
                    rows={3}
                    className="bg-gray-800 border-gray-600 text-gray-200"
                  />
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Invoice Planning Tab */}
          <TabsContent value="invoicing" className="space-y-6">
            <Card className="border-[#25252f]/50 bg-[#0f0f12]/50 backdrop-blur-sm">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-purple-50 flex items-center space-x-2">
                    <Receipt className="h-5 w-5 text-orange-400" />
                    <span>Invoice Planning</span>
                  </CardTitle>
                  <div className="flex items-center space-x-3">
                    <Button
                      variant="outline"
                      onClick={generateEqualPayments}
                      disabled={!totalBudget || invoicePlans.length === 0}
                      className="bg-gray-800/50 border-gray-600 text-gray-300 hover:text-orange-400 hover:border-orange-500/50"
                    >
                      Auto-Split Equally
                    </Button>
                    <Button
                      onClick={addInvoicePlan}
                      className="bg-green-600 hover:bg-green-700 text-purple-50"
                    >
                      <Plus className="h-4 w-4 mr-2" />
                      Add Invoice
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Budget Summary */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div className="bg-[#18181f]/30 rounded-lg p-4 border border-[#25252f]/30">
                    <div className="flex items-center space-x-2 mb-2">
                      <DollarSign className="h-4 w-4 text-blue-400" />
                      <span className="text-sm text-purple-200/60">Total Budget</span>
                    </div>
                    <span className="text-xl font-bold text-purple-50">${totalBudget.toLocaleString()}</span>
                  </div>
                  
                  <div className="bg-[#18181f]/30 rounded-lg p-4 border border-[#25252f]/30">
                    <div className="flex items-center space-x-2 mb-2">
                      <Receipt className="h-4 w-4 text-green-400" />
                      <span className="text-sm text-purple-200/60">Planned Invoices</span>
                    </div>
                    <span className="text-xl font-bold text-purple-50">${totalInvoicePlanned.toLocaleString()}</span>
                  </div>
                  
                  <div className="bg-[#18181f]/30 rounded-lg p-4 border border-[#25252f]/30">
                    <div className="flex items-center space-x-2 mb-2">
                      <Clock className="h-4 w-4 text-orange-400" />
                      <span className="text-sm text-purple-200/60">Remaining</span>
                    </div>
                    <span className={`text-xl font-bold ${remainingBudget >= 0 ? 'text-purple-50' : 'text-red-400'}`}>
                      ${remainingBudget.toLocaleString()}
                    </span>
                  </div>
                  
                  <div className="bg-[#18181f]/30 rounded-lg p-4 border border-[#25252f]/30">
                    <div className="flex items-center space-x-2 mb-2">
                      <FileText className="h-4 w-4 text-purple-400" />
                      <span className="text-sm text-purple-200/60">Invoice Count</span>
                    </div>
                    <span className="text-xl font-bold text-purple-50">{invoicePlans.length}</span>
                  </div>
                </div>

                {/* Budget Validation Alert */}
                {remainingBudget < 0 && (
                  <Card className="border-red-500/50 bg-red-900/10 backdrop-blur-sm">
                    <CardContent className="p-4">
                      <div className="flex items-center space-x-3">
                        <AlertCircle className="h-5 w-5 text-red-400" />
                        <div>
                          <h4 className="text-red-400 font-medium">Budget Exceeded</h4>
                          <p className="text-purple-200/60 text-sm">
                            Your planned invoices exceed the project budget by ${Math.abs(remainingBudget).toLocaleString()}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )}

                {/* Invoice Plans */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h4 className="text-lg font-medium text-purple-50">Payment Schedule</h4>
                    <p className="text-sm text-purple-200/60">
                      Plan how you want to split the project budget into invoices
                    </p>
                  </div>
                  
                  <div className="space-y-3">
                    {invoicePlans.map((plan, index) => (
                      <div key={plan.id} className="bg-gray-800/20 rounded-lg p-4 border border-gray-700/30">
                        <div className="grid grid-cols-1 md:grid-cols-6 gap-4 items-end">
                          <div>
                            <Label className="text-gray-300 text-sm">Description</Label>
                            <Input
                              value={plan.description}
                              onChange={(e) => updateInvoicePlan(plan.id, 'description', e.target.value)}
                              placeholder="Payment description"
                              className="bg-gray-700/50 border-gray-600/50 text-purple-50 text-sm"
                            />
                          </div>
                          
                          <div>
                            <Label className="text-gray-300 text-sm">Amount</Label>
                            <div className="relative">
                              <DollarSign className="absolute left-2 top-1/2 transform -translate-y-1/2 h-3 w-3 text-gray-500" />
                              <Input
                                type="number"
                                value={plan.amount}
                                onChange={(e) => updateInvoicePlan(plan.id, 'amount', parseFloat(e.target.value) || 0)}
                                placeholder="0"
                                className="pl-7 bg-gray-700/50 border-gray-600/50 text-purple-50 text-sm"
                              />
                            </div>
                          </div>
                          
                          <div>
                            <Label className="text-gray-300 text-sm">Due Date</Label>
                            <Input
                              type="date"
                              value={plan.dueDate}
                              onChange={(e) => updateInvoicePlan(plan.id, 'dueDate', e.target.value)}
                              className="bg-gray-700/50 border-gray-600/50 text-purple-50 text-sm"
                            />
                          </div>
                          
                          <div>
                            <Label className="text-gray-300 text-sm">Status</Label>
                            <Select value={plan.status} onValueChange={(value) => updateInvoicePlan(plan.id, 'status', value)}>
                              <SelectTrigger className="bg-gray-700/50 border-gray-600/50 text-purple-50 text-sm">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent className="bg-gray-800 border-gray-600">
                                <SelectItem value="pending">Pending</SelectItem>
                                <SelectItem value="sent">Sent</SelectItem>
                                <SelectItem value="paid">Paid</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          
                          <div>
                            <Label className="text-gray-300 text-sm">Order</Label>
                            <div className="text-sm text-purple-200/60 bg-gray-700/30 rounded px-3 py-2 text-center">
                              #{index + 1}
                            </div>
                          </div>
                          
                          <div>
                            <Button
                              variant="ghost"
                              onClick={() => removeInvoicePlan(plan.id)}
                              disabled={invoicePlans.length === 1}
                              className="text-purple-200/60 hover:text-red-400 p-2"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  {/* Example Scenarios */}
                  <div className="bg-gray-800/20 rounded-lg p-4 border border-gray-700/30">
                    <h5 className="text-sm font-medium text-purple-50 mb-3">Quick Setup Examples:</h5>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          setInvoicePlans([
                            { id: "1", amount: totalBudget * 0.5, dueDate: "", description: "50% Deposit", status: "pending" },
                            { id: "2", amount: totalBudget * 0.5, dueDate: "", description: "Final Payment", status: "pending" }
                          ]);
                        }}
                        disabled={!totalBudget}
                        className="justify-start bg-gray-800/50 border-gray-600 text-gray-300 hover:text-orange-400 hover:border-orange-500/50"
                      >
                        50% / 50% Split
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          setInvoicePlans([
                            { id: "1", amount: totalBudget * 0.3, dueDate: "", description: "30% Deposit", status: "pending" },
                            { id: "2", amount: totalBudget * 0.4, dueDate: "", description: "40% Milestone", status: "pending" },
                            { id: "3", amount: totalBudget * 0.3, dueDate: "", description: "30% Final", status: "pending" }
                          ]);
                        }}
                        disabled={!totalBudget}
                        className="justify-start bg-gray-800/50 border-gray-600 text-gray-300 hover:text-orange-400 hover:border-orange-500/50"
                      >
                        30% / 40% / 30%
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          const monthlyAmount = totalBudget / 5;
                          setInvoicePlans([
                            { id: "1", amount: monthlyAmount, dueDate: "", description: "Month 1", status: "pending" },
                            { id: "2", amount: monthlyAmount, dueDate: "", description: "Month 2", status: "pending" },
                            { id: "3", amount: monthlyAmount, dueDate: "", description: "Month 3", status: "pending" },
                            { id: "4", amount: monthlyAmount, dueDate: "", description: "Month 4", status: "pending" },
                            { id: "5", amount: monthlyAmount, dueDate: "", description: "Month 5", status: "pending" }
                          ]);
                        }}
                        disabled={!totalBudget}
                        className="justify-start bg-gray-800/50 border-gray-600 text-gray-300 hover:text-orange-400 hover:border-orange-500/50"
                      >
                        5 Monthly Payments
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Initial Files Tab */}
          <TabsContent value="files" className="space-y-6">
            <Card className="border-[#25252f]/50 bg-[#0f0f12]/50 backdrop-blur-sm">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-purple-50 flex items-center space-x-2">
                    <FileText className="h-5 w-5 text-orange-400" />
                    <span>Project Files</span>
                  </CardTitle>
                  <div className="relative">
                    <input
                      type="file"
                      multiple
                      onChange={handleFileUpload}
                      className="absolute inset-0 opacity-0 cursor-pointer"
                      accept="*/*"
                    />
                    <Button className="bg-orange-600 hover:bg-orange-700 text-purple-50">
                      <Upload className="h-4 w-4 mr-2" />
                      Upload Files
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <p className="text-purple-200/60 text-sm">
                    Upload initial project files such as brand guidelines, wireframes, or requirements documents.
                  </p>
                  
                  <div className="space-y-3">
                    {uploadedFiles.map((file) => (
                      <div key={file.id} className="flex items-center justify-between p-3 bg-[#18181f]/30 rounded-lg border border-gray-700/30">
                        <div className="flex items-center space-x-3">
                          <FileText className="h-5 w-5 text-orange-400" />
                          <div>
                            <h4 className="text-purple-50 font-medium text-sm">{file.name}</h4>
                            <div className="flex items-center space-x-2 text-xs text-purple-300/60">
                              <span>{file.size}</span>
                              <span>•</span>
                              <span>Uploaded {new Date(file.uploadDate).toLocaleDateString()}</span>
                            </div>
                          </div>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => removeFile(file.id)}
                          className="text-purple-200/60 hover:text-red-400 hover:bg-red-500/10"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    ))}
                    
                    {uploadedFiles.length === 0 && (
                      <div className="text-center py-12 border-2 border-dashed border-gray-700/50 rounded-lg">
                        <Upload className="h-12 w-12 text-gray-600 mx-auto mb-4" />
                        <h4 className="text-lg font-medium text-purple-50 mb-2">No files uploaded yet</h4>
                        <p className="text-sm text-purple-200/60">
                          Upload project files to get started. You can add more files later.
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Summary Card */}
        {selectedClient && (
          <Card className="border-[#25252f]/50 bg-[#0f0f12]/50 backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-purple-50 mb-2">Project Summary</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-purple-200/60">Client:</span>
                        <span className="text-purple-50">{selectedClient.name}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-purple-200/60">Project:</span>
                        <span className="text-purple-50">{projectForm.title || "Untitled Project"}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-purple-200/60">Budget:</span>
                        <span className="text-purple-50">${totalBudget.toLocaleString()}</span>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-purple-200/60">Invoices:</span>
                        <span className="text-purple-50">{invoicePlans.length} planned</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-purple-200/60">Files:</span>
                        <span className="text-purple-50">{uploadedFiles.length} uploaded</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-purple-200/60">Status:</span>
                        <Badge className="bg-orange-500/20 text-orange-400 border-orange-500/30 text-xs capitalize">
                          {projectForm.status.replace('_', ' ')}
                        </Badge>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-emerald-400">${totalBudget.toLocaleString()}</div>
                  <div className="text-sm text-purple-200/60">Total Project Value</div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
