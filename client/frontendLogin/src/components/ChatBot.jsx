// src/components/ChatBot.jsx
"use client"

import React, { useState, useRef, useEffect } from 'react';
import { 
  MessageCircle, X, Send, Bot, User, Minimize2, Maximize2, 
  RefreshCw, Trash2, Copy, ThumbsUp, ThumbsDown, Sparkles,
  AlertTriangle, Shield, Heart, Zap
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { useTheme } from '../contexts/ThemeContext';
import geminiService from '../services/geminiService';

const ChatBot = ({ userContext = {} }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'assistant',
      content: "👋 Hi! I'm ALN Assistant, your emergency preparedness guide. I can help you with disaster preparation, safety procedures, platform navigation, and learning tips. What would you like to know?",
      timestamp: Date.now()
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(true);
  
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);
  const { darkMode } = useTheme();

  const suggestions = [
    { icon: '🎒', text: 'Emergency kit essentials', query: 'What should I include in my emergency kit?' },
    { icon: '🌍', text: 'Earthquake safety', query: 'How do I stay safe during an earthquake?' },
    { icon: '🔥', text: 'Fire safety tips', query: 'What are the basic fire safety procedures?' },
    { icon: '🏥', text: 'First aid basics', query: 'Can you teach me basic first aid?' },
    { icon: '📚', text: 'Study tips', query: 'How can I improve my learning on this platform?' },
    { icon: '🧭', text: 'Platform help', query: 'How do I navigate the platform features?' }
  ];

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSendMessage = async () => {
    if (!inputMessage.trim() || isLoading) return;

    const userMessage = {
      id: Date.now(),
      type: 'user',
      content: inputMessage,
      timestamp: Date.now()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsLoading(true);
    setShowSuggestions(false);

    try {
      const response = await geminiService.sendMessage(inputMessage, {
        userRole: userContext.role || 'student',
        currentPage: userContext.currentPage || 'dashboard',
        userLevel: userContext.level || 1,
        streak: userContext.streak || 0
      });

      const assistantMessage = {
        id: Date.now() + 1,
        type: 'assistant',
        content: response.message,
        timestamp: response.timestamp,
        success: response.success
      };

      setMessages(prev => [...prev, assistantMessage]);

    } catch (error) {
      console.error('Chat error:', error);
      
      const errorMessage = {
        id: Date.now() + 1,
        type: 'assistant',
        content: "🤖 I apologize, but I'm having trouble processing your request right now. Please try again in a moment, or feel free to ask about emergency preparedness topics - I have extensive offline knowledge about safety procedures!",
        timestamp: Date.now(),
        success: false
      };

      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSuggestionClick = (suggestion) => {
    setInputMessage(suggestion.query);
    setShowSuggestions(false);
    inputRef.current?.focus();
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const copyMessage = (content) => {
    navigator.clipboard.writeText(content);
    // You could add a toast notification here
  };

  const clearChat = () => {
    setMessages([
      {
        id: 1,
        type: 'assistant',
        content: "👋 Hi! I'm ALN Assistant, your emergency preparedness guide. How can I help you today?",
        timestamp: Date.now()
      }
    ]);
    setShowSuggestions(true);
    geminiService.clearHistory();
  };

  const formatMessage = (content) => {
    // Basic markdown-like formatting
    return content
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.*?)\*/g, '<em>$1</em>')
      .replace(/\n/g, '<br/>');
  };

  if (!isOpen) {
    return (
      <div className="fixed bottom-6 right-6 z-50">
        <Button
          onClick={() => setIsOpen(true)}
          className={`w-16 h-16 rounded-full shadow-2xl transition-all duration-300 hover:scale-110 ${
            darkMode 
              ? 'bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700' 
              : 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700'
          }`}
        >
          <div className="relative">
            <MessageCircle className="w-8 h-8 text-white" />
            <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full animate-pulse"></div>
          </div>
        </Button>
        
        {/* Tooltip */}
        <div className={`absolute bottom-20 right-0 px-3 py-2 rounded-lg shadow-lg opacity-0 hover:opacity-100 transition-opacity pointer-events-none ${
          darkMode ? 'bg-gray-800 text-white' : 'bg-gray-900 text-white'
        }`}>
          <p className="text-sm whitespace-nowrap">ALN Assistant - Emergency Prep Guide</p>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <Card className={`w-96 h-[600px] shadow-2xl transition-all duration-300 ${
        isMinimized ? 'h-16' : 'h-[600px]'
      } ${darkMode ? 'bg-gray-800 border-gray-600' : 'bg-white border-gray-200'}`}>
        
        {/* Header */}
        <CardHeader className={`p-4 border-b ${darkMode ? 'border-gray-600' : 'border-gray-200'} ${
          darkMode ? 'bg-gradient-to-r from-purple-800 to-indigo-800' : 'bg-gradient-to-r from-blue-600 to-purple-600'
        } text-white rounded-t-lg`}>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="relative">
                <Bot className="w-8 h-8" />
                <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
              </div>
              <div>
                <CardTitle className="text-lg font-bold">ALN Assistant</CardTitle>
                <p className="text-xs opacity-90">Emergency Preparedness Guide</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-1">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsMinimized(!isMinimized)}
                className="text-white hover:bg-white/20 w-8 h-8 p-0"
              >
                {isMinimized ? <Maximize2 className="w-4 h-4" /> : <Minimize2 className="w-4 h-4" />}
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={clearChat}
                className="text-white hover:bg-white/20 w-8 h-8 p-0"
              >
                <RefreshCw className="w-4 h-4" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsOpen(false)}
                className="text-white hover:bg-white/20 w-8 h-8 p-0"
              >
                <X className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </CardHeader>

        {/* Messages */}
        {!isMinimized && (
          <CardContent className="p-0 flex flex-col h-[520px]">
            <div className={`flex-1 overflow-y-auto p-4 space-y-4 ${
              darkMode ? 'bg-gray-900' : 'bg-gray-50'
            }`}>
              
              {/* Suggestions */}
              {showSuggestions && (
                <div className="space-y-2">
                  <p className={`text-sm font-medium ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    Quick suggestions:
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    {suggestions.slice(0, 4).map((suggestion, index) => (
                      <Button
                        key={index}
                        variant="outline"
                        size="sm"
                        onClick={() => handleSuggestionClick(suggestion)}
                        className={`text-left h-auto p-3 justify-start ${
                          darkMode 
                            ? 'border-gray-600 hover:bg-gray-800' 
                            : 'border-gray-300 hover:bg-gray-100'
                        }`}
                      >
                        <span className="mr-2">{suggestion.icon}</span>
                        <span className="text-xs">{suggestion.text}</span>
                      </Button>
                    ))}
                  </div>
                </div>
              )}

              {/* Messages */}
              {messages.map((message) => (
                <div key={message.id} className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[85%] ${message.type === 'user' ? 'order-2' : 'order-1'}`}>
                    <div className={`flex items-start space-x-2 ${message.type === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`}>
                      
                      {/* Avatar */}
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                        message.type === 'user' 
                          ? darkMode ? 'bg-blue-600' : 'bg-blue-500'
                          : message.success === false 
                            ? 'bg-red-500'
                            : darkMode ? 'bg-purple-600' : 'bg-purple-500'
                      }`}>
                        {message.type === 'user' ? (
                          <User className="w-4 h-4 text-white" />
                        ) : message.success === false ? (
                          <AlertTriangle className="w-4 h-4 text-white" />
                        ) : (
                          <Bot className="w-4 h-4 text-white" />
                        )}
                      </div>

                      {/* Message */}
                      <div className={`rounded-lg p-3 ${
                        message.type === 'user'
                          ? darkMode 
                            ? 'bg-blue-600 text-white' 
                            : 'bg-blue-500 text-white'
                          : darkMode 
                            ? 'bg-gray-700 text-gray-100' 
                            : 'bg-white text-gray-900 border border-gray-200'
                      }`}>
                        <div 
                          className="text-sm"
                          dangerouslySetInnerHTML={{ __html: formatMessage(message.content) }}
                        />
                        
                        {/* Message actions */}
                        {message.type === 'assistant' && (
                          <div className="flex items-center space-x-2 mt-2">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => copyMessage(message.content)}
                              className="h-6 px-2 text-xs opacity-70 hover:opacity-100"
                            >
                              <Copy className="w-3 h-3 mr-1" />
                              Copy
                            </Button>
                            <Badge variant="outline" className="text-xs">
                              {new Date(message.timestamp).toLocaleTimeString()}
                            </Badge>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              {/* Loading */}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="flex items-start space-x-2">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      darkMode ? 'bg-purple-600' : 'bg-purple-500'
                    }`}>
                      <Bot className="w-4 h-4 text-white" />
                    </div>
                    <div className={`rounded-lg p-3 ${
                      darkMode ? 'bg-gray-700' : 'bg-white border border-gray-200'
                    }`}>
                      <div className="flex space-x-2">
                        <div className={`w-2 h-2 rounded-full animate-pulse ${
                          darkMode ? 'bg-purple-400' : 'bg-purple-500'
                        }`}></div>
                        <div className={`w-2 h-2 rounded-full animate-pulse delay-150 ${
                          darkMode ? 'bg-purple-400' : 'bg-purple-500'
                        }`}></div>
                        <div className={`w-2 h-2 rounded-full animate-pulse delay-300 ${
                          darkMode ? 'bg-purple-400' : 'bg-purple-500'
                        }`}></div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className={`p-4 border-t ${darkMode ? 'border-gray-600 bg-gray-800' : 'border-gray-200 bg-white'}`}>
              <div className="flex space-x-2">
                <div className="flex-1 relative">
                  <textarea
                    ref={inputRef}
                    value={inputMessage}
                    onChange={(e) => setInputMessage(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="Ask about emergency preparedness, safety procedures, or platform help..."
                    className={`w-full p-3 pr-12 rounded-lg border resize-none ${
                      darkMode 
                        ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' 
                        : 'bg-gray-50 border-gray-300 text-gray-900 placeholder-gray-500'
                    } focus:ring-2 focus:ring-purple-500 focus:border-transparent`}
                    rows="2"
                    disabled={isLoading}
                  />
                  <Button
                    onClick={handleSendMessage}
                    disabled={!inputMessage.trim() || isLoading}
                    className={`absolute right-2 bottom-2 w-8 h-8 p-0 ${
                      darkMode 
                        ? 'bg-purple-600 hover:bg-purple-700' 
                        : 'bg-purple-500 hover:bg-purple-600'
                    } disabled:opacity-50`}
                  >
                    <Send className="w-4 h-4" />
                  </Button>
                </div>
              </div>
              
              {/* Quick actions */}
              <div className="flex items-center justify-between mt-2">
                <div className="flex space-x-1">
                  {suggestions.slice(4).map((suggestion, index) => (
                    <Button
                      key={index}
                      variant="ghost"
                      size="sm"
                      onClick={() => handleSuggestionClick(suggestion)}
                      className="text-xs h-7 px-2"
                    >
                      {suggestion.icon}
                    </Button>
                  ))}
                </div>
                
                <div className="flex items-center space-x-1 text-xs text-gray-500">
                  <Sparkles className="w-3 h-3" />
                  <span>Powered by Gemini AI</span>
                </div>
              </div>
            </div>
          </CardContent>
        )}
      </Card>
    </div>
  );
};

export default ChatBot;
