"use client"

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  CheckCircle2,
  Circle,
  Plus,
  Clock,
  Target,
  AlertCircle,
  Trash2,
  Calendar,
  X,
  FileText,
  Bell,
  Building2,
  FolderOpen,
  ChevronRight,
  CalendarDays,
  Star,
  Filter
} from "lucide-react";
import { Task } from "@/types/admin";

// Mock data for clients and their projects
const mockClientsWithProjects = [
  {
    id: 1,
    name: "Acme Corporation",
    projects: [
      { id: 1, title: "Corporate Website Redesign" },
      { id: 2, title: "E-commerce Platform" },
      { id: 3, title: "Mobile App Development" }
    ]
  },
  {
    id: 2,
    name: "Global Innovations", 
    projects: [
      { id: 4, title: "Manufacturing Portal" },
      { id: 5, title: "Inventory Management System" }
    ]
  },
  {
    id: 3,
    name: "Digital Dynamics",
    projects: [
      { id: 6, title: "Marketing Website" },
      { id: 7, title: "Customer Portal" }
    ]
  },
  {
    id: 4,
    name: "StartupX",
    projects: [
      { id: 8, title: "MVP Development" },
      { id: 9, title: "Landing Page" },
      { id: 10, title: "Admin Dashboard" }
    ]
  }
];

export function TaskTracker() {
  const [tasks, setTasks] = useState<Task[]>([
    {
      id: '1',
      title: 'Review client proposal for Q1 2025',
      description: 'Need to review the detailed project proposal and provide feedback on timeline and budget',
      completed: false,
      clientId: 1,
      clientName: 'Acme Corporation',
      projectId: 1,
      projectTitle: 'Corporate Website Redesign',
      priority: 'high',
      dueDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000), // 2 days from now
      createdAt: new Date(),
    },
    {
      id: '2',
      title: 'Update design mockups',
      description: 'Client requested changes to the homepage layout and color scheme',
      completed: false,
      clientId: 2,
      clientName: 'Global Innovations',
      projectId: 4,
      projectTitle: 'Manufacturing Portal',
      priority: 'medium',
      dueDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000), // 5 days from now
      createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
    },
    {
      id: '3',
      title: 'Deploy staging environment',
      completed: true,
      clientId: 3,
      clientName: 'Digital Dynamics',
      projectId: 6,
      projectTitle: 'Marketing Website',
      priority: 'low',
      createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000), // 1 day ago
      completedAt: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
    }
  ]);
  
  const [isAddTaskOpen, setIsAddTaskOpen] = useState(false);
  const [selectedClientId, setSelectedClientId] = useState<number | null>(null);
  const [newTask, setNewTask] = useState({
    title: '',
    description: '',
    clientId: 0,
    projectId: 0,
    priority: 'medium' as 'low' | 'medium' | 'high',
    dueDate: ''
  });

  const selectedClient = mockClientsWithProjects.find(c => c.id === selectedClientId);
  const availableProjects = selectedClient?.projects || [];

  const addTask = () => {
    if (newTask.title.trim() && newTask.clientId && newTask.projectId) {
      const client = mockClientsWithProjects.find(c => c.id === newTask.clientId);
      const project = client?.projects.find(p => p.id === newTask.projectId);
      
      if (client && project) {
        const task: Task = {
          id: Date.now().toString(),
          title: newTask.title,
          description: newTask.description || undefined,
          completed: false,
          clientId: newTask.clientId,
          clientName: client.name,
          projectId: newTask.projectId,
          projectTitle: project.title,
          priority: newTask.priority,
          dueDate: newTask.dueDate ? new Date(newTask.dueDate) : undefined,
          createdAt: new Date()
        };
        
        setTasks([task, ...tasks]);
        setNewTask({ title: '', description: '', clientId: 0, projectId: 0, priority: 'medium', dueDate: '' });
        setSelectedClientId(null);
        setIsAddTaskOpen(false);
      }
    }
  };

  const toggleTask = (id: string) => {
    setTasks(tasks.map(task => 
      task.id === id ? { 
        ...task, 
        completed: !task.completed,
        completedAt: !task.completed ? new Date() : undefined
      } : task
    ));
  };

  const deleteTask = (id: string) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-500/10 text-red-400 border-red-500/20';
      case 'medium': return 'bg-orange-500/10 text-orange-400 border-orange-500/20';
      case 'low': return 'bg-green-500/10 text-green-400 border-green-500/20';
      default: return 'bg-purple-200/10 text-purple-200/60 border-purple-200/20';
    }
  };

  const getTasksByStatus = () => {
    const upcoming = tasks.filter(t => !t.completed && t.dueDate && new Date(t.dueDate) > new Date());
    const overdue = tasks.filter(t => !t.completed && t.dueDate && new Date(t.dueDate) <= new Date());
    const noDueDate = tasks.filter(t => !t.completed && !t.dueDate);
    const completed = tasks.filter(t => t.completed);
    
    return { upcoming, overdue, noDueDate, completed };
  };

  const { upcoming, overdue, noDueDate, completed } = getTasksByStatus();
  const activeTasks = upcoming.length + overdue.length + noDueDate.length;

  const formatDueDate = (date: Date) => {
    const now = new Date();
    const diffTime = date.getTime() - now.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays < 0) return `${Math.abs(diffDays)} days overdue`;
    if (diffDays === 0) return 'Due today';
    if (diffDays === 1) return 'Due tomorrow';
    return `Due in ${diffDays} days`;
  };

  const TaskItem = ({ task, isOverdue = false }: { task: Task; isOverdue?: boolean }) => (
    <div className={`group transition-all hover:bg-gray-800/20 rounded-lg border-l border ${
      isOverdue ? 'border-l-red-500 border-red-900/20' : 
      task.priority === 'high' ? 'border-l-red-400 border-red-900/10' :
      task.priority === 'medium' ? 'border-l-orange-400 border-orange-900/10' :
      'border-l-green-400 border-green-900/10'
    } border-gray-700/20`}>
      <div className="p-2.5">
        <div className="flex items-start space-x-2">
          <button
            onClick={() => toggleTask(task.id)}
            className="flex-shrink-0 mt-0.5 p-0.5 rounded-full hover:bg-gray-800/50"
          >
            {task.completed ? (
              <CheckCircle2 className="h-3.5 w-3.5 text-green-500" />
            ) : (
              <Circle className={`h-3.5 w-3.5 transition-colors ${
                isOverdue ? 'text-red-400 hover:text-red-300' : 
                'text-purple-400 hover:text-purple-300'
              }`} />
            )}
          </button>
          
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <h4 className={`font-medium text-sm leading-tight ${
                  task.completed ? 'text-purple-200/60 line-through' : 'text-purple-50'
                }`}>
                  {task.title}
                </h4>
                {task.description && (
                  <p className="text-xs text-purple-200/50 mt-0.5 line-clamp-1">
                    {task.description}
                  </p>
                )}
              </div>
              
              <button
                onClick={() => deleteTask(task.id)}
                className="opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-red-900/20 rounded text-purple-200/40 hover:text-red-400"
              >
                <Trash2 className="h-3 w-3" />
              </button>
            </div>
            
            <div className="flex items-center justify-between mt-1.5">
              <div className="flex items-center space-x-1.5 text-xs text-purple-200/60">
                <span className="flex items-center space-x-1">
                  <Building2 className="h-2.5 w-2.5 text-blue-400" />
                  <span>{task.clientName}</span>
                </span>
                <span className="text-purple-200/30">·</span>
                <span className="flex items-center space-x-1">
                  <FolderOpen className="h-2.5 w-2.5 text-orange-400" />
                  <span>{task.projectTitle}</span>
                </span>
              </div>
              
              <div className="flex items-center space-x-1">
                <div className={`w-1.5 h-1.5 rounded-full ${
                  task.priority === 'high' ? 'bg-red-500' :
                  task.priority === 'medium' ? 'bg-orange-500' : 'bg-green-500'
                }`}></div>
                {task.dueDate && (
                  <span className={`text-xs flex items-center space-x-0.5 ${
                    isOverdue ? 'text-red-400' : 'text-purple-200/60'
                  }`}>
                    <Clock className="h-2.5 w-2.5" />
                    <span>{formatDueDate(task.dueDate)}</span>
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <Card className="bg-gray-800/40 border-gray-700/60 backdrop-blur-sm shadow-lg">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-br from-orange-500 to-pink-500 rounded-lg flex items-center justify-center shadow-md shadow-orange-500/20">
              <Target className="h-4 w-4 text-purple-50" />
            </div>
            <div>
              <CardTitle className="text-lg text-purple-50">Task Management</CardTitle>
              <div className="flex items-center space-x-2 text-xs text-purple-200/60 mt-0.5">
                <span className="flex items-center space-x-1">
                  <div className="w-1.5 h-1.5 bg-orange-500 rounded-full"></div>
                  <span>{activeTasks} active</span>
                </span>
                {overdue.length > 0 && (
                  <>
                    <span className="text-purple-200/30">·</span>
                    <span className="flex items-center space-x-1 text-red-400">
                      <div className="w-1.5 h-1.5 bg-red-500 rounded-full"></div>
                      <span>{overdue.length} overdue</span>
                    </span>
                  </>
                )}
                <span className="text-purple-200/30">·</span>
                <span className="flex items-center space-x-1">
                  <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
                  <span>{completed.length} completed</span>
                </span>
              </div>
            </div>
          </div>
          
          <Dialog open={isAddTaskOpen} onOpenChange={setIsAddTaskOpen}>
            <DialogTrigger asChild>
              <Button className="bg-orange-600 hover:bg-orange-700 text-purple-50 shadow-md" size="sm">
                <Plus className="h-3.5 w-3.5 mr-1.5" />
                Add Task
              </Button>
            </DialogTrigger>
            <DialogContent className="bg-gray-900 border-gray-700 text-purple-50 max-w-2xl">
              <DialogHeader>
                <DialogTitle className="text-xl text-purple-50 flex items-center">
                  <Star className="h-5 w-5 mr-2 text-orange-400" />
                  Create New Task
                </DialogTitle>
              </DialogHeader>
              
              <div className="grid gap-6 py-6">
                <div className="grid grid-cols-1 gap-4">
                  <div>
                    <Label className="text-sm font-medium text-gray-300 mb-2 block">
                      Task Title *
                    </Label>
                    <Input
                      value={newTask.title}
                      onChange={(e) => setNewTask({...newTask, title: e.target.value})}
                      placeholder="What needs to be done?"
                      className="bg-gray-800/50 border-gray-600/50 text-gray-200 focus:border-orange-500/50 h-10"
                    />
                  </div>
                  
                  <div>
                    <Label className="text-sm font-medium text-gray-300 mb-2 block">
                      Description
                    </Label>
                    <Textarea
                      value={newTask.description}
                      onChange={(e) => setNewTask({...newTask, description: e.target.value})}
                      placeholder="Add any additional details or context..."
                      className="bg-gray-800/50 border-gray-600/50 text-gray-200 focus:border-orange-500/50 min-h-[80px]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="text-sm font-medium text-gray-300 mb-2 block">
                      Client *
                    </Label>
                    <Select 
                      value={newTask.clientId.toString()} 
                      onValueChange={(value) => {
                        const clientId = parseInt(value);
                        setNewTask({...newTask, clientId, projectId: 0});
                        setSelectedClientId(clientId);
                      }}
                    >
                      <SelectTrigger className="bg-gray-800/50 border-gray-600/50 text-gray-200 focus:border-orange-500/50 h-10">
                        <SelectValue placeholder="Select client" />
                      </SelectTrigger>
                      <SelectContent className="bg-gray-800 border-gray-600">
                        {mockClientsWithProjects.map(client => (
                          <SelectItem key={client.id} value={client.id.toString()}>
                            {client.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div>
                    <Label className="text-sm font-medium text-gray-300 mb-2 block">
                      Project *
                    </Label>
                    <Select 
                      value={newTask.projectId.toString()} 
                      onValueChange={(value) => setNewTask({...newTask, projectId: parseInt(value)})}
                      disabled={!selectedClientId}
                    >
                      <SelectTrigger className="bg-gray-800/50 border-gray-600/50 text-gray-200 focus:border-orange-500/50 h-10">
                        <SelectValue placeholder="Select project" />
                      </SelectTrigger>
                      <SelectContent className="bg-gray-800 border-gray-600">
                        {availableProjects.map(project => (
                          <SelectItem key={project.id} value={project.id.toString()}>
                            {project.title}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="text-sm font-medium text-gray-300 mb-2 block">
                      Priority
                    </Label>
                    <Select 
                      value={newTask.priority} 
                      onValueChange={(value: 'low' | 'medium' | 'high') => setNewTask({...newTask, priority: value})}
                    >
                      <SelectTrigger className="bg-gray-800/50 border-gray-600/50 text-gray-200 focus:border-orange-500/50 h-10">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="bg-gray-800 border-gray-600">
                        <SelectItem value="low">
                          <div className="flex items-center space-x-2">
                            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                            <span>Low Priority</span>
                          </div>
                        </SelectItem>
                        <SelectItem value="medium">
                          <div className="flex items-center space-x-2">
                            <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                            <span>Medium Priority</span>
                          </div>
                        </SelectItem>
                        <SelectItem value="high">
                          <div className="flex items-center space-x-2">
                            <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                            <span>High Priority</span>
                          </div>
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div>
                    <Label className="text-sm font-medium text-gray-300 mb-2 block">
                      Due Date
                    </Label>
                    <Input
                      type="date"
                      value={newTask.dueDate}
                      onChange={(e) => setNewTask({...newTask, dueDate: e.target.value})}
                      className="bg-gray-800/50 border-gray-600/50 text-gray-200 focus:border-orange-500/50 h-10"
                    />
                  </div>
                </div>
              </div>
              
              <DialogFooter className="flex justify-end space-x-3">
                <Button 
                  variant="outline"
                  onClick={() => setIsAddTaskOpen(false)}
                  className="bg-gray-800/50 border-gray-600 text-gray-300 hover:text-orange-400 hover:border-orange-500/50"
                >
                  Cancel
                </Button>
                <Button 
                  onClick={addTask}
                  disabled={!newTask.title.trim() || !newTask.clientId || !newTask.projectId}
                  className="bg-orange-600 hover:bg-orange-700 text-purple-50 shadow-lg"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Create Task
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </CardHeader>

      <CardContent className="pt-0 pb-4 space-y-2.5">
        {/* Overdue Tasks */}
        {overdue.length > 0 && (
          <div>
            <div className="flex items-center space-x-1.5 mb-1.5 px-0.5">
              <AlertCircle className="h-3 w-3 text-red-400" />
              <span className="text-xs font-medium text-red-400">Overdue</span>
              <span className="text-xs text-red-400/60">({overdue.length})</span>
            </div>
            <div className="space-y-1">
              {overdue.map((task) => (
                <TaskItem key={task.id} task={task} isOverdue={true} />
              ))}
            </div>
          </div>
        )}
        
        {/* Upcoming Tasks */}
        {upcoming.length > 0 && (
          <div>
            <div className="flex items-center space-x-1.5 mb-1.5 px-0.5">
              <CalendarDays className="h-3 w-3 text-orange-400" />
              <span className="text-xs font-medium text-purple-50">Upcoming</span>
              <span className="text-xs text-purple-200/60">({upcoming.length})</span>
            </div>
            <div className="space-y-1">
              {upcoming.map((task) => (
                <TaskItem key={task.id} task={task} />
              ))}
            </div>
          </div>
        )}
        
        {/* Tasks without due date */}
        {noDueDate.length > 0 && (
          <div>
            <div className="flex items-center space-x-1.5 mb-1.5 px-0.5">
              <FileText className="h-3 w-3 text-blue-400" />
              <span className="text-xs font-medium text-purple-50">Other</span>
              <span className="text-xs text-purple-200/60">({noDueDate.length})</span>
            </div>
            <div className="space-y-1">
              {noDueDate.map((task) => (
                <TaskItem key={task.id} task={task} />
              ))}
            </div>
          </div>
        )}
        
        {activeTasks === 0 && (
          <div className="text-center py-4">
            <div className="w-8 h-8 bg-gradient-to-br from-orange-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-1.5">
              <Target className="h-4 w-4 text-purple-50" />
            </div>
            <p className="text-sm text-purple-50 mb-0.5">All caught up!</p>
            <p className="text-xs text-purple-200/60 mb-2">No active tasks at the moment.</p>
            <Button 
              onClick={() => setIsAddTaskOpen(true)}
              className="bg-orange-600 hover:bg-orange-700 text-purple-50"
              size="sm"
            >
              <Plus className="h-3.5 w-3.5 mr-1.5" />
              Add Task
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}