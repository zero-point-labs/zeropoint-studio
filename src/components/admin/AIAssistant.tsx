"use client"

import React, { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Send, 
  Paperclip, 
  MessageSquare, 
  Plus, 
  Bot, 
  User,
  FileText,
  Image as ImageIcon,
  File,
  X,
  Sparkles,
  Code,
  Lightbulb,
  Palette,
  TrendingUp,
  Search,
  MoreHorizontal,
  Star,
  Copy,
  ThumbsUp,
  ThumbsDown,
  RefreshCw,
  Download,
  Share2,
  Zap,
  Brain,
  Rocket,
  Target
} from "lucide-react";

interface Message {
  id: string;
  content: string;
  role: 'user' | 'assistant';
  timestamp: Date;
  attachments?: Array<{
    name: string;
    type: string;
    size: number;
    url?: string;
  }>;
}

interface Conversation {
  id: string;
  title: string;
  lastMessage: string;
  timestamp: Date;
  messageCount: number;
  messages: Message[];
  icon?: React.ReactNode;
}

const suggestedPrompts = [
  {
    icon: <Code className="h-5 w-5" />,
    title: "Code Review",
    description: "Analyze and improve your code quality",
    prompt: "Can you review this code and suggest improvements?"
  },
  {
    icon: <Lightbulb className="h-5 w-5" />,
    title: "Brainstorm Ideas",
    description: "Generate creative solutions and concepts",
    prompt: "Help me brainstorm ideas for..."
  },
  {
    icon: <Palette className="h-5 w-5" />,
    title: "Design Feedback",
    description: "Get UI/UX suggestions and improvements",
    prompt: "What do you think about this design?"
  },
  {
    icon: <TrendingUp className="h-5 w-5" />,
    title: "Marketing Strategy",
    description: "Develop effective marketing campaigns",
    prompt: "Help me create a marketing strategy for..."
  }
];

const capabilities = [
  { icon: <Brain className="h-4 w-4" />, text: "Advanced reasoning" },
  { icon: <Zap className="h-4 w-4" />, text: "Lightning fast responses" },
  { icon: <Target className="h-4 w-4" />, text: "Precise solutions" },
  { icon: <Rocket className="h-4 w-4" />, text: "Creative thinking" }
];

export function AIAssistant() {
  const [conversations, setConversations] = useState<Conversation[]>([
    {
      id: '1',
      title: 'Marketing Strategy Discussion',
      lastMessage: 'Great insights on the Q4 campaign approach...',
      timestamp: new Date(Date.now() - 1000 * 60 * 30),
      messageCount: 12,
      messages: [
        {
          id: 'm1',
          content: 'I need help with our Q4 marketing strategy.',
          role: 'user',
          timestamp: new Date(Date.now() - 1000 * 60 * 35)
        },
        {
          id: 'm2',
          content: 'I\'d be happy to help you develop a comprehensive Q4 marketing strategy. Let\'s start by understanding your key objectives:\n\n1. **Target Audience**: Who are your primary customers for Q4?\n2. **Budget Allocation**: What\'s your marketing budget?\n3. **Key Products/Services**: What are you promoting?\n4. **Competition**: What are your competitors doing?\n\nBased on current trends, here are some initial recommendations:\n\n• **Holiday Campaigns**: Q4 includes major shopping events\n• **Social Media Push**: Increase engagement before year-end\n• **Email Marketing**: Re-engage dormant customers\n• **Content Strategy**: Create seasonal, relevant content',
          role: 'assistant',
          timestamp: new Date(Date.now() - 1000 * 60 * 30)
        }
      ],
      icon: <TrendingUp className="h-4 w-4" />
    },
    {
      id: '2', 
      title: 'Code Review Session',
      lastMessage: 'The implementation looks solid. Consider...',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2),
      messageCount: 8,
      messages: [
        {
          id: 'm3',
          content: 'Can you review my React component for performance?',
          role: 'user',
          timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2.5)
        },
        {
          id: 'm4',
          content: 'I\'ll analyze your React component for performance improvements. Here are my findings:\n\n**Performance Issues Identified:**\n\n1. **Unnecessary Re-renders**: Use `React.memo()` for child components\n2. **Heavy Computations**: Move calculations to `useMemo()`\n3. **Event Handlers**: Wrap in `useCallback()` to prevent recreation\n\n```javascript\n// Optimized version\nconst MyComponent = React.memo(({ data }) => {\n  const processedData = useMemo(() => \n    expensiveOperation(data), [data]\n  );\n  \n  return <div>{processedData}</div>;\n});\n```\n\nWould you like me to review specific parts in more detail?',
          role: 'assistant',
          timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2)
        }
      ],
      icon: <Code className="h-4 w-4" />
    },
    {
      id: '3',
      title: 'Project Planning',
      lastMessage: 'Let me break down the timeline for you...',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24),
      messageCount: 15,
      messages: [
        {
          id: 'm5',
          content: 'Help me plan a new SaaS product launch.',
          role: 'user',
          timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24.5)
        },
        {
          id: 'm6',
          content: 'Let\'s create a comprehensive SaaS product launch plan. Here\'s a structured timeline:\n\n**Phase 1: Pre-Launch (Weeks 1-4)**\n• Market research and validation\n• MVP development completion\n• Beta testing program setup\n• Landing page creation\n\n**Phase 2: Soft Launch (Weeks 5-6)**\n• Limited release to beta users\n• Gather feedback and iterate\n• Refine pricing strategy\n• Prepare marketing materials\n\n**Phase 3: Public Launch (Week 7)**\n• Product Hunt launch\n• Press release distribution\n• Social media campaign\n• Email announcement to waitlist\n\n**Phase 4: Post-Launch (Weeks 8-12)**\n• Monitor metrics and KPIs\n• Customer support optimization\n• Feature updates based on feedback\n• Scale marketing efforts\n\nShall we dive deeper into any specific phase?',
          role: 'assistant',
          timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24)
        }
      ],
      icon: <Rocket className="h-4 w-4" />
    }
  ]);

  const [activeConversationId, setActiveConversationId] = useState<string | null>(null);
  const [inputMessage, setInputMessage] = useState('');
  const [attachedFiles, setAttachedFiles] = useState<File[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [shouldScrollToBottom, setShouldScrollToBottom] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const activeConversation = conversations.find(c => c.id === activeConversationId);
  const filteredConversations = conversations.filter(c => 
    c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.lastMessage.toLowerCase().includes(searchQuery.toLowerCase())
  );

  useEffect(() => {
    // Only scroll when explicitly triggered (new message sent)
    if (shouldScrollToBottom) {
      setTimeout(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
        setShouldScrollToBottom(false);
      }, 100);
    }
  }, [shouldScrollToBottom]);

  const handleSendMessage = async () => {
    if (!inputMessage.trim() && attachedFiles.length === 0) return;
    
    if (!activeConversationId) {
      // Create new conversation
      const newConversation: Conversation = {
        id: Date.now().toString(),
        title: inputMessage.slice(0, 30) + (inputMessage.length > 30 ? '...' : ''),
        lastMessage: inputMessage,
        timestamp: new Date(),
        messageCount: 1,
        messages: [
          {
            id: Date.now().toString(),
            content: inputMessage,
            role: 'user',
            timestamp: new Date(),
            attachments: attachedFiles.map(file => ({
              name: file.name,
              type: file.type,
              size: file.size
            }))
          }
        ],
        icon: <MessageSquare className="h-4 w-4" />
      };
      
      setConversations(prev => [newConversation, ...prev]);
      setActiveConversationId(newConversation.id);
      setInputMessage('');
      setAttachedFiles([]);
      setIsTyping(true);
      setShouldScrollToBottom(true);
      
      // Simulate AI response
      setTimeout(() => {
        const aiResponse: Message = {
          id: (Date.now() + 1).toString(),
          content: 'I\'m analyzing your request and preparing a comprehensive response. This is a demo response, but in a real implementation, I would provide detailed, context-aware assistance based on your query.',
          role: 'assistant',
          timestamp: new Date()
        };
        
        setConversations(prev => prev.map(conv => {
          if (conv.id === newConversation.id) {
            return {
              ...conv,
              messages: [...conv.messages, aiResponse],
              lastMessage: aiResponse.content.slice(0, 50) + '...',
              messageCount: conv.messageCount + 1
            };
          }
          return conv;
        }));
        setIsTyping(false);
      }, 2000);
      
    } else {
      // Add to existing conversation
      const newMessage: Message = {
        id: Date.now().toString(),
        content: inputMessage,
        role: 'user',
        timestamp: new Date(),
        attachments: attachedFiles.map(file => ({
          name: file.name,
          type: file.type,
          size: file.size
        }))
      };

      setConversations(prev => prev.map(conv => {
        if (conv.id === activeConversationId) {
          return {
            ...conv,
            messages: [...conv.messages, newMessage],
            lastMessage: inputMessage.slice(0, 50) + '...',
            messageCount: conv.messageCount + 1,
            timestamp: new Date()
          };
        }
        return conv;
      }));
      
      setInputMessage('');
      setAttachedFiles([]);
      setIsTyping(true);
      setShouldScrollToBottom(true);

      // Simulate AI response
      setTimeout(() => {
        const aiResponse: Message = {
          id: (Date.now() + 1).toString(),
          content: 'Thank you for your follow-up. Based on our conversation context, here\'s my detailed response to help you further with your request. [This is a demo response]',
          role: 'assistant',
          timestamp: new Date()
        };
        
        setConversations(prev => prev.map(conv => {
          if (conv.id === activeConversationId) {
            return {
              ...conv,
              messages: [...conv.messages, aiResponse],
              lastMessage: aiResponse.content.slice(0, 50) + '...',
              messageCount: conv.messageCount + 1
            };
          }
          return conv;
        }));
        setIsTyping(false);
      }, 2000);
    }
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || []);
    setAttachedFiles(prev => [...prev, ...files]);
  };

  const removeAttachedFile = (index: number) => {
    setAttachedFiles(prev => prev.filter((_, i) => i !== index));
  };

  const createNewConversation = () => {
    setActiveConversationId(null);
    setInputMessage('');
    setAttachedFiles([]);
  };

  const handlePromptClick = (prompt: string) => {
    setInputMessage(prompt);
    // Auto-create a new conversation
    createNewConversation();
  };

  const formatTimestamp = (timestamp: Date) => {
    const now = new Date();
    const diff = now.getTime() - timestamp.getTime();
    const minutes = Math.floor(diff / (1000 * 60));
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    if (days < 7) return `${days}d ago`;
    return timestamp.toLocaleDateString();
  };

  const getFileIcon = (type: string) => {
    if (type.startsWith('image/')) return <ImageIcon className="h-4 w-4" />;
    if (type.includes('text') || type.includes('document')) return <FileText className="h-4 w-4" />;
    return <File className="h-4 w-4" />;
  };

  return (
    <div className="flex h-full bg-[#050505] min-h-[600px]">
      {/* Sidebar - Conversation History */}
      <div className="w-64 md:w-80 border-r border-[#25252f] bg-[#0f0f12]/30 backdrop-blur-xl flex flex-col">
        <div className="p-4 border-b border-[#25252f]">
          <Button 
            onClick={createNewConversation}
            className="w-full bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600 text-white shadow-lg shadow-orange-500/20 transition-all duration-200 hover:shadow-pink-500/30"
          >
            <Plus className="h-4 w-4 mr-2" />
            New Conversation
          </Button>
          
          <div className="mt-3 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-500" />
            <Input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search conversations..."
              className="pl-10 bg-gray-800/50 border-gray-700/50 text-white placeholder-gray-500"
            />
          </div>
        </div>
        
        <div className="overflow-y-auto flex-1 custom-scrollbar">
          <div className="p-2">
            {filteredConversations.map((conversation) => (
              <div
                key={conversation.id}
                onClick={() => setActiveConversationId(conversation.id)}
                className={`group relative p-4 mb-2 cursor-pointer rounded-xl border transition-all duration-200 ${
                  activeConversationId === conversation.id 
                    ? 'bg-gradient-to-r from-orange-500/10 to-pink-500/10 border-orange-500/30 shadow-lg shadow-orange-500/10' 
                    : 'border-[#25252f] hover:bg-[#18181f] hover:border-[#25252f]/80'
                }`}
              >
                <div className="flex items-start space-x-3">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
                    activeConversationId === conversation.id
                      ? 'bg-gradient-to-br from-orange-500 to-pink-500 text-white'
                      : 'bg-[#18181f] text-purple-200/60 group-hover:bg-[#25252f]'
                  }`}>
                    {conversation.icon || <MessageSquare className="h-4 w-4" />}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-medium text-white truncate">
                      {conversation.title}
                    </h3>
                    <p className="text-xs text-gray-400 mt-1 line-clamp-2">
                      {conversation.lastMessage}
                    </p>
                    <div className="flex items-center justify-between mt-2">
                      <span className="text-xs text-gray-500">
                        {formatTimestamp(conversation.timestamp)}
                      </span>
                      <Badge variant="secondary" className="text-xs bg-gray-800/50">
                        {conversation.messageCount} messages
                      </Badge>
                    </div>
                  </div>
                  
                  <Button
                    size="sm"
                    variant="ghost"
                    className="opacity-0 group-hover:opacity-100 transition-opacity"
                    onClick={(e) => {
                      e.stopPropagation();
                      // Add more options menu here
                    }}
                  >
                    <MoreHorizontal className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col">
        {!activeConversationId ? (
          /* Welcome Screen */
          <div className="flex-1 flex items-center justify-center p-4 md:p-8 overflow-y-auto">
            <div className="max-w-4xl w-full">
              <div className="text-center mb-12">
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-orange-500 to-pink-500 shadow-2xl shadow-orange-500/30 mb-6">
                  <Sparkles className="h-10 w-10 text-white" />
                </div>
                
                <h1 className="text-4xl font-bold text-purple-50 mb-3">
                  Welcome to AI Assistant
                </h1>
                <p className="text-lg text-gray-400">
                  Your intelligent companion for creative solutions and productivity
                </p>
                
                <div className="flex flex-wrap items-center justify-center gap-4 md:gap-6 mt-6">
                  {capabilities.map((cap, index) => (
                    <div key={index} className="flex items-center space-x-2 text-gray-400">
                      <div className="text-orange-500">{cap.icon}</div>
                      <span className="text-sm">{cap.text}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                {suggestedPrompts.map((prompt, index) => (
                  <Card 
                    key={index}
                    onClick={() => handlePromptClick(prompt.prompt)}
                    className="group cursor-pointer bg-[#0f0f12]/50 border-[#25252f] hover:bg-[#18181f]/50 hover:border-orange-500/30 transition-all duration-200 hover:shadow-lg hover:shadow-orange-500/10"
                  >
                    <CardContent className="p-4">
                      <div className="flex items-start space-x-3">
                        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#18181f] to-[#25252f] group-hover:from-orange-500/20 group-hover:to-pink-500/20 flex items-center justify-center text-purple-200/60 group-hover:text-orange-500 transition-all duration-200">
                          {prompt.icon}
                        </div>
                        <div className="flex-1">
                          <h3 className="text-sm font-medium text-purple-50 mb-1">
                            {prompt.title}
                          </h3>
                          <p className="text-xs text-gray-400">
                            {prompt.description}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <div className="relative">
                <div className="flex space-x-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => fileInputRef.current?.click()}
                    className="text-gray-400 hover:text-orange-400"
                  >
                    <Paperclip className="h-4 w-4" />
                  </Button>
                  
                  <Input
                    value={inputMessage}
                    onChange={(e) => setInputMessage(e.target.value)}
                    placeholder="Ask me anything..."
                    className="flex-1 bg-gray-800/50 border-gray-700/50 text-white placeholder-gray-400 h-12"
                    onKeyPress={(e) => e.key === 'Enter' && !e.shiftKey && (e.preventDefault(), handleSendMessage())}
                  />
                  
                  <Button
                    onClick={handleSendMessage}
                    disabled={!inputMessage.trim() && attachedFiles.length === 0}
                    className="bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600 text-white h-12 px-6"
                  >
                    <Send className="h-4 w-4" />
                  </Button>
                </div>
                
                <input
                  ref={fileInputRef}
                  type="file"
                  multiple
                  onChange={handleFileUpload}
                  className="hidden"
                  accept="*/*"
                />
              </div>
            </div>
          </div>
        ) : (
          <>
            {/* Header */}
            <div className="border-b border-[#25252f] bg-[#0f0f12]/30 backdrop-blur-xl p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-pink-500 rounded-xl flex items-center justify-center shadow-lg shadow-orange-500/20">
                    <Bot className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <h1 className="text-lg font-semibold text-purple-50">
                      {activeConversation?.title || 'AI Assistant'}
                    </h1>
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                      <p className="text-sm text-purple-200/60">
                        Online and ready to help
                      </p>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white">
                    <Star className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white">
                    <Share2 className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white">
                    <Download className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar min-h-0">
              {activeConversation?.messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'} animate-fadeIn`}
                >
                  <div className={`flex space-x-3 max-w-[70%] ${message.role === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`}>
                    <div className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg ${
                      message.role === 'user' 
                        ? 'bg-gradient-to-br from-blue-500 to-purple-600 shadow-blue-500/20' 
                        : 'bg-gradient-to-br from-orange-500 to-pink-500 shadow-orange-500/20'
                    }`}>
                      {message.role === 'user' ? (
                        <User className="h-5 w-5 text-white" />
                      ) : (
                        <Bot className="h-5 w-5 text-white" />
                      )}
                    </div>
                    
                    <div className={`rounded-2xl px-4 py-3 ${
                      message.role === 'user'
                        ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg shadow-blue-500/20'
                        : 'bg-[#18181f]/50 backdrop-blur-xl text-purple-50 border border-[#25252f]'
                    }`}>
                      <p className="text-sm whitespace-pre-wrap leading-relaxed">{message.content}</p>
                      
                      {message.attachments && message.attachments.length > 0 && (
                        <div className="mt-3 space-y-2">
                          {message.attachments.map((attachment, index) => (
                            <div key={index} className="flex items-center space-x-2 text-xs bg-black/20 rounded-lg px-2 py-1">
                              {getFileIcon(attachment.type)}
                              <span>{attachment.name}</span>
                              <span className="opacity-60">({(attachment.size / 1024).toFixed(1)} KB)</span>
                            </div>
                          ))}
                        </div>
                      )}
                      
                      <div className="flex items-center justify-between mt-3">
                        <p className="text-xs opacity-60">
                          {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </p>
                        
                        {message.role === 'assistant' && (
                          <div className="flex items-center space-x-1">
                            <Button variant="ghost" size="sm" className="h-6 w-6 p-0 text-gray-400 hover:text-white">
                              <Copy className="h-3 w-3" />
                            </Button>
                            <Button variant="ghost" size="sm" className="h-6 w-6 p-0 text-gray-400 hover:text-green-400">
                              <ThumbsUp className="h-3 w-3" />
                            </Button>
                            <Button variant="ghost" size="sm" className="h-6 w-6 p-0 text-gray-400 hover:text-red-400">
                              <ThumbsDown className="h-3 w-3" />
                            </Button>
                            <Button variant="ghost" size="sm" className="h-6 w-6 p-0 text-gray-400 hover:text-orange-400">
                              <RefreshCw className="h-3 w-3" />
                            </Button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
              
              {isTyping && (
                <div className="flex justify-start animate-fadeIn">
                  <div className="flex space-x-3 max-w-[70%]">
                    <div className="w-9 h-9 bg-gradient-to-br from-orange-500 to-pink-500 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg shadow-orange-500/20">
                      <Bot className="h-5 w-5 text-white" />
                    </div>
                    <div className="bg-[#18181f]/50 backdrop-blur-xl rounded-2xl px-4 py-3 border border-[#25252f]">
                      <div className="flex space-x-1">
                        <div className="w-2 h-2 bg-orange-400 rounded-full animate-bounce"></div>
                        <div className="w-2 h-2 bg-orange-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                        <div className="w-2 h-2 bg-orange-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
              
              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="border-t border-gray-800/50 bg-gray-900/30 backdrop-blur-xl p-4 flex-shrink-0">
              {/* Attached Files */}
              {attachedFiles.length > 0 && (
                <div className="mb-3 flex flex-wrap gap-2">
                  {attachedFiles.map((file, index) => (
                    <div key={index} className="flex items-center space-x-2 bg-gray-800/50 backdrop-blur-xl rounded-lg px-3 py-2 border border-gray-700/50">
                      {getFileIcon(file.type)}
                      <span className="text-sm text-gray-300">{file.name}</span>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => removeAttachedFile(index)}
                        className="h-4 w-4 p-0 text-gray-400 hover:text-red-400"
                      >
                        <X className="h-3 w-3" />
                      </Button>
                    </div>
                  ))}
                </div>
              )}
              
              <div className="flex space-x-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => fileInputRef.current?.click()}
                  className="text-gray-400 hover:text-orange-400"
                >
                  <Paperclip className="h-4 w-4" />
                </Button>
                
                <Input
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  placeholder="Type your message..."
                  className="flex-1 bg-gray-800/50 border-gray-700/50 text-white placeholder-gray-400 h-12"
                  onKeyPress={(e) => e.key === 'Enter' && !e.shiftKey && (e.preventDefault(), handleSendMessage())}
                />
                
                <Button
                  onClick={handleSendMessage}
                  disabled={!inputMessage.trim() && attachedFiles.length === 0}
                  className="bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600 text-white h-12 px-6 shadow-lg shadow-orange-500/20"
                >
                  <Send className="h-4 w-4" />
                </Button>
              </div>
              
              <input
                ref={fileInputRef}
                type="file"
                multiple
                onChange={handleFileUpload}
                className="hidden"
                accept="*/*"
              />
            </div>
          </>
        )}
      </div>
      
      <style jsx>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(0, 0, 0, 0.1);
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(156, 163, 175, 0.3);
          border-radius: 3px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(156, 163, 175, 0.5);
        }
        
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }
      `}</style>
    </div>
  );
}