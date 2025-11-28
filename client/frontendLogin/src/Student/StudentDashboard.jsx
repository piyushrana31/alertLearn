"use client"

import { useState, useEffect, useRef } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card"
import { Button } from "../components/ui/button"
import { Badge } from "../components/ui/badge"
import { Progress } from "../components/ui/progress"
import { 
  ChevronDown, ChevronRight, BookOpen, Video, FileText, Clock, Star, Users, 
  Check, CheckCircle2, TrendingUp, Award, Target, Zap, Trophy, Medal, Crown, 
  Rocket, Brain, Shield, Heart, Eye, ArrowUp, Plus, Gift, Sparkles, Timer, 
  BarChart3, BookOpenCheck, GraduationCap, Compass, Coffee, Moon, Sun, 
  Activity, Headphones, Focus, CheckSquare, Flame, Bell, PlayCircle, 
  Calendar, ChevronLeft, ChevronUp, RotateCcw, ExternalLink, Play, 
  Volume2, Monitor, Smartphone, Tablet, Lightbulb, AlertTriangle
} from "lucide-react"
import { useNavigate } from "react-router-dom"
import { useTheme } from "../contexts/ThemeContext"
import apiService from "../services/api"
import ChatBot from '../components/ChatBot'

// Enhanced Gamification Service
class GameService {
  constructor() {
    this.storageKey = 'ALN_GAME_DATA'
    this.achievementKey = 'ALN_ACHIEVEMENTS'
    this.streakKey = 'ALN_STREAK_DATA'
  }

  getGameData() {
    const stored = localStorage.getItem(this.storageKey)
    return stored ? JSON.parse(stored) : {
      totalXP: 1250,
      level: 3,
      currentLevelXP: 250,
      nextLevelXP: 1500,
      streak: 5,
      coins: 150,
      powerUps: { 
        xpBooster: 2, 
        streakSaver: 1, 
        luckyCharm: 1 
      },
      completedModules: [],
      completedTests: [],
      dailyGoals: {
        testsCompleted: 2,
        modulesStudied: 1,
        xpEarned: 300,
        streakMaintained: true
      },
      badges: ['🚀 Beginner', '📚 Scholar', '🔥 Streak Master'],
      achievements: [
        { id: 'first_test', name: 'First Steps', earned: true, earnedAt: Date.now() - 86400000 },
        { id: 'streak_5', name: 'Streak Warrior', earned: true, earnedAt: Date.now() - 43200000 },
        { id: 'level_3', name: 'Level 3 Hero', earned: true, earnedAt: Date.now() - 21600000 },
      ],
      stats: {
        testsCompleted: 12,
        averageScore: 87,
        totalTimeSpent: 14520,
        modulesCompleted: 3,
        perfectScores: 4,
        weeklyXP: 850
      }
    }
  }

  saveGameData(data) {
    localStorage.setItem(this.storageKey, JSON.stringify(data))
  }

  awardXP(amount, reason = 'Activity completed') {
    const gameData = this.getGameData()
    const oldLevel = gameData.level
    
    gameData.totalXP += amount
    gameData.currentLevelXP += amount
    
    while (gameData.currentLevelXP >= gameData.nextLevelXP) {
      gameData.level++
      gameData.currentLevelXP = gameData.currentLevelXP - gameData.nextLevelXP
      gameData.nextLevelXP = Math.floor(gameData.nextLevelXP * 1.5)
      gameData.coins += gameData.level * 10
    }
    
    this.saveGameData(gameData)
    
    return {
      xpAwarded: amount,
      newLevel: gameData.level,
      leveledUp: gameData.level > oldLevel,
      coinsAwarded: gameData.level > oldLevel ? gameData.level * 10 : 0,
      reason
    }
  }

  getDailyGoals() {
    const gameData = this.getGameData()
    return {
      goals: [
        {
          id: 'complete_test',
          title: 'Complete 1 Test',
          description: 'Take and pass any emergency test',
          target: 1,
          progress: gameData.dailyGoals.testsCompleted || 0,
          reward: 50,
          icon: '🎯',
          completed: (gameData.dailyGoals.testsCompleted || 0) >= 1
        },
        {
          id: 'study_modules',
          title: 'Study 2 Modules',
          description: 'Complete lessons from 2 different modules',
          target: 2,
          progress: gameData.dailyGoals.modulesStudied || 0,
          reward: 75,
          icon: '📚',
          completed: (gameData.dailyGoals.modulesStudied || 0) >= 2
        },
        {
          id: 'earn_xp',
          title: 'Earn 300 XP',
          description: 'Accumulate 300 XP through various activities',
          target: 300,
          progress: gameData.dailyGoals.xpEarned || 0,
          reward: 100,
          icon: '⚡',
          completed: (gameData.dailyGoals.xpEarned || 0) >= 300
        }
      ],
      streak: gameData.streak,
      streakBonus: gameData.streak >= 7 ? 2 : gameData.streak >= 3 ? 1.5 : 1
    }
  }
}

// Enhanced Module Data with REAL YouTube Content
const moduleData = [
  {
    id: 1,
    title: "🎒 Emergency Preparedness Fundamentals",
    description: "Master the basics of disaster preparedness and emergency planning",
    progress: 75,
    totalLessons: 15,
    completedLessons: 11,
    duration: "2.8 hours",
    difficulty: "Beginner",
    category: "fundamentals",
    isUnlocked: true,
    xpReward: 350,
    color: "from-blue-500 to-cyan-500",
    thumbnail: "https://img.youtube.com/vi/DTqIula_ReU/maxresdefault.jpg",
    lessons: [
      {
        id: 1,
        title: "How to Build a Complete Emergency Kit",
        description: "Essential supplies every family needs for disasters",
        duration: "15 min",
        completed: true,
        type: "video",
        xpReward: 25,
        link: "https://www.youtube.com/embed/DTqIula_ReU",
        thumbnail: "https://img.youtube.com/vi/DTqIula_ReU/maxresdefault.jpg"
      },
      {
        id: 2,
        title: "Family Emergency Communication Plans",
        description: "Creating contact strategies for separated family members",
        duration: "18 min",
        completed: true,
        type: "video",
        xpReward: 30,
        link: "https://www.youtube.com/embed/wcytzl5Z0xg",
        thumbnail: "https://img.youtube.com/vi/wcytzl5Z0xg/maxresdefault.jpg"
      },
      {
        id: 3,
        title: "Emergency Water Storage & Purification",
        description: "Learn to store and purify water during emergencies",
        duration: "22 min",
        completed: false,
        type: "video",
        xpReward: 35,
        link: "https://www.youtube.com/embed/GjKOtYTi5B8",
        thumbnail: "https://img.youtube.com/vi/GjKOtYTi5B8/maxresdefault.jpg"
      }
    ]
  },
  {
    id: 2,
    title: "🌊 Natural Disaster Response",
    description: "Learn how to respond to earthquakes, floods, hurricanes, and more",
    progress: 60,
    totalLessons: 18,
    completedLessons: 11,
    duration: "3.5 hours",
    difficulty: "Intermediate",
    category: "natural-disasters",
    isUnlocked: true,
    xpReward: 450,
    color: "from-green-500 to-emerald-500",
    thumbnail: "https://img.youtube.com/vi/BLEPakj1YTY/maxresdefault.jpg",
    lessons: [
      {
        id: 1,
        title: "Earthquake Safety & Drop-Cover-Hold",
        description: "Essential earthquake response techniques",
        duration: "16 min",
        completed: true,
        type: "video",
        xpReward: 30,
        link: "https://www.youtube.com/embed/BLEPakj1YTY",
        thumbnail: "https://img.youtube.com/vi/BLEPakj1YTY/maxresdefault.jpg"
      },
      {
        id: 2,
        title: "Tsunami Warning Signs & Response",
        description: "Recognizing tsunami indicators and evacuation procedures",
        duration: "20 min",
        completed: true,
        type: "video",
        xpReward: 35,
        link: "https://www.youtube.com/embed/Wx9vPv-T51I",
        thumbnail: "https://img.youtube.com/vi/Wx9vPv-T51I/maxresdefault.jpg"
      }
    ]
  },
  {
    id: 3,
    title: "🔥 Fire Safety & Prevention",
    description: "Comprehensive fire safety training and evacuation procedures",
    progress: 35,
    totalLessons: 14,
    completedLessons: 5,
    duration: "2.6 hours",
    difficulty: "Intermediate",
    category: "fire-safety",
    isUnlocked: true,
    xpReward: 380,
    color: "from-orange-500 to-red-500",
    thumbnail: "https://img.youtube.com/vi/7JIcORduRlc/maxresdefault.jpg",
    lessons: [
      {
        id: 1,
        title: "Home Fire Safety & Prevention",
        description: "Preventing fires in your home environment",
        duration: "14 min",
        completed: true,
        type: "video",
        xpReward: 25,
        link: "https://www.youtube.com/embed/7JIcORduRlc",
        thumbnail: "https://img.youtube.com/vi/7JIcORduRlc/maxresdefault.jpg"
      }
    ]
  }
]

const gameService = new GameService()

function StudentDashboard() {
  const [gameData, setGameData] = useState(null)
  const [dashboardData, setDashboardData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [showLevelUp, setShowLevelUp] = useState(false)
  const [levelUpData, setLevelUpData] = useState(null)
  const [showXPGain, setShowXPGain] = useState(false)
  const [xpGainData, setXPGainData] = useState(null)
  const [expandedModule, setExpandedModule] = useState(null)
  const [dailyGoals, setDailyGoals] = useState(null)
  const [selectedTab, setSelectedTab] = useState('overview')
  
  const navigate = useNavigate()
  const { darkMode } = useTheme()
  const chatContext = {
    role: 'student',
    currentPage: 'dashboard', 
    level: gameData?.level || 1,
    streak: gameData?.streak || 0
  }

  useEffect(() => {
    initializeDashboard()
  }, [])

  const initializeDashboard = async () => {
    try {
      setLoading(true)
      
      const currentGameData = gameService.getGameData()
      setGameData(currentGameData)
      
      const goals = gameService.getDailyGoals()
      setDailyGoals(goals)
      
      try {
        const response = await apiService.getStudentDashboard()
        if (response.success) {
          setDashboardData(response.data)
        }
      } catch (apiError) {
        console.warn('API call failed, using default data:', apiError)
        setDashboardData({ user: { firstName: 'Student' } })
      }
      
    } catch (err) {
      setError(err.message || 'Failed to load dashboard')
    } finally {
      setLoading(false)
    }
  }

  const handleXPGain = (amount, reason) => {
    const result = gameService.awardXP(amount, reason)
    setGameData(gameService.getGameData())
    
    setXpGainData({ amount, reason })
    setShowXPGain(true)
    setTimeout(() => setShowXPGain(false), 3000)
    
    if (result.leveledUp) {
      setLevelUpData(result)
      setShowLevelUp(true)
      setTimeout(() => setShowLevelUp(false), 5000)
    }
  }

  const handleModuleClick = (moduleId, moduleName) => {
    console.log('🎯 Navigating to module:', moduleId, moduleName)
    
    handleXPGain(10, `Started studying: ${moduleName}`)
    
    localStorage.setItem('ALN_ACTIVE_MODULES', JSON.stringify(moduleData))
    localStorage.setItem('ALN_SELECTED_MODULE', moduleId.toString())
    
    try {
      navigate('/student-modules', { 
        state: { 
          moduleId: moduleId,
          moduleName: moduleName,
          showCelebration: true,
          message: `🎯 Ready to master ${moduleName}? Let's go!`,
          moduleData: moduleData
        }
      })
    } catch (navError) {
      console.error('Navigation failed:', navError)
      window.location.href = '/student-modules'
    }
  }

  const handleLessonClick = (moduleId, lessonId, lessonTitle, lesson) => {
    console.log('🎬 Opening lesson:', lessonId, lessonTitle)
    
    handleXPGain(5, `Started lesson: ${lessonTitle}`)
    
    const userChoice = confirm(
      `🎬 How would you like to watch "${lessonTitle}"?\n\n` +
      `✅ OK = Open in New Tab (Recommended)\n` +
      `❌ Cancel = Open in Module Page`
    )
    
    if (userChoice) {
      openVideoLesson(lesson)
    } else {
      localStorage.setItem('ALN_ACTIVE_MODULES', JSON.stringify(moduleData))
      localStorage.setItem('ALN_SELECTED_MODULE', moduleId.toString())
      localStorage.setItem('ALN_SELECTED_LESSON', lessonId.toString())
      
      try {
        navigate('/student-modules', { 
          state: { 
            moduleId: moduleId,
            lessonId: lessonId,
            autoPlay: true,
            showCelebration: true,
            message: `🎬 Starting ${lessonTitle}`,
            moduleData: moduleData
          }
        })
      } catch (navError) {
        console.error('Lesson navigation error:', navError)
        window.location.href = '/student-modules'
      }
    }
  }

  const openVideoLesson = (lesson) => {
    let videoUrl = lesson.link || "https://www.youtube.com/embed/DTqIula_ReU"
    
    if (videoUrl.includes('youtube.com/watch?v=')) {
      const videoId = videoUrl.split('v=')[1]?.split('&')[0]
      videoUrl = `https://www.youtube.com/embed/${videoId}`
    } else if (videoUrl.includes('youtu.be/')) {
      const videoId = videoUrl.split('/').pop()?.split('?')[0]
      videoUrl = `https://www.youtube.com/embed/${videoId}`
    }

    if (!videoUrl.includes('?')) {
      videoUrl += '?autoplay=1&rel=0&modestbranding=1'
    } else {
      videoUrl += '&autoplay=1&rel=0&modestbranding=1'
    }

    try {
      const videoWindow = window.open('', '_blank', 'width=1200,height=700,scrollbars=yes,resizable=yes')
      
      if (videoWindow) {
        videoWindow.document.write(`
          <!DOCTYPE html>
          <html>
          <head>
            <title>${lesson.title} - AlertLearn</title>
            <meta name="viewport" content="width=device-width, initial-scale=1">
            <style>
              body { 
                margin: 0; 
                padding: 20px; 
                font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
                background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                color: white;
                min-height: 100vh;
              }
              .container { max-width: 1000px; margin: 0 auto; }
              .header {
                text-align: center;
                margin-bottom: 20px;
                padding: 20px;
                background: rgba(255,255,255,0.1);
                border-radius: 15px;
                backdrop-filter: blur(10px);
              }
              .video-wrapper { 
                background: rgba(255,255,255,0.1); 
                border-radius: 15px; 
                padding: 20px; 
                backdrop-filter: blur(10px);
                margin-bottom: 20px;
              }
              iframe { 
                width: 100%; 
                height: 500px; 
                border: none; 
                border-radius: 10px;
              }
              .info { 
                background: rgba(255,255,255,0.1); 
                border-radius: 15px; 
                padding: 20px; 
                backdrop-filter: blur(10px);
              }
              h1 { margin: 0 0 10px 0; color: #fff; font-size: 2em; }
              .badge { 
                background: rgba(255,255,255,0.2); 
                padding: 5px 10px; 
                border-radius: 20px; 
                display: inline-block; 
                margin: 5px 10px 5px 0;
                font-size: 12px;
              }
              .tip { 
                background: rgba(255, 215, 0, 0.2); 
                border-left: 4px solid #ffd700; 
                padding: 15px; 
                margin: 15px 0; 
                border-radius: 5px;
              }
              .btn {
                background: rgba(255,255,255,0.2);
                border: 1px solid rgba(255,255,255,0.3);
                color: white;
                padding: 10px 20px;
                border-radius: 25px;
                cursor: pointer;
                text-decoration: none;
                margin: 5px;
                display: inline-block;
              }
              .btn:hover {
                background: rgba(255,255,255,0.3);
              }
            </style>
          </head>
          <body>
            <div class="container">
              <div class="header">
                <h1>🎬 ${lesson.title}</h1>
                <div>
                  <span class="badge">⏱️ ${lesson.duration || '15 min'}</span>
                  <span class="badge">🎯 +${lesson.xpReward || 25} XP</span>
                  <span class="badge">📚 Emergency Preparedness</span>
                </div>
              </div>
              
              <div class="video-wrapper">
                <iframe 
                  src="${videoUrl}" 
                  allowfullscreen
                  allow="autoplay; encrypted-media">
                </iframe>
              </div>
              
              <div class="info">
                <h3>📋 About This Lesson</h3>
                <p>${lesson.description || 'This video lesson will help you understand important safety concepts and procedures.'}</p>
                <div class="tip">
                  <strong>💡 Pro Tip:</strong> Take notes while watching to maximize your learning experience!
                </div>
                <div>
                  <button class="btn" onclick="window.close()">✅ Complete & Close</button>
                  <button class="btn" onclick="location.reload()">🔄 Replay</button>
                  <a href="/student-modules" target="_blank" class="btn">📚 More Lessons</a>
                </div>
              </div>
            </div>
          </body>
          </html>
        `)
        videoWindow.document.close()
      } else {
        const fallbackUrl = videoUrl.replace('/embed/', '/watch?v=')
        window.open(fallbackUrl, '_blank')
      }
    } catch (error) {
      console.error('Error opening video:', error)
      const youtubeId = videoUrl.includes('/embed/') ? 
        videoUrl.split('/embed/')[1]?.split('?')[0] : 
        'DTqIula_ReU'
      
      const directUrl = `https://www.youtube.com/watch?v=${youtubeId}`
      
      if (confirm(`Unable to open video player. Would you like to open "${lesson.title}" directly on YouTube?`)) {
        window.open(directUrl, '_blank')
      }
    }
  }

  const toggleModuleExpanded = (moduleId) => {
    setExpandedModule(expandedModule === moduleId ? null : moduleId)
  }

  const handleTestClick = () => {
    handleXPGain(5, 'Started practice test')
    navigate('/student-test')
  }

  const handleGoalClaim = (goalId) => {
    const goal = dailyGoals.goals.find(g => g.id === goalId)
    
    if (goal && goal.completed) {
      handleXPGain(goal.reward, `Daily goal completed: ${goal.title}`)
    }
  }

  const getProgressToNextLevel = (currentXP, level) => {
    const currentLevelXP = Math.pow(level - 1, 2) * 100
    const nextLevelXP = Math.pow(level, 2) * 100
    return ((currentXP - currentLevelXP) / (nextLevelXP - currentLevelXP)) * 100
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100 dark:from-gray-900 dark:via-purple-900 dark:to-indigo-900">
        <div className="text-center">
          <div className="relative mb-8">
            <div className="w-20 h-20 border-4 border-purple-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <GraduationCap className="absolute top-6 left-6 h-8 w-8 text-purple-600 animate-pulse" />
          </div>
          <p className="text-lg text-gray-700 dark:text-gray-300">Loading your learning dashboard...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100 dark:from-gray-900 dark:via-purple-900 dark:to-indigo-900">
        <Card className="w-full max-w-md">
          <CardContent className="text-center p-8">
            <Trophy className="w-16 h-16 text-red-500 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Dashboard Error</h2>
            <p className="text-gray-600 dark:text-gray-400 mb-4">{error}</p>
            <Button onClick={initializeDashboard} className="bg-purple-600 hover:bg-purple-700">
              <RotateCcw className="h-4 w-4 mr-2" />
              Try Again
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  const user = dashboardData?.user || {}
  const stats = gameData?.stats || {}

  return (
     <div className="dashboard-container">
    <div className={`min-h-screen transition-colors duration-300 ${
      darkMode 
        ? 'bg-gradient-to-br from-gray-900 via-purple-900 to-indigo-900' 
        : 'bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100'
    }`}>
      
      {/* Level Up Animation */}
      {showLevelUp && levelUpData && (
        <div className="fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-50">
          <div className="bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 p-8 rounded-3xl shadow-2xl text-center transform animate-bounce">
            <Crown className="w-16 h-16 text-white mx-auto mb-4 animate-pulse" />
            <h2 className="text-4xl font-bold text-white mb-2">LEVEL UP!</h2>
            <p className="text-2xl text-yellow-100 mb-2">Level {levelUpData.newLevel}</p>
            <p className="text-white mb-4">+{levelUpData.coinsAwarded} coins earned!</p>
            <div className="animate-pulse">🎉✨🏆✨🎉</div>
          </div>
        </div>
      )}

      {/* XP Gain Animation */}
      {showXPGain && xpGainData && (
        <div className="fixed top-4 right-4 z-40 transform animate-slide-down">
          <div className="bg-gradient-to-r from-green-500 to-emerald-600 text-white p-4 rounded-lg shadow-xl">
            <div className="flex items-center space-x-2">
              <Zap className="w-6 h-6 animate-pulse" />
              <div>
                <p className="font-bold">+{xpGainData.amount} XP</p>
                <p className="text-sm opacity-90">{xpGainData.reason}</p>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="container mx-auto px-4 py-8">
        
        {/* Hero Section */}
        <div className="mb-8">
          <Card className={`${darkMode ? 'bg-gray-800/80' : 'bg-white/80'} backdrop-blur-sm shadow-2xl border-0`}>
            <CardContent className="p-8">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-6">
                  <div className="relative">
                    <div className={`w-20 h-20 rounded-full flex items-center justify-center text-white font-bold text-2xl ${
                      gameData?.level >= 10 ? 'bg-gradient-to-r from-purple-600 to-pink-600' :
                      gameData?.level >= 5 ? 'bg-gradient-to-r from-blue-600 to-cyan-600' :
                      'bg-gradient-to-r from-green-600 to-emerald-600'
                    }`}>
                      {gameData?.level || 1}
                    </div>
                    <div className="absolute -top-2 -right-2 w-8 h-8 bg-yellow-500 rounded-full flex items-center justify-center">
                      <Crown className="w-4 h-4 text-white" />
                    </div>
                  </div>
                  <div>
                    <h1 className={`text-4xl font-bold mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                      Welcome back, {user.firstName || 'Hero'}!
                    </h1>
                    <p className={`text-xl ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                      Level {gameData?.level || 1} Emergency Preparedness Expert
                    </p>
                    <div className="flex items-center space-x-4 mt-2">
                      <div className="flex items-center space-x-2">
                        <Flame className="w-5 h-5 text-orange-500" />
                        <span className={`font-semibold ${darkMode ? 'text-orange-400' : 'text-orange-600'}`}>
                          {gameData?.streak || 0} day streak
                        </span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Star className="w-5 h-5 text-yellow-500" />
                        <span className={`font-semibold ${darkMode ? 'text-yellow-400' : 'text-yellow-600'}`}>
                          {gameData?.coins || 0} coins
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="text-right space-y-2">
                  <div className="text-4xl font-bold text-purple-600">
                    {gameData?.totalXP || 0} XP
                  </div>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Total Experience</p>
                  
                  <div className="w-48">
                    <div className="flex justify-between text-xs mb-1">
                      <span className={darkMode ? 'text-gray-400' : 'text-gray-600'}>
                        Level {gameData?.level || 1}
                      </span>
                      <span className={darkMode ? 'text-gray-400' : 'text-gray-600'}>
                        Level {(gameData?.level || 1) + 1}
                      </span>
                    </div>
                    <Progress 
                      value={getProgressToNextLevel(gameData?.totalXP || 0, (gameData?.level || 1) + 1)} 
                      className="h-3 bg-gray-200 dark:bg-gray-700"
                    />
                    <p className={`text-xs mt-1 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                      {Math.round(getProgressToNextLevel(gameData?.totalXP || 0, (gameData?.level || 1) + 1))}% to next level
                    </p>
                  </div>
                </div>
              </div>
              
              {/* Quick Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className={`p-4 rounded-lg ${darkMode ? 'bg-gray-700' : 'bg-gray-50'}`}>
                  <div className="flex items-center space-x-3">
                    <CheckCircle2 className="w-8 h-8 text-green-500" />
                    <div>
                      <p className="text-2xl font-bold">{stats.testsCompleted || 0}</p>
                      <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Tests Done</p>
                    </div>
                  </div>
                </div>
                
                <div className={`p-4 rounded-lg ${darkMode ? 'bg-gray-700' : 'bg-gray-50'}`}>
                  <div className="flex items-center space-x-3">
                    <Target className="w-8 h-8 text-blue-500" />
                    <div>
                      <p className="text-2xl font-bold">{stats.averageScore || 0}%</p>
                      <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Avg Score</p>
                    </div>
                  </div>
                </div>
                
                <div className={`p-4 rounded-lg ${darkMode ? 'bg-gray-700' : 'bg-gray-50'}`}>
                  <div className="flex items-center space-x-3">
                    <BookOpen className="w-8 h-8 text-purple-500" />
                    <div>
                      <p className="text-2xl font-bold">{stats.modulesCompleted || 0}</p>
                      <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Modules</p>
                    </div>
                  </div>
                </div>
                
                <div className={`p-4 rounded-lg ${darkMode ? 'bg-gray-700' : 'bg-gray-50'}`}>
                  <div className="flex items-center space-x-3">
                    <Trophy className="w-8 h-8 text-yellow-500" />
                    <div>
                      <p className="text-2xl font-bold">{stats.perfectScores || 0}</p>
                      <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Perfect Scores</p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content - Learning Modules */}
        <div className="space-y-8">
          <h2 className={`text-3xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'} mb-6 flex items-center`}>
            <BookOpen className="w-8 h-8 mr-3" />
            Interactive Learning Modules
            <Badge className="ml-4 bg-gradient-to-r from-purple-600 to-indigo-600">
              {moduleData.length} Modules Available
            </Badge>
          </h2>
          
          {/* Module Cards */}
          {moduleData.map(module => (
            <Card 
              key={module.id}
              className={`${
                darkMode ? 'bg-gray-800/90' : 'bg-white/90'
              } backdrop-blur-sm shadow-2xl hover:shadow-3xl transition-all duration-500 overflow-hidden group`}
            >
              {/* Module Header - CLICKABLE */}
              <CardHeader 
                className="cursor-pointer p-0 relative overflow-hidden hover:scale-[1.01] transition-transform"
                onClick={() => handleModuleClick(module.id, module.title)}
              >
                <div className="relative">
                  <div className={`absolute inset-0 bg-gradient-to-r ${module.color} opacity-90`}></div>
                  
                  <div className="relative p-6 text-white">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-6">
                        <div className="relative">
                          <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                            <BookOpen className="w-10 h-10 text-white" />
                          </div>
                          <div className="absolute -top-2 -right-2 w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center">
                            <span className="text-xs font-bold text-gray-900">{module.completedLessons}</span>
                          </div>
                        </div>
                        <div>
                          <CardTitle className="text-2xl font-bold text-white mb-2 group-hover:text-yellow-200 transition-colors">
                            {module.title}
                          </CardTitle>
                          <CardDescription className="text-white/90 text-base mb-3">
                            {module.description}
                          </CardDescription>
                          <div className="flex items-center space-x-4">
                            <Badge variant="outline" className="text-white border-white/30 bg-white/10">
                              {module.difficulty}
                            </Badge>
                            <span className="text-sm flex items-center text-white/90">
                              <Clock className="w-4 h-4 mr-1" />
                              {module.duration}
                            </span>
                            <span className="text-sm flex items-center text-yellow-300">
                              <Zap className="w-4 h-4 mr-1" />
                              +{module.xpReward} XP
                            </span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="text-right space-y-3">
                        {/* Progress Circle */}
                        <div className="w-24 h-24 relative">
                          <svg className="w-24 h-24 transform -rotate-90">
                            <circle 
                              cx="48" 
                              cy="48" 
                              r="40" 
                              stroke="white" 
                              strokeWidth="4" 
                              fill="transparent" 
                              className="opacity-30"
                            />
                            <circle 
                              cx="48" 
                              cy="48" 
                              r="40" 
                              stroke="white" 
                              strokeWidth="4" 
                              fill="transparent" 
                              strokeDasharray={`${2 * Math.PI * 40}`}
                              strokeDashoffset={`${2 * Math.PI * 40 * (1 - module.progress / 100)}`}
                              className="transition-all duration-1000"
                            />
                          </svg>
                          <div className="absolute inset-0 flex flex-col items-center justify-center">
                            <span className="text-2xl font-bold text-white">
                              {module.progress}%
                            </span>
                            <span className="text-xs text-white/80">
                              {module.completedLessons}/{module.totalLessons}
                            </span>
                          </div>
                        </div>
                        
                        <div className="flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                          <Badge className="bg-white/20 text-white border-none">
                            Click to Enter Module
                          </Badge>
                        </div>
                      </div>
                    </div>
                    
                    {/* Progress Bar */}
                    <div className="mt-6">
                      <div className="w-full bg-white/20 rounded-full h-2">
                        <div 
                          className="bg-white h-2 rounded-full transition-all duration-1000" 
                          style={{ width: `${module.progress}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                </div>
              </CardHeader>
              
              {/* Quick Actions */}
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <Button 
                      onClick={(e) => {
                        e.stopPropagation()
                        handleModuleClick(module.id, module.title)
                      }}
                      className="bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700"
                    >
                      <ExternalLink className="w-4 h-4 mr-2" />
                      Open Full Module
                    </Button>
                    
                    <Button 
                      variant="outline"
                      onClick={(e) => {
                        e.stopPropagation()
                        toggleModuleExpanded(module.id)
                      }}
                      className="hover:bg-gray-100 dark:hover:bg-gray-700"
                    >
                      {expandedModule === module.id ? 
                        <><ChevronUp className="w-4 h-4 mr-2" /> Hide Lessons</> :
                        <><ChevronDown className="w-4 h-4 mr-2" /> Preview Lessons</>
                      }
                    </Button>
                  </div>
                  
                  <div className="text-right">
                    <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                      {module.completedLessons} of {module.totalLessons} lessons completed
                    </p>
                  </div>
                </div>
                
                {/* Expanded Content - Lesson Preview */}
                {expandedModule === module.id && (
                  <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-600">
                    <h4 className={`text-lg font-bold ${darkMode ? 'text-white' : 'text-gray-900'} mb-4`}>
                      Quick Preview - Available Lessons
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {module.lessons.slice(0, 4).map(lesson => (
                        <Card 
                          key={lesson.id}
                          className={`${darkMode ? 'bg-gray-700/50' : 'bg-gray-50'} hover:shadow-lg transition-all cursor-pointer group`}
                          onClick={(e) => {
                            e.stopPropagation()
                            handleLessonClick(module.id, lesson.id, lesson.title, lesson)
                          }}
                        >
                          <CardContent className="p-4">
                            <div className="flex items-center space-x-3">
                              {/* Video Thumbnail */}
                              {lesson.type === 'video' ? (
                                <div className="relative w-16 h-12 rounded overflow-hidden">
                                  <img 
                                    src={lesson.thumbnail} 
                                    alt={lesson.title}
                                    className="w-full h-full object-cover"
                                    onError={(e) => {
                                      e.target.src = 'https://via.placeholder.com/120x90/6366f1/white?text=Video'
                                    }}
                                  />
                                  <div className="absolute inset-0 bg-black/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                    <Play className="w-4 h-4 text-white" />
                                  </div>
                                  {lesson.completed && (
                                    <div className="absolute top-1 right-1 w-4 h-4 bg-green-500 rounded-full flex items-center justify-center">
                                      <Check className="w-2 h-2 text-white" />
                                    </div>
                                  )}
                                </div>
                              ) : (
                                <div className="w-16 h-12 bg-purple-100 dark:bg-purple-800 rounded flex items-center justify-center">
                                  <Brain className="w-6 h-6 text-purple-600" />
                                </div>
                              )}
                              
                              {/* Lesson Info */}
                              <div className="flex-1 min-w-0">
                                <h5 className={`font-semibold text-sm ${darkMode ? 'text-white' : 'text-gray-900'} group-hover:text-purple-600 transition-colors truncate`}>
                                  {lesson.title}
                                </h5>
                                <div className="flex items-center space-x-2 mt-1">
                                  <span className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-600'} flex items-center`}>
                                    <Clock className="w-3 h-3 mr-1" />
                                    {lesson.duration}
                                  </span>
                                  <span className="text-xs text-purple-600 flex items-center">
                                    <Zap className="w-3 h-3 mr-1" />
                                    +{lesson.xpReward} XP
                                  </span>
                                  {lesson.completed && (
                                    <Badge className="text-xs bg-green-500 px-1 py-0">
                                      ✓
                                    </Badge>
                                  )}
                                </div>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                    
                    {module.lessons.length > 4 && (
                      <div className="text-center mt-4">
                        <Button 
                          variant="outline" 
                          onClick={() => handleModuleClick(module.id, module.title)}
                          className="hover:bg-purple-50 dark:hover:bg-purple-900"
                        >
                          View All {module.lessons.length} Lessons
                          <ExternalLink className="w-4 h-4 ml-2" />
                        </Button>
                      </div>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>
          ))}

          {/* Quick Test Action */}
          <Card className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-2xl">
            <CardContent className="p-8 text-center">
              <Trophy className="w-16 h-16 text-purple-200 mx-auto mb-4" />
              <h3 className="text-2xl font-bold mb-3">Ready for a Challenge?</h3>
              <p className="text-purple-100 mb-6 text-lg">
                Test your emergency preparedness knowledge and earn bonus XP!
              </p>
              <Button 
                onClick={handleTestClick}
                className="bg-white text-purple-600 hover:bg-purple-50 font-semibold text-lg px-8 py-3"
              >
                <PlayCircle className="w-6 h-6 mr-2" />
                Take Practice Test (+100 XP)
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>

      <style jsx global>{`
        @keyframes slide-down {
          from {
            transform: translateY(-100px);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }
        
        .animate-slide-down {
          animation: slide-down 0.5s ease-out;
        }
      `}</style>
    </div>
      <ChatBot userContext={chatContext} />
    </div>
  )
}

export default StudentDashboard
