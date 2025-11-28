// Create: src/Student/StudentModules.jsx - FIXED VERSION
"use client"

import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  ChevronDown, ChevronRight, BookOpen, Video, FileText, Clock, Star, Users, Check,
  CheckCircle2, Calendar, Award, Target, TrendingUp, AlertCircle, Bell, Play,
  Flame, Zap, Trophy, Medal, Crown, Rocket, Brain, Shield, Heart, Eye, ArrowUp,
  Plus, Gift, Sparkles, Timer, BarChart3, BookOpenCheck, GraduationCap, Compass,
  Coffee, Moon, Sun, Activity, Headphones, Focus, CheckSquare, ExternalLink, 
  RotateCcw, PlayCircle, ArrowLeft, Filter, Search, Grid, List
} from "lucide-react";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button"; 
import { Badge } from "../components/ui/badge";
import { Progress } from "../components/ui/progress";
// REMOVED Input import - using HTML input instead
import { useTheme } from "../contexts/ThemeContext";
import apiService from "../services/api";

function StudentModules() {
  const [modules, setModules] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [expandedModules, setExpandedModules] = useState({});
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'list'
  const [showCelebration, setShowCelebration] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();
  const { darkMode } = useTheme();

  // Check for celebration message from dashboard
  useEffect(() => {
    if (location.state?.showCelebration) {
      setShowCelebration(true);
      setTimeout(() => setShowCelebration(false), 5000);
    }
  }, [location.state]);

  useEffect(() => {
    loadModules();
  }, []);

  const loadModules = async () => {
    try {
      setLoading(true);
      setError('');

      const modulesRes = await apiService.getStudentModules();

      if (modulesRes.success) {
        setModules(modulesRes.data.modules || []);
        // Auto-expand incomplete modules
        const incompleteModules = {};
        modulesRes.data.modules?.forEach(module => {
          if (module.progress < 100 && module.progress > 0) {
            incompleteModules[module.id] = true;
          }
        });
        setExpandedModules(incompleteModules);
      }

    } catch (err) {
      console.error('Modules load error:', err);
      setError(err.message || 'Failed to load modules');
    } finally {
      setLoading(false);
    }
  };

  const toggleModule = (moduleId) => {
    setExpandedModules(prev => ({
      ...prev,
      [moduleId]: !prev[moduleId]
    }));
  };

  const handleLessonClick = async (module, item) => {
    try {
      if (item.type === 'video') {
        openVideoLesson(item);
      } else if (item.type === 'quiz') {
        navigate('/tests', {
          state: {
            quizId: item.id,
            moduleId: module.id,
            quizTitle: item.title,
            returnTo: '/modules'
          }
        });
      } else if (item.type === 'simulation') {
        navigate('/tests', {
          state: {
            simulationId: item.id,
            moduleId: module.id,
            simulationTitle: item.title,
            returnTo: '/modules'
          }
        });
      } else {
        // Reading content - show completion message
        showNotification(`📖 ${item.title} completed! +25 XP earned!`);
      }
      
      // Refresh modules data
      setTimeout(() => {
        loadModules();
      }, 1000);
      
    } catch (err) {
      console.error('Error handling lesson click:', err);
    }
  };

  const openVideoLesson = (lesson) => {
    let videoUrl = lesson.link || "https://www.youtube.com/embed/DTqIula_ReU"; // Default video
    
    // Handle different video URL formats
    if (videoUrl && videoUrl.includes('youtube.com/embed/')) {
      videoUrl = videoUrl;
    } else if (videoUrl && videoUrl.includes('youtube.com/watch?v=')) {
      const videoId = videoUrl.split('v=')[1]?.split('&')[0];
      videoUrl = `https://www.youtube.com/embed/${videoId}`;
    } else if (videoUrl && videoUrl.includes('youtu.be/')) {
      const videoId = videoUrl.split('/').pop()?.split('?')[0];
      videoUrl = `https://www.youtube.com/embed/${videoId}`;
    }
    
    // Open in new tab with video player
    const videoWindow = window.open('', '_blank', 'width=1200,height=700,scrollbars=yes,resizable=yes');
    if (videoWindow) {
      videoWindow.document.write(`
        <!DOCTYPE html>
        <html>
          <head>
            <title>${lesson.title || 'Video Lesson'} - Video Lesson</title>
            <style>
              body {
                margin: 0;
                padding: 20px;
                background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                color: white;
              }
              .container {
                max-width: 1000px;
                margin: 0 auto;
              }
              .header {
                text-align: center;
                margin-bottom: 30px;
              }
              .video-container {
                position: relative;
                width: 100%;
                height: 0;
                padding-bottom: 56.25%;
                background: rgba(0,0,0,0.2);
                border-radius: 15px;
                overflow: hidden;
                box-shadow: 0 20px 40px rgba(0,0,0,0.3);
              }
              iframe {
                position: absolute;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                border: none;
              }
              .info {
                background: rgba(255,255,255,0.1);
                padding: 20px;
                border-radius: 15px;
                margin-top: 20px;
                backdrop-filter: blur(10px);
              }
              .close-btn {
                position: absolute;
                top: 20px;
                right: 20px;
                background: rgba(255,255,255,0.2);
                border: none;
                color: white;
                padding: 10px 15px;
                border-radius: 25px;
                cursor: pointer;
                font-weight: bold;
              }
              .close-btn:hover {
                background: rgba(255,255,255,0.3);
              }
            </style>
          </head>
          <body>
            <button class="close-btn" onclick="window.close()">✕ Close</button>
            <div class="container">
              <div class="header">
                <h1>📹 ${lesson.title || 'Video Lesson'}</h1>
                <p>Duration: ${lesson.duration || '15 min'} | ${lesson.description || 'Educational Video Content'}</p>
              </div>
              <div class="video-container">
                <iframe 
                  src="${videoUrl}?autoplay=1&rel=0&modestbranding=1"
                  allowfullscreen
                  allow="autoplay; encrypted-media">
                </iframe>
              </div>
              <div class="info">
                <h3>📝 About this lesson</h3>
                <p>${lesson.description || 'This video lesson will help you understand important safety concepts and procedures.'}</p>
                <p><strong>💡 Pro Tip:</strong> Take notes while watching to maximize your learning!</p>
              </div>
            </div>
          </body>
        </html>
      `);
    }
  };

  const showNotification = (message) => {
    const notification = document.createElement('div');
    notification.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      background: linear-gradient(135deg, #4CAF50, #45a049);
      color: white;
      padding: 15px 25px;
      border-radius: 10px;
      box-shadow: 0 10px 30px rgba(0,0,0,0.3);
      z-index: 10000;
      font-weight: bold;
      animation: slideIn 0.5s ease-out;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
      notification.style.animation = 'slideOut 0.5s ease-in forwards';
      setTimeout(() => {
        if (document.body.contains(notification)) {
          document.body.removeChild(notification);
        }
      }, 500);
    }, 3000);
  };

  const getContentIcon = (type) => {
    switch (type) {
      case "video": return <Video className="h-4 w-4" />;
      case "reading": return <FileText className="h-4 w-4" />;
      case "quiz": return <CheckCircle2 className="h-4 w-4" />;
      case "simulation": return <Target className="h-4 w-4" />;
      default: return <BookOpen className="h-4 w-4" />;
    }
  };

  const getDifficultyColor = (difficulty) => {
    switch (difficulty?.toLowerCase()) {
      case 'beginner': return 'bg-green-500';
      case 'intermediate': return 'bg-yellow-500';
      case 'advanced': return 'bg-red-500';
      default: return 'bg-blue-500';
    }
  };

  // Filter modules based on search and category
  const filteredModules = modules.filter(module => {
    const matchesSearch = (module.title || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
                         (module.description || '').toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = filterCategory === 'all' || module.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  const categories = ['all', ...new Set(modules.map(m => m.category).filter(Boolean))];

  // Safe calculations for stats
  const totalLessons = modules.reduce((acc, mod) => acc + (mod.totalLessons || 0), 0);
  const completedLessons = modules.reduce((acc, mod) => acc + (mod.completedLessons || 0), 0);
  const overallProgress = modules.length > 0 
    ? Math.round(modules.reduce((acc, mod) => acc + (mod.progress || 0), 0) / modules.length)
    : 0;

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-purple-50 to-blue-100 dark:from-gray-900 dark:to-purple-900">
        <div className="text-center">
          <div className="relative mb-8">
            <div className="w-24 h-24 border-4 border-purple-200 rounded-full animate-spin"></div>
            <div className="absolute top-0 left-0 w-24 h-24 border-4 border-purple-600 rounded-full animate-spin border-t-transparent"></div>
            <div className="absolute top-6 left-6 w-12 h-12 bg-purple-600 rounded-full flex items-center justify-center">
              <BookOpenCheck className="h-6 w-6 text-white animate-pulse" />
            </div>
          </div>
          <h3 className="text-xl font-bold text-purple-700 dark:text-purple-300 mb-2">
            Loading All Learning Modules
          </h3>
          <p className="text-gray-600 dark:text-gray-400">Preparing your complete learning library...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Card className="w-full max-w-md shadow-2xl border-red-200">
          <CardContent className="text-center p-8">
            <AlertCircle className="h-16 w-16 text-red-500 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-red-700 dark:text-red-400 mb-3">
              Failed to Load Modules
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-6">{error}</p>
            <div className="space-y-3">
              <Button 
                onClick={loadModules} 
                className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
              >
                <RotateCcw className="h-4 w-4 mr-2" />
                Retry Loading
              </Button>
              <Button 
                variant="outline"
                onClick={() => navigate('/dashboard1')} 
                className="w-full"
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Dashboard
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className={`min-h-screen ${
      darkMode 
        ? 'bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900' 
        : 'bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100'
    }`}>
      
      {/* Celebration Modal */}
      {showCelebration && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
          <Card className="max-w-md mx-4 shadow-2xl border-0 bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500">
            <CardContent className="p-8 text-center text-white">
              <div className="mb-6">
                <Trophy className="h-16 w-16 mx-auto animate-bounce text-yellow-200" />
              </div>
              <h2 className="text-3xl font-black mb-4">🎉 Congratulations!</h2>
              <p className="text-xl mb-4">
                {location.state?.message || 'Welcome to your complete learning modules!'}
              </p>
              <Button
                onClick={() => setShowCelebration(false)}
                className="bg-white text-orange-600 hover:bg-gray-100"
              >
                Continue Learning
              </Button>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Header */}
      <div className={`${
        darkMode 
          ? 'bg-gradient-to-r from-gray-800 via-purple-900 to-indigo-900' 
          : 'bg-gradient-to-r from-white via-purple-50 to-blue-100'
      } shadow-xl`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-4">
              <Button
                variant="ghost"
                onClick={() => navigate('/dashboard1')}
                className="flex items-center space-x-2 hover:bg-purple-100 dark:hover:bg-purple-900/30"
              >
                <ArrowLeft className="h-5 w-5" />
                <span>Back to Dashboard</span>
              </Button>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2 bg-white/20 rounded-lg p-2">
                <Button
                  size="sm"
                  variant={viewMode === 'grid' ? 'default' : 'ghost'}
                  onClick={() => setViewMode('grid')}
                >
                  <Grid className="h-4 w-4" />
                </Button>
                <Button
                  size="sm"
                  variant={viewMode === 'list' ? 'default' : 'ghost'}
                  onClick={() => setViewMode('list')}
                >
                  <List className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>

          <div className="text-center">
            <div className="flex items-center justify-center space-x-4 mb-4">
              <BookOpenCheck className="h-12 w-12 text-purple-600 animate-pulse" />
              <h1 className="text-5xl font-black bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                All Learning Modules
              </h1>
              <GraduationCap className="h-12 w-12 text-blue-600 animate-bounce" />
            </div>
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
              Master emergency preparedness through comprehensive, interactive learning experiences
            </p>
            
            {/* Stats Summary */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                <div className="text-3xl font-bold text-purple-600">{modules.length}</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Total Modules</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                <div className="text-3xl font-bold text-green-600">{totalLessons}</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Total Lessons</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                <div className="text-3xl font-bold text-blue-600">{completedLessons}</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Completed</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                <div className="text-3xl font-bold text-orange-600">{overallProgress}%</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Overall Progress</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              {/* USING HTML INPUT INSTEAD OF INPUT COMPONENT */}
              <input
                type="text"
                placeholder="Search modules, lessons, or topics..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className={`w-full pl-10 pr-4 py-3 h-12 text-lg rounded-lg border focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300 ${
                  darkMode 
                    ? 'bg-gray-700/50 border-gray-600 text-gray-100 placeholder-gray-400' 
                    : 'bg-white/50 border-purple-200 text-gray-900 placeholder-gray-400'
                }`}
              />
            </div>
          </div>
          <div className="flex gap-2 flex-wrap">
            {categories.map(category => (
              <Button
                key={category}
                size="sm"
                variant={filterCategory === category ? 'default' : 'outline'}
                onClick={() => setFilterCategory(category)}
                className="capitalize"
              >
                <Filter className="h-4 w-4 mr-1" />
                {category === 'all' ? 'All Categories' : category.replace('-', ' ')}
              </Button>
            ))}
          </div>
        </div>

        {/* Modules Grid/List */}
        <div className={viewMode === 'grid' ? 'grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8' : 'space-y-6'}>
          {filteredModules.map((module) => (
            <Card key={module.id} className={`${
              darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'
            } shadow-2xl hover:shadow-3xl transition-all duration-300 transform hover:scale-102 ${
              viewMode === 'list' ? 'w-full' : ''
            }`}>
              
              {/* Module Header */}
              <CardHeader 
                className="cursor-pointer"
                onClick={() => toggleModule(module.id)}
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-3">
                      <CardTitle className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                        {module.title}
                      </CardTitle>
                      <Badge className={`${getDifficultyColor(module.difficulty)} text-white`}>
                        {module.difficulty || 'Beginner'}
                      </Badge>
                      {module.progress === 100 && (
                        <Badge className="bg-gradient-to-r from-yellow-400 to-orange-500 text-black animate-pulse">
                          🏆 Completed
                        </Badge>
                      )}
                    </div>
                    <CardDescription className="text-base mb-4">
                      {module.description}
                    </CardDescription>
                    
                    {/* Module Stats */}
                    <div className="flex items-center space-x-6 mb-4 flex-wrap">
                      <div className="flex items-center space-x-2">
                        <CheckCircle2 className="h-5 w-5 text-green-500" />
                        <span className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                          {module.completedLessons || 0}/{module.totalLessons || 0} lessons
                        </span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Clock className="h-5 w-5 text-blue-500" />
                        <span className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                          ~{module.estimatedTime || '3.5 hours'}
                        </span>
                      </div>
                      {module.instructor && (
                        <div className="flex items-center space-x-2">
                          <Users className="h-5 w-5 text-purple-500" />
                          <span className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                            {module.instructor}
                          </span>
                        </div>
                      )}
                    </div>
                    
                    {/* Progress Bar */}
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className={`text-lg font-bold ${
                          (module.progress || 0) >= 75 ? 'text-green-600' : 
                          (module.progress || 0) >= 50 ? 'text-yellow-600' : 'text-blue-600'
                        }`}>
                          {module.progress || 0}% Complete
                        </span>
                      </div>
                      <Progress value={module.progress || 0} className="h-3" />
                    </div>
                  </div>
                  
                  <div className="ml-6 flex flex-col items-center space-y-2">
                    {expandedModules[module.id] ? (
                      <ChevronDown className="h-8 w-8 text-gray-400" />
                    ) : (
                      <ChevronRight className="h-8 w-8 text-gray-400" />
                    )}
                  </div>
                </div>
              </CardHeader>

              {/* Expanded Module Content */}
              {expandedModules[module.id] && (
                <CardContent className={`border-t px-6 py-6 ${
                  darkMode ? 'border-gray-600 bg-gradient-to-r from-gray-800 to-gray-750' : 'border-gray-200 bg-gradient-to-r from-gray-50 to-blue-50'
                }`}>
                  <div className="grid gap-4">
                    {(module.content || []).map((item, index) => (
                      <div
                        key={index}
                        className={`flex items-center justify-between p-5 rounded-xl transition-all cursor-pointer transform hover:scale-[1.02] ${
                          darkMode ? 'hover:bg-gray-600' : 'hover:bg-white hover:shadow-md'
                        } border-2 ${
                          item.completed 
                            ? 'border-green-300 bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/30 dark:to-emerald-900/20' 
                            : 'border-gray-200 dark:border-gray-600 hover:border-purple-300 dark:hover:border-purple-500'
                        }`}
                      >
                        <div className="flex items-center space-x-4 flex-1">
                          {/* Enhanced Checkbox */}
                          <div className={`w-8 h-8 rounded-full border-3 flex items-center justify-center transition-all duration-300 ${
                            item.completed 
                              ? 'bg-gradient-to-r from-green-400 to-green-500 border-green-500 shadow-lg animate-pulse' 
                              : darkMode ? 'border-gray-500 hover:border-purple-400 bg-gray-700' : 'border-gray-300 hover:border-purple-500 bg-white'
                          }`}>
                            {item.completed ? (
                              <Check className="h-5 w-5 text-white font-bold animate-bounce" />
                            ) : (
                              <div className={`w-4 h-4 rounded-full ${darkMode ? 'bg-gray-600' : 'bg-gray-200'} group-hover:bg-purple-400 transition-colors`}></div>
                            )}
                          </div>
                          
                          {/* Content Icon */}
                          <div className={`p-2 rounded-lg ${
                            item.type === 'video' ? 'bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400' :
                            item.type === 'quiz' ? 'bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400' :
                            item.type === 'simulation' ? 'bg-purple-100 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400' :
                            'bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400'
                          }`}>
                            {getContentIcon(item.type)}
                          </div>
                          
                          {/* Content Info */}
                          <div className="flex-1">
                            <div className="flex items-center space-x-3 mb-1 flex-wrap">
                              <p className={`font-bold ${
                                darkMode ? 'text-white' : 'text-gray-900'
                              } ${item.completed ? 'line-through opacity-75' : ''}`}>
                                {item.title || 'Lesson Title'}
                              </p>
                              {item.type === 'video' && (
                                <Badge className="bg-red-500 text-white text-xs animate-pulse">
                                  📹 VIDEO
                                </Badge>
                              )}
                              {item.type === 'quiz' && (
                                <Badge className="bg-blue-500 text-white text-xs">
                                  🧠 QUIZ
                                </Badge>
                              )}
                              {item.type === 'simulation' && (
                                <Badge className="bg-purple-500 text-white text-xs">
                                  🎮 SIM
                                </Badge>
                              )}
                            </div>
                            <div className="flex items-center space-x-4 mt-1 flex-wrap">
                              <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                                ⏱️ {item.duration || '15 min'}
                              </p>
                              {item.score && (
                                <Badge className="text-xs bg-gradient-to-r from-green-500 to-blue-500 text-white">
                                  📊 Score: {item.score}%
                                </Badge>
                              )}
                              {item.completedAt && (
                                <p className={`text-xs ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>
                                  ✅ {new Date(item.completedAt).toLocaleDateString()}
                                </p>
                              )}
                            </div>
                          </div>
                        </div>
                        
                        {/* Action Buttons */}
                        <div className="flex items-center space-x-3">
                          {item.completed ? (
                            <Button 
                              size="sm" 
                              className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white font-bold px-6 py-2 rounded-xl shadow-lg transform hover:scale-105 transition-all duration-200" 
                              onClick={(e) => {
                                e.stopPropagation();
                                handleLessonClick(module, item);
                              }}
                            >
                              <RotateCcw className="h-4 w-4 mr-2" />
                              Replay
                            </Button>
                          ) : (
                            <Button 
                              size="sm" 
                              className="bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600 text-white font-bold px-6 py-2 rounded-xl shadow-lg transform hover:scale-105 transition-all duration-200 animate-pulse" 
                              onClick={(e) => {
                                e.stopPropagation();
                                handleLessonClick(module, item);
                              }}
                            >
                              <PlayCircle className="h-4 w-4 mr-2" />
                              Continue
                            </Button>
                          )}
                          
                          {/* External Link for videos */}
                          {item.type === 'video' && (
                            <Button
                              size="sm"
                              variant="outline"
                              className="border-2 border-purple-500 text-purple-600 hover:bg-purple-500 hover:text-white transition-all duration-200"
                              onClick={(e) => {
                                e.stopPropagation();
                                openVideoLesson(item);
                              }}
                            >
                              <ExternalLink className="h-4 w-4" />
                            </Button>
                          )}
                        </div>
                      </div>
                    ))}

                    {/* No content message */}
                    {(!module.content || module.content.length === 0) && (
                      <div className="text-center py-8">
                        <BookOpen className={`h-12 w-12 mx-auto mb-4 ${darkMode ? 'text-gray-600' : 'text-gray-400'}`} />
                        <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                          Module content will be available soon!
                        </p>
                      </div>
                    )}
                  </div>
                  
                  {/* Module Progress Summary */}
                  <div className={`mt-6 p-4 rounded-xl ${
                    darkMode ? 'bg-gray-700' : 'bg-white'
                  } border border-gray-200 dark:border-gray-600`}>
                    <div className="flex items-center justify-between mb-3">
                      <h4 className={`font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                        Module Progress Summary
                      </h4>
                      <span className={`text-sm font-medium ${
                        (module.progress || 0) >= 75 ? 'text-green-600' : 
                        (module.progress || 0) >= 50 ? 'text-yellow-600' : 'text-blue-600'
                      }`}>
                        {module.completedLessons || 0}/{module.totalLessons || 0} lessons completed
                      </span>
                    </div>
                    <Progress value={module.progress || 0} className="h-4" />
                    <div className="flex items-center justify-between mt-2 text-sm">
                      <span className={darkMode ? 'text-gray-400' : 'text-gray-500'}>
                        {module.progress || 0}% Complete
                      </span>
                      {module.progress === 100 && (
                        <Badge className="bg-gradient-to-r from-yellow-400 to-orange-500 text-black font-bold animate-bounce">
                          🎉 Module Mastered!
                        </Badge>
                      )}
                    </div>
                  </div>
                </CardContent>
              )}
            </Card>
          ))}
        </div>

        {filteredModules.length === 0 && !loading && (
          <div className="text-center py-12">
            <Search className={`h-16 w-16 mx-auto mb-4 ${darkMode ? 'text-gray-600' : 'text-gray-400'}`} />
            <h3 className={`text-xl font-semibold mb-2 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              No modules found
            </h3>
            <p className={`${darkMode ? 'text-gray-500' : 'text-gray-500'} mb-6`}>
              Try adjusting your search or filter criteria
            </p>
            <Button
              onClick={() => {
                setSearchQuery('');
                setFilterCategory('all');
              }}
              variant="outline"
            >
              Clear Filters
            </Button>
          </div>
        )}
      </div>

      {/* CSS for animations */}
      <style jsx>{`
        @keyframes slideIn {
          from { transform: translateX(100%); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }
        @keyframes slideOut {
          from { transform: translateX(0); opacity: 1; }
          to { transform: translateX(100%); opacity: 0; }
        }
      `}</style>
    </div>
  );
}

export default StudentModules;
