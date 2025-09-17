"use client"

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  ArrowLeft,
  Building2,
  Calendar,
  DollarSign,
  FileText,
  Github,
  Globe,
  CheckCircle,
  Clock,
  AlertCircle,
  Activity,
  Edit,
  MoreHorizontal,
  Monitor,
  ExternalLink,
  RefreshCw,
  FolderOpen,
  Receipt,
  Plus,
  Eye,
  Trash2,
  Upload,
  Download,
  Bell,
  User,
  X,
  Save,
  Flag
} from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

// Mock project data - in real app this would come from API
const getProjectData = (id: string) => ({
  id: parseInt(id),
  title: "Corporate Website Redesign",
  client: {
    id: 4,
    name: "Acme Corporation",
    contact: "John Doe",
    email: "john@acme.com",
    phone: "+1 (555) 111-2222"
  },
  status: "Live",
  startDate: "2024-01-15",
  completedDate: "2024-03-10",
  revenue: "$15,000",
  budget: "$15,000",
  actualCost: "$14,200",
  profitMargin: "5.3%",
  description: "Complete overhaul of their corporate website with modern design and CMS integration.",
  technologies: ["React", "Next.js", "TailwindCSS", "Supabase"],
  keyFeatures: [
    "Modern responsive design",
    "Content management system", 
    "SEO optimization"
  ],
  targetAudience: "B2B technology companies and enterprise clients",
  repoUrl: "https://github.com/agency/acme-website",
  liveUrl: "https://acme.com",
  screenshotUrl: "/zeropoint-web.png",
  progress: 100,
  tasks: [
    { id: 1, title: "Initial Design Mockups", status: "Completed", assignee: "Sarah", dueDate: "2024-01-25", description: "Create wireframes and design mockups for the new website", priority: "high", reminder: "", files: [] },
    { id: 2, title: "Frontend Development", status: "Completed", assignee: "Mike", dueDate: "2024-02-15", description: "Implement responsive design and interactive elements", priority: "high", reminder: "", files: [] },
    { id: 3, title: "CMS Integration", status: "Completed", assignee: "Alex", dueDate: "2024-02-28", description: "Set up content management system and admin panel", priority: "medium", reminder: "", files: [] },
    { id: 4, title: "Testing & QA", status: "In Progress", assignee: "Lisa", dueDate: "2024-03-05", description: "Comprehensive testing across devices and browsers", priority: "high", reminder: "2024-03-03", files: ["test-plan.pdf"] },
    { id: 5, title: "SEO Optimization", status: "Pending", assignee: "Mike", dueDate: "2024-03-15", description: "Optimize website for search engines", priority: "medium", reminder: "2024-03-10", files: [] }
  ],
  files: [
    { id: 1, name: "Brand Guidelines.pdf", type: "Brand", uploadDate: "2024-01-20", size: "2.4 MB" },
    { id: 2, name: "Design Mockups.fig", type: "Design", uploadDate: "2024-01-22", size: "15.8 MB" },
    { id: 3, name: "Technical Specs.docx", type: "Documentation", uploadDate: "2024-01-25", size: "1.2 MB" },
    { id: 4, name: "Final Assets.zip", type: "Assets", uploadDate: "2024-03-10", size: "45.7 MB" }
  ],
  invoices: [
    { 
      id: 1, 
      number: "INV-2024-001", 
      amount: 7500, 
      status: "Paid", 
      dueDate: "2024-02-01",
      description: "50% Project Deposit",
      items: [
        { description: "Project Deposit (50%)", quantity: 1, rate: 7500, amount: 7500 }
      ]
    },
    { 
      id: 2, 
      number: "INV-2024-002", 
      amount: 7500, 
      status: "Paid", 
      dueDate: "2024-03-15",
      description: "Final Payment",
      items: [
        { description: "Project Completion (50%)", quantity: 1, rate: 7500, amount: 7500 }
      ]
    }
  ]
});

function getStatusBadge(status: string) {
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
      className={`${colors[status as keyof typeof colors] || colors["In Progress"]} border backdrop-blur-sm`}
    >
      {status}
    </Badge>
  );
}

function getTaskStatusBadge(status: string) {
  const colors = {
    "Completed": "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
    "In Progress": "bg-blue-500/20 text-blue-400 border-blue-500/30",
    "Pending": "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
    "Blocked": "bg-red-500/20 text-red-400 border-red-500/30",
  };

  return (
    <Badge 
      variant="outline"
      className={`${colors[status as keyof typeof colors] || colors.Pending} border backdrop-blur-sm text-xs`}
    >
      {status}
    </Badge>
  );
}

function getInvoiceStatusBadge(status: string) {
  const colors = {
    "Paid": "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
    "Pending": "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
    "Draft": "bg-gray-500/20 text-purple-200/60 border-gray-500/30",
    "Overdue": "bg-red-500/20 text-red-400 border-red-500/30",
  };

  return (
    <Badge 
      variant="outline"
      className={`${colors[status as keyof typeof colors] || colors.Pending} border backdrop-blur-sm text-xs`}
    >
      {status}
    </Badge>
  );
}

interface ProjectDetailProps {
  projectId: string;
}

export function ProjectDetail({ projectId }: ProjectDetailProps) {
  const router = useRouter();
  const [previewUrl, setPreviewUrl] = useState("https://www.zeropoint-labs.com");
  const [isAddTaskOpen, setIsAddTaskOpen] = useState(false);
  const [isEditTaskOpen, setIsEditTaskOpen] = useState(false);
  const [isPreviewTaskOpen, setIsPreviewTaskOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState<any>(null);
  const [tasks, setTasks] = useState(getProjectData(projectId).tasks);
  const [newTask, setNewTask] = useState({
    title: "",
    description: "",
    assignee: "",
    dueDate: "",
    priority: "medium",
    reminder: ""
  });
  
  const project = getProjectData(projectId);

  const handleAddTask = () => {
    const task = {
      id: Math.max(...tasks.map(t => t.id)) + 1,
      title: newTask.title,
      description: newTask.description,
      assignee: newTask.assignee,
      dueDate: newTask.dueDate,
      priority: newTask.priority,
      reminder: newTask.reminder || "",
      status: "Pending",
      files: []
    };
    setTasks([...tasks, task]);
    setNewTask({
      title: "",
      description: "",
      assignee: "",
      dueDate: "",
      priority: "medium",
      reminder: ""
    });
    setIsAddTaskOpen(false);
  };

  const handleMarkComplete = (taskId: number) => {
    setTasks(tasks.map(task => 
      task.id === taskId ? { ...task, status: "Completed" } : task
    ));
  };

  const handleEditTask = (task: any) => {
    setSelectedTask(task);
    setNewTask({
      title: task.title,
      description: task.description,
      assignee: task.assignee,
      dueDate: task.dueDate,
      priority: task.priority,
      reminder: task.reminder || ""
    });
    setIsEditTaskOpen(true);
  };

  const handlePreviewTask = (task: any) => {
    setSelectedTask(task);
    setIsPreviewTaskOpen(true);
  };

  const handleSaveEdit = () => {
    setTasks(tasks.map(task => 
      task.id === selectedTask.id ? {
        ...task,
        title: newTask.title,
        description: newTask.description,
        assignee: newTask.assignee,
        dueDate: newTask.dueDate,
        priority: newTask.priority,
        reminder: newTask.reminder || ""
      } : task
    ));
    setIsEditTaskOpen(false);
    setSelectedTask(null);
  };

  const handleStatusChange = (newStatus: string) => {
    setTasks(tasks.map(task => 
      task.id === selectedTask.id ? { ...task, status: newStatus } : task
    ));
    setSelectedTask({ ...selectedTask, status: newStatus });
  };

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
              <div className="flex items-center space-x-3 mb-1">
                <h1 className="text-3xl font-bold text-purple-50">{project.title}</h1>
                {getStatusBadge(project.status)}
              </div>
              <div className="flex items-center space-x-4 text-purple-200/60">
                <div className="flex items-center space-x-1">
                  <Building2 className="h-4 w-4" />
                  <span>{project.client.name}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Calendar className="h-4 w-4" />
                  <span>Started {new Date(project.startDate).toLocaleDateString()}</span>
                </div>
                {project.completedDate && (
                  <div className="flex items-center space-x-1">
                    <CheckCircle className="h-4 w-4" />
                    <span>Completed {new Date(project.completedDate).toLocaleDateString()}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <Button
              variant="outline"
              className="bg-gray-800/50 border-gray-600 text-gray-300 hover:text-orange-400 hover:border-orange-500/50"
            >
              <Edit className="h-4 w-4 mr-2" />
              Edit Project
              </Button>
            <Button
              variant="ghost"
              className="text-purple-200/60 hover:text-orange-400 hover:bg-orange-500/10 p-2"
            >
              <MoreHorizontal className="h-5 w-5" />
              </Button>
            </div>
          </div>

        {/* Project Summary */}
        <Card className="border-[#25252f]/50 bg-[#0f0f12]/50 backdrop-blur-sm">
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {/* Project Info */}
              <div className="md:col-span-2 space-y-4">
                <div>
                  <h3 className="text-lg font-semibold text-purple-50 mb-3">Project Description</h3>
                  <p className="text-purple-200/80 mb-4">{project.description}</p>
                </div>

                {/* Technologies Used */}
                <div>
                  <h4 className="text-sm font-medium text-purple-50 mb-2">Technologies</h4>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, index) => (
                      <Badge key={index} className="bg-purple-500/20 text-purple-400 border-purple-500/30 text-xs">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Key Features */}
                <div>
                  <h4 className="text-sm font-medium text-purple-50 mb-2">Key Features</h4>
                  <div className="space-y-1">
                    {project.keyFeatures.map((feature, index) => (
                      <div key={index} className="flex items-center space-x-2">
                        <CheckCircle className="h-3 w-3 text-emerald-400 flex-shrink-0" />
                        <span className="text-purple-200/80 text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Target Audience */}
                <div>
                  <h4 className="text-sm font-medium text-purple-50 mb-2">Target Audience</h4>
                  <p className="text-purple-200/80 text-sm">{project.targetAudience}</p>
                </div>
                
                {/* Project Links */}
                <div className="flex items-center space-x-4 pt-2">
                  {project.repoUrl && (
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="bg-gray-800/50 border-gray-600 text-gray-300 hover:text-orange-400 hover:border-orange-500/50"
                      onClick={() => window.open(project.repoUrl, '_blank')}
                    >
                      <Github className="h-4 w-4 mr-2" />
                      Repository
                    </Button>
                  )}
                  {project.liveUrl && (
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="bg-gray-800/50 border-gray-600 text-gray-300 hover:text-orange-400 hover:border-orange-500/50"
                      onClick={() => window.open(project.liveUrl, '_blank')}
                    >
                      <Globe className="h-4 w-4 mr-2" />
                      View Live Site
                    </Button>
                  )}
                </div>
              </div>

              {/* Project Stats */}
              <div className="md:col-span-2 grid grid-cols-2 gap-4">
                <div className="bg-[#18181f]/30 rounded-lg p-4 border border-[#25252f]/30">
                  <div className="flex items-center space-x-2 mb-2">
                    <DollarSign className="h-4 w-4 text-emerald-400" />
                    <span className="text-sm text-purple-200/60">Budget</span>
                  </div>
                  <span className="text-2xl font-bold text-purple-50">{project.budget}</span>
            </div>
            
            <div className="bg-[#18181f]/30 rounded-lg p-4 border border-[#25252f]/30">
              <div className="flex items-center space-x-2 mb-2">
                    <Activity className="h-4 w-4 text-blue-400" />
                <span className="text-sm text-purple-200/60">Progress</span>
              </div>
                <span className="text-2xl font-bold text-purple-50">{project.progress}%</span>
            </div>
            
            <div className="bg-[#18181f]/30 rounded-lg p-4 border border-[#25252f]/30">
              <div className="flex items-center space-x-2 mb-2">
                    <FileText className="h-4 w-4 text-orange-400" />
                    <span className="text-sm text-purple-200/60">Tasks</span>
              </div>
                  <span className="text-2xl font-bold text-purple-50">{project.tasks.length}</span>
            </div>
            
            <div className="bg-[#18181f]/30 rounded-lg p-4 border border-[#25252f]/30">
              <div className="flex items-center space-x-2 mb-2">
                    <Receipt className="h-4 w-4 text-green-400" />
                    <span className="text-sm text-purple-200/60">Invoices</span>
                  </div>
                  <span className="text-2xl font-bold text-purple-50">{project.invoices.length}</span>
                </div>
              </div>
          </div>
        </CardContent>
      </Card>

        {/* Main Content Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
        {/* Left Sidebar - Preview & Quick Actions */}
        <div className="xl:col-span-1 space-y-6">
          {/* Website Preview */}
          <Card className="border-[#25252f]/50 bg-[#0f0f12]/50 backdrop-blur-sm">
            <CardContent className="p-4">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                    <h3 className="text-sm font-semibold text-purple-50 flex items-center space-x-2">
                    <Globe className="h-4 w-4 text-orange-400" />
                    <span>Live Preview</span>
                  </h3>
                  <Button 
                    size="sm" 
                    className="bg-orange-600 hover:bg-orange-700 text-purple-50"
                    onClick={() => window.open(project.liveUrl, '_blank')}
                  >
                    <ExternalLink className="h-3 w-3 mr-1" />
                    Open
                  </Button>
                </div>
                
                  <div 
                    className="w-full h-48 bg-[#18181f]/30 rounded-lg border border-[#25252f]/50 overflow-hidden cursor-pointer group"
                    onClick={() => window.open(project.liveUrl, '_blank')}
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
                        <div className="w-12 h-12 mx-auto bg-orange-500/20 rounded-full flex items-center justify-center mb-3">
                          <Globe className="h-6 w-6 text-orange-400" />
                        </div>
                        <p className="text-purple-200/60 text-sm text-center font-medium">{project.title}</p>
                        <p className="text-purple-200/40 text-xs text-center mt-1">Click to view live site</p>
                      </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card className="border-[#25252f]/50 bg-[#0f0f12]/50 backdrop-blur-sm">
              <CardContent className="p-4 space-y-3">
                <h3 className="text-sm font-semibold text-purple-50 mb-3">Quick Actions</h3>
                <Button 
                  variant="outline" 
                  size="sm"
                  className="w-full justify-start bg-gray-800/50 border-gray-600 text-gray-300 hover:text-orange-400 hover:border-orange-500/50"
                  onClick={() => window.open(project.repoUrl, '_blank')}
                >
                  <Github className="h-4 w-4 mr-2" />
                  View Repository
                </Button>
                <Button 
                  variant="outline" 
                  size="sm"
                  className="w-full justify-start bg-gray-800/50 border-gray-600 text-gray-300 hover:text-orange-400 hover:border-orange-500/50"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Add Task
                </Button>
                <Button 
                  variant="outline" 
                  size="sm"
                  className="w-full justify-start bg-gray-800/50 border-gray-600 text-gray-300 hover:text-orange-400 hover:border-orange-500/50"
                >
                  <FolderOpen className="h-4 w-4 mr-2" />
                  Upload Files
                </Button>
                <Button 
                  variant="outline" 
                  size="sm"
                  className="w-full justify-start bg-gray-800/50 border-gray-600 text-gray-300 hover:text-orange-400 hover:border-orange-500/50"
                >
                  <Receipt className="h-4 w-4 mr-2" />
                  Create Invoice
                </Button>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Area */}
        <div className="xl:col-span-3 space-y-6">
            {/* Enhanced Tasks Overview */}
          <Card className="border-[#25252f]/50 bg-[#0f0f12]/50 backdrop-blur-sm">
            <CardHeader className="pb-4">
              <div className="flex items-center justify-between">
                <CardTitle className="text-purple-50 flex items-center space-x-2">
                    <FileText className="h-5 w-5 text-orange-400" />
                  <span>Project Tasks</span>
                </CardTitle>
                  <Dialog open={isAddTaskOpen} onOpenChange={setIsAddTaskOpen}>
                    <DialogTrigger asChild>
                      <Button 
                        size="sm"
                        className="bg-orange-600 hover:bg-orange-700 text-purple-50"
                      >
                        <Plus className="h-4 w-4 mr-2" />
                        Add Task
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="bg-gray-900 border-gray-700 text-purple-50 max-w-md">
                      <DialogHeader>
                        <DialogTitle className="text-purple-50">Add New Task</DialogTitle>
                      </DialogHeader>
                      <div className="space-y-4 py-4">
                        <div>
                          <Label className="text-gray-300">Task Title</Label>
                          <Input
                            value={newTask.title}
                            onChange={(e) => setNewTask({...newTask, title: e.target.value})}
                            placeholder="Enter task title..."
                            className="bg-gray-800 border-gray-600 text-gray-200"
                          />
                        </div>
                        
                        <div>
                          <Label className="text-gray-300">Description</Label>
                          <Textarea
                            value={newTask.description}
                            onChange={(e) => setNewTask({...newTask, description: e.target.value})}
                            placeholder="Describe the task..."
                            className="bg-gray-800 border-gray-600 text-gray-200 h-20"
                          />
                        </div>
                        
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <Label className="text-gray-300">Assignee</Label>
                            <Input
                              value={newTask.assignee}
                              onChange={(e) => setNewTask({...newTask, assignee: e.target.value})}
                              placeholder="Who's responsible?"
                              className="bg-gray-800 border-gray-600 text-gray-200"
                            />
                          </div>
                          <div>
                            <Label className="text-gray-300">Priority</Label>
                            <Select value={newTask.priority} onValueChange={(value) => setNewTask({...newTask, priority: value})}>
                              <SelectTrigger className="bg-gray-800 border-gray-600 text-gray-200">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent className="bg-gray-800 border-gray-600">
                                <SelectItem value="low">Low</SelectItem>
                                <SelectItem value="medium">Medium</SelectItem>
                                <SelectItem value="high">High</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                        </div>
                        
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <Label className="text-gray-300">Due Date</Label>
                            <Input
                              type="date"
                              value={newTask.dueDate}
                              onChange={(e) => setNewTask({...newTask, dueDate: e.target.value})}
                              className="bg-gray-800 border-gray-600 text-gray-200"
                            />
                          </div>
                          <div>
                            <Label className="text-gray-300">Reminder (Optional)</Label>
                            <Input
                              type="date"
                              value={newTask.reminder}
                              onChange={(e) => setNewTask({...newTask, reminder: e.target.value})}
                              className="bg-gray-800 border-gray-600 text-gray-200"
                            />
                          </div>
                        </div>
                        
                        <div className="flex justify-end space-x-3 pt-4">
                          <Button 
                            variant="outline"
                            onClick={() => setIsAddTaskOpen(false)}
                            className="bg-gray-800/50 border-gray-600 text-gray-300"
                          >
                            Cancel
                          </Button>
                          <Button 
                            onClick={handleAddTask}
                            disabled={!newTask.title.trim()}
                            className="bg-orange-600 hover:bg-orange-700 text-purple-50"
                          >
                            Add Task
                          </Button>
                        </div>
                </div>
                    </DialogContent>
                  </Dialog>
              </div>
            </CardHeader>
            <CardContent>
                <div className="space-y-3">
                  {tasks.map((task) => (
                    <div key={task.id} className="p-4 bg-[#18181f]/30 rounded-lg border border-[#25252f]/30 hover:border-orange-500/30 transition-all">
                      <div className="flex items-start justify-between">
                      <div className="flex-1">
                          <div className="flex items-center space-x-3 mb-2">
                        <h4 className="text-purple-50 font-medium">{task.title}</h4>
                            {getTaskStatusBadge(task.status)}
                            <Badge className={`text-xs ${
                              task.priority === 'high' ? 'bg-red-500/20 text-red-400 border-red-500/30' :
                              task.priority === 'medium' ? 'bg-orange-500/20 text-orange-400 border-orange-500/30' :
                              'bg-green-500/20 text-green-400 border-green-500/30'
                            }`}>
                              {task.priority}
                            </Badge>
                          </div>
                          {task.description && (
                            <p className="text-purple-200/60 text-sm mb-3">{task.description}</p>
                          )}
                          <div className="flex items-center space-x-6 text-xs text-purple-300/60">
                            <div className="flex items-center space-x-1">
                              <User className="h-3 w-3" />
                          <span>{task.assignee}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <Calendar className="h-3 w-3" />
                              <span>Due: {new Date(task.dueDate).toLocaleDateString()}</span>
                            </div>
                            {task.reminder && (
                              <div className="flex items-center space-x-1">
                                <Bell className="h-3 w-3" />
                                <span>Reminder: {new Date(task.reminder).toLocaleDateString()}</span>
                              </div>
                            )}
                            {task.files && task.files.length > 0 && (
                              <div className="flex items-center space-x-1">
                                <FileText className="h-3 w-3" />
                                <span>{task.files.length} file(s)</span>
                              </div>
                            )}
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          {task.status !== 'Completed' && (
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleMarkComplete(task.id)}
                              className="text-purple-200/60 hover:text-green-400 hover:bg-green-500/10"
                            >
                              <CheckCircle className="h-4 w-4" />
                            </Button>
                          )}
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleEditTask(task)}
                            className="text-purple-200/60 hover:text-orange-400 hover:bg-orange-500/10"
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handlePreviewTask(task)}
                            className="text-purple-200/60 hover:text-blue-400 hover:bg-blue-500/10"
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

            {/* Edit Task Modal */}
            <Dialog open={isEditTaskOpen} onOpenChange={setIsEditTaskOpen}>
              <DialogContent className="bg-gray-900 border-gray-700 text-purple-50 max-w-md">
                <DialogHeader>
                  <DialogTitle className="text-purple-50">Edit Task</DialogTitle>
                </DialogHeader>
                <div className="space-y-4 py-4">
                  <div>
                    <Label className="text-gray-300">Task Title</Label>
                    <Input
                      value={newTask.title}
                      onChange={(e) => setNewTask({...newTask, title: e.target.value})}
                      placeholder="Enter task title..."
                      className="bg-gray-800 border-gray-600 text-gray-200"
                    />
                  </div>
                  
                  <div>
                    <Label className="text-gray-300">Description</Label>
                    <Textarea
                      value={newTask.description}
                      onChange={(e) => setNewTask({...newTask, description: e.target.value})}
                      placeholder="Describe the task..."
                      className="bg-gray-800 border-gray-600 text-gray-200 h-20"
                    />
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label className="text-gray-300">Assignee</Label>
                      <Input
                        value={newTask.assignee}
                        onChange={(e) => setNewTask({...newTask, assignee: e.target.value})}
                        placeholder="Who's responsible?"
                        className="bg-gray-800 border-gray-600 text-gray-200"
                      />
                    </div>
                    <div>
                      <Label className="text-gray-300">Priority</Label>
                      <Select value={newTask.priority} onValueChange={(value) => setNewTask({...newTask, priority: value})}>
                        <SelectTrigger className="bg-gray-800 border-gray-600 text-gray-200">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent className="bg-gray-800 border-gray-600">
                          <SelectItem value="low">Low</SelectItem>
                          <SelectItem value="medium">Medium</SelectItem>
                          <SelectItem value="high">High</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label className="text-gray-300">Due Date</Label>
                      <Input
                        type="date"
                        value={newTask.dueDate}
                        onChange={(e) => setNewTask({...newTask, dueDate: e.target.value})}
                        className="bg-gray-800 border-gray-600 text-gray-200"
                      />
                    </div>
                    <div>
                      <Label className="text-gray-300">Reminder (Optional)</Label>
                      <Input
                        type="date"
                        value={newTask.reminder}
                        onChange={(e) => setNewTask({...newTask, reminder: e.target.value})}
                        className="bg-gray-800 border-gray-600 text-gray-200"
                      />
                    </div>
                  </div>
                  
                  <div className="flex justify-end space-x-3 pt-4">
                    <Button 
                      variant="outline"
                      onClick={() => setIsEditTaskOpen(false)}
                      className="bg-gray-800/50 border-gray-600 text-gray-300"
                    >
                      Cancel
                    </Button>
                    <Button 
                      onClick={handleSaveEdit}
                      className="bg-orange-600 hover:bg-orange-700 text-purple-50"
                    >
                      Save Changes
                    </Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>

            {/* Task Preview Modal */}
            <Dialog open={isPreviewTaskOpen} onOpenChange={setIsPreviewTaskOpen}>
              <DialogContent className="bg-gray-900 border-gray-700 text-purple-50 max-w-lg">
                <DialogHeader>
                  <DialogTitle className="text-purple-50 flex items-center space-x-2">
                    <FileText className="h-5 w-5 text-orange-400" />
                    <span>Task Details</span>
                  </DialogTitle>
                </DialogHeader>
                {selectedTask && (
                  <div className="space-y-6 py-4">
                    {/* Task Header */}
                    <div>
                      <div className="flex items-center space-x-3 mb-3">
                        <h3 className="text-xl font-semibold text-purple-50">{selectedTask.title}</h3>
                        {getTaskStatusBadge(selectedTask.status)}
                        <Badge className={`text-xs ${
                          selectedTask.priority === 'high' ? 'bg-red-500/20 text-red-400 border-red-500/30' :
                          selectedTask.priority === 'medium' ? 'bg-orange-500/20 text-orange-400 border-orange-500/30' :
                          'bg-green-500/20 text-green-400 border-green-500/30'
                        }`}>
                          {selectedTask.priority}
                        </Badge>
                      </div>
                      {selectedTask.description && (
                        <p className="text-purple-200/80 leading-relaxed">{selectedTask.description}</p>
                      )}
                    </div>

                    {/* Task Details */}
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-3">
                        <div>
                          <p className="text-sm text-purple-200/60">Assignee</p>
                          <p className="text-purple-50 font-medium">{selectedTask.assignee}</p>
                        </div>
                        <div>
                          <p className="text-sm text-purple-200/60">Due Date</p>
                          <p className="text-purple-50 font-medium">{new Date(selectedTask.dueDate).toLocaleDateString()}</p>
                        </div>
                      </div>
                      <div className="space-y-3">
                        <div>
                          <p className="text-sm text-purple-200/60">Priority</p>
                          <p className="text-purple-50 font-medium capitalize">{selectedTask.priority}</p>
                        </div>
                        {selectedTask.reminder && (
                          <div>
                            <p className="text-sm text-purple-200/60">Reminder</p>
                            <p className="text-purple-50 font-medium">{new Date(selectedTask.reminder).toLocaleDateString()}</p>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Status Change */}
                    <div>
                      <Label className="text-gray-300">Change Status</Label>
                      <Select value={selectedTask.status} onValueChange={handleStatusChange}>
                        <SelectTrigger className="bg-gray-800 border-gray-600 text-gray-200">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent className="bg-gray-800 border-gray-600">
                          <SelectItem value="Pending">Pending</SelectItem>
                          <SelectItem value="In Progress">In Progress</SelectItem>
                          <SelectItem value="Completed">Completed</SelectItem>
                          <SelectItem value="Blocked">Blocked</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    {/* Files */}
                    {selectedTask.files && selectedTask.files.length > 0 && (
                      <div>
                        <Label className="text-gray-300">Attached Files</Label>
                        <div className="space-y-2 mt-2">
                          {selectedTask.files.map((file: string, index: number) => (
                            <div key={index} className="flex items-center space-x-2 p-2 bg-gray-800/50 rounded-lg">
                              <FileText className="h-4 w-4 text-orange-400" />
                              <span className="text-purple-50 text-sm">{file}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="flex justify-end space-x-3 pt-4">
                      <Button 
                        variant="outline"
                        onClick={() => setIsPreviewTaskOpen(false)}
                        className="bg-gray-800/50 border-gray-600 text-gray-300"
                      >
                        Close
                      </Button>
                      <Button 
                        onClick={() => handleEditTask(selectedTask)}
                        className="bg-orange-600 hover:bg-orange-700 text-purple-50"
                      >
                        <Edit className="h-4 w-4 mr-2" />
                        Edit Task
                      </Button>
                    </div>
                  </div>
                )}
              </DialogContent>
            </Dialog>

            {/* Enhanced Project Files - Full Width */}
            <Card className="border-[#25252f]/50 bg-[#0f0f12]/50 backdrop-blur-sm">
              <CardHeader>
                <div className="flex items-center justify-between">
                <CardTitle className="text-purple-50 flex items-center space-x-2">
                    <FolderOpen className="h-5 w-5 text-orange-400" />
                    <span>Project Files & Assets</span>
                </CardTitle>
                  <div className="flex items-center space-x-3">
                    <Badge className="bg-orange-500/20 text-orange-400 border-orange-500/30">
                      {project.files.length} files
                    </Badge>
                    <div className="relative">
                      <input
                        type="file"
                        multiple
                        className="absolute inset-0 opacity-0 cursor-pointer"
                        accept="*/*"
                      />
                      <Button
                        size="sm"
                        className="bg-orange-600 hover:bg-orange-700 text-purple-50"
                      >
                        <Upload className="h-4 w-4 mr-2" />
                        Upload Files
                      </Button>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                {/* File Categories */}
                <div className="mb-6">
                  <div className="flex items-center space-x-4 text-sm">
                    <span className="text-purple-200/60">Categories:</span>
                    <div className="flex items-center space-x-2">
                      <Badge variant="outline" className="bg-blue-500/10 text-blue-400 border-blue-500/30 text-xs">
                        Brand ({project.files.filter(f => f.type === 'Brand').length})
                      </Badge>
                      <Badge variant="outline" className="bg-green-500/10 text-green-400 border-green-500/30 text-xs">
                        Design ({project.files.filter(f => f.type === 'Design').length})
                      </Badge>
                      <Badge variant="outline" className="bg-purple-500/10 text-purple-400 border-purple-500/30 text-xs">
                        Documentation ({project.files.filter(f => f.type === 'Documentation').length})
                      </Badge>
                      <Badge variant="outline" className="bg-orange-500/10 text-orange-400 border-orange-500/30 text-xs">
                        Assets ({project.files.filter(f => f.type === 'Assets').length})
                      </Badge>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {project.files.map((file) => (
                    <Card key={file.id} className="border-[#25252f]/50 bg-[#18181f]/30 hover:bg-[#18181f]/50 transition-all group">
                      <CardContent className="p-4">
                        <div className="flex items-start space-x-3">
                          <div className={`p-2 rounded-lg ${
                            file.type === 'Brand' ? 'bg-blue-500/20' :
                            file.type === 'Design' ? 'bg-green-500/20' :
                            file.type === 'Documentation' ? 'bg-purple-500/20' :
                            'bg-orange-500/20'
                          }`}>
                            <FileText className={`h-5 w-5 ${
                              file.type === 'Brand' ? 'text-blue-400' :
                              file.type === 'Design' ? 'text-green-400' :
                              file.type === 'Documentation' ? 'text-purple-400' :
                              'text-orange-400'
                            }`} />
                          </div>
                          <div className="flex-1 min-w-0">
                            <h4 className="text-purple-50 font-medium text-sm mb-1 truncate">{file.name}</h4>
                            <div className="space-y-1">
                              <Badge className={`text-xs ${
                                file.type === 'Brand' ? 'bg-blue-500/10 text-blue-400 border-blue-500/30' :
                                file.type === 'Design' ? 'bg-green-500/10 text-green-400 border-green-500/30' :
                                file.type === 'Documentation' ? 'bg-purple-500/10 text-purple-400 border-purple-500/30' :
                                'bg-orange-500/10 text-orange-400 border-orange-500/30'
                              }`}>
                                {file.type}
                              </Badge>
                              <div className="flex items-center space-x-2 text-xs text-purple-300/60">
                                <span>{file.size}</span>
                                <span>•</span>
                                <span>{new Date(file.uploadDate).toLocaleDateString()}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex items-center space-x-2 mt-3 opacity-0 group-hover:opacity-100 transition-opacity">
                          <Button
                            variant="ghost"
                            size="sm"
                            className="flex-1 text-purple-200/60 hover:text-orange-400 hover:bg-orange-500/10"
                          >
                            <Download className="h-3 w-3 mr-1" />
                            Download
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="flex-1 text-purple-200/60 hover:text-blue-400 hover:bg-blue-500/10"
                          >
                            <Eye className="h-3 w-3 mr-1" />
                            Preview
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="text-purple-200/60 hover:text-red-400 hover:bg-red-500/10 p-2"
                          >
                            <Trash2 className="h-3 w-3" />
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Enhanced Project Invoices - Full Width */}
            <Card className="border-[#25252f]/50 bg-[#0f0f12]/50 backdrop-blur-sm">
              <CardHeader>
                <div className="flex items-center justify-between">
                <CardTitle className="text-purple-50 flex items-center space-x-2">
                    <Receipt className="h-5 w-5 text-orange-400" />
                    <span>Project Invoice Schedule</span>
                </CardTitle>
                  <div className="flex items-center space-x-3">
                    <Badge className="bg-green-500/20 text-green-400 border-green-500/30">
                      {project.invoices.length} invoices
                    </Badge>
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button
                          size="sm"
                          className="bg-green-600 hover:bg-green-700 text-purple-50"
                        >
                          <Plus className="h-4 w-4 mr-2" />
                          Create Invoice
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="bg-gray-900 border-gray-700 text-purple-50 max-w-2xl">
                        <DialogHeader>
                          <DialogTitle className="text-purple-50">Create Project Invoice</DialogTitle>
                        </DialogHeader>
                        <div className="space-y-6 py-4">
                          {/* Invoice Type Selection */}
                          <div>
                            <Label className="text-gray-300">Invoice Type</Label>
                            <Select defaultValue="single">
                              <SelectTrigger className="bg-gray-800 border-gray-600 text-gray-200">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent className="bg-gray-800 border-gray-600">
                                <SelectItem value="single">Single Invoice</SelectItem>
                                <SelectItem value="split">Split Invoice Plan</SelectItem>
                                <SelectItem value="milestone">Milestone-based</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>

                          {/* Split Invoice Example */}
                          <div className="bg-blue-500/5 border border-blue-500/20 rounded-lg p-4">
                            <h4 className="text-blue-400 font-medium mb-2">Split Invoice Example</h4>
                            <p className="text-purple-200/60 text-sm mb-3">
                              Example: $5,000 project → 5 invoices of $1,000 each, due on the 1st of each month for 5 months
                            </p>
                            <div className="grid grid-cols-3 gap-3">
                              <Button variant="outline" size="sm" className="bg-gray-800/50 border-gray-600 text-gray-300 hover:text-blue-400">
                                50% / 50% Split
                              </Button>
                              <Button variant="outline" size="sm" className="bg-gray-800/50 border-gray-600 text-gray-300 hover:text-blue-400">
                                30% / 40% / 30%
                              </Button>
                              <Button variant="outline" size="sm" className="bg-gray-800/50 border-gray-600 text-gray-300 hover:text-blue-400">
                                5 Monthly Payments
                              </Button>
                            </div>
                          </div>

                          {/* Invoice Details */}
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <Label className="text-gray-300">Invoice Amount</Label>
                              <div className="relative">
                                <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-500" />
                                <Input
                                  type="number"
                                  placeholder="5000"
                                  className="pl-10 bg-gray-800 border-gray-600 text-gray-200"
                                />
                              </div>
                            </div>
                            <div>
                              <Label className="text-gray-300">Due Date</Label>
                              <Input
                                type="date"
                                className="bg-gray-800 border-gray-600 text-gray-200"
                              />
                            </div>
                          </div>

                          <div>
                            <Label className="text-gray-300">Description</Label>
                            <Textarea
                              placeholder="Invoice description..."
                              className="bg-gray-800 border-gray-600 text-gray-200 h-20"
                            />
                          </div>

                          <div className="flex justify-end space-x-3">
                            <Button variant="outline" className="bg-gray-800/50 border-gray-600 text-gray-300">
                              Cancel
                            </Button>
                            <Button className="bg-green-600 hover:bg-green-700 text-purple-50">
                              Create Invoice
                            </Button>
                          </div>
                        </div>
                      </DialogContent>
                    </Dialog>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                {/* Invoice Summary Stats */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                  <div className="bg-[#18181f]/30 rounded-lg p-4 text-center border border-[#25252f]/30">
                    <div className="text-sm text-purple-200/60 mb-1">Total Value</div>
                    <div className="text-xl font-bold text-purple-50">
                      ${project.invoices.reduce((sum, inv) => sum + inv.amount, 0).toLocaleString()}
                    </div>
                  </div>
                  <div className="bg-[#18181f]/30 rounded-lg p-4 text-center border border-[#25252f]/30">
                    <div className="text-sm text-purple-200/60 mb-1">Paid</div>
                    <div className="text-xl font-bold text-emerald-400">
                      ${project.invoices.filter(inv => inv.status === 'Paid').reduce((sum, inv) => sum + inv.amount, 0).toLocaleString()}
                    </div>
                  </div>
                  <div className="bg-[#18181f]/30 rounded-lg p-4 text-center border border-[#25252f]/30">
                    <div className="text-sm text-purple-200/60 mb-1">Pending</div>
                    <div className="text-xl font-bold text-yellow-400">
                      ${project.invoices.filter(inv => inv.status !== 'Paid').reduce((sum, inv) => sum + inv.amount, 0).toLocaleString()}
                    </div>
                      </div>
                  <div className="bg-[#18181f]/30 rounded-lg p-4 text-center border border-[#25252f]/30">
                    <div className="text-sm text-purple-200/60 mb-1">Progress</div>
                    <div className="text-xl font-bold text-blue-400">
                      {Math.round((project.invoices.filter(inv => inv.status === 'Paid').reduce((sum, inv) => sum + inv.amount, 0) / project.invoices.reduce((sum, inv) => sum + inv.amount, 0)) * 100)}%
                    </div>
                  </div>
                </div>
                
                {/* Invoice Timeline */}
                <div className="space-y-4">
                  <h4 className="text-lg font-medium text-purple-50">Payment Timeline</h4>
                  <div className="space-y-3">
                    {project.invoices.map((invoice, index) => (
                      <Card key={invoice.id} className="border-[#25252f]/50 bg-[#18181f]/30 hover:bg-[#18181f]/50 transition-all group">
                        <CardContent className="p-4">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-4">
                              <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-orange-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
                                {index + 1}
                              </div>
                              <div className="flex-1">
                                <div className="flex items-center space-x-3 mb-2">
                                  <h4 className="text-purple-50 font-medium">{invoice.number}</h4>
                                  {getInvoiceStatusBadge(invoice.status)}
                                </div>
                                <p className="text-purple-200/60 text-sm mb-2">{invoice.description}</p>
                                <div className="flex items-center space-x-6 text-xs text-purple-300/60">
                                  <div className="flex items-center space-x-1">
                                    <Calendar className="h-3 w-3" />
                                    <span>Due: {new Date(invoice.dueDate).toLocaleDateString()}</span>
                                  </div>
                                  <div className="flex items-center space-x-1">
                                    <DollarSign className="h-3 w-3" />
                                    <span className="font-medium text-purple-50">${invoice.amount.toLocaleString()}</span>
                                  </div>
                                  <div className="flex items-center space-x-1">
                                    <FileText className="h-3 w-3" />
                                    <span>{invoice.items.length} line items</span>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Button
                                variant="ghost"
                                size="sm"
                                className="text-purple-200/60 hover:text-orange-400 hover:bg-orange-500/10"
                              >
                                <Eye className="h-4 w-4" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="sm"
                                className="text-purple-200/60 hover:text-blue-400 hover:bg-blue-500/10"
                              >
                                <Edit className="h-4 w-4" />
                              </Button>
                              {invoice.status !== 'Paid' && (
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  className="text-purple-200/60 hover:text-green-400 hover:bg-green-500/10"
                                >
                                  <CheckCircle className="h-4 w-4" />
                                </Button>
                              )}
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}