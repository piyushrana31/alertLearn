"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card"
import { Button } from "../components/ui/button"
import { ChevronDown, ChevronRight, BookOpen, Video, FileText, Clock, Star, Users, Check, CheckCircle2 } from "lucide-react"
import { modulesData, dashboardConfig } from "../parentData/dashboardData"
import { useNavigate } from "react-router-dom"

function Dashboard() {
  const [expandedModules, setExpandedModules] = useState({})
  const [modules, setModules] = useState(modulesData)
  const navigate = useNavigate()

  const toggleModule = (moduleId) => {
    setExpandedModules((prev) => ({
      ...prev,
      [moduleId]: !prev[moduleId],
    }))
  }

  // Function to handle checkbox toggle
  const toggleCompletion = (moduleId, itemIndex) => {
    setModules(prevModules => {
      return prevModules.map(module => {
        if (module.id === moduleId) {
          const updatedContent = module.content.map((item, index) => {
            if (index === itemIndex) {
              return { ...item, completed: !item.completed }
            }
            return item
          })
          
          const completedLessons = updatedContent.filter(item => item.completed).length
          const progress = Math.round((completedLessons / module.totalLessons) * 100)
          
          return {
            ...module,
            content: updatedContent,
            completedLessons,
            progress
          }
        }
        return module
      })
    })
  }

  // Updated function to handle the "Start" button click with proper video navigation
  const startLesson = (moduleId, itemIndex) => {
    const module = modules.find(m => m.id === moduleId)
    const lesson = module.content[itemIndex]
    
    // Check if it's a video with YouTube link
    if (lesson.type === "video" && lesson.link && lesson.link.includes("youtube.com")) {
      // For YouTube videos, open in new tab or redirect to video page
      window.open(lesson.link, '_blank')
    } else {
      // For other content types, use the original routing logic
      const lessonId = itemIndex + 1
      navigate(`/module/${moduleId}/lesson/${lessonId}`)
    }
    
    console.log(`Lesson type: ${lesson.type}, Link: ${lesson.link}`)
  }

  const getContentIcon = (type) => {
    switch (type) {
      case "video":
        return <Video className="w-4 h-4" />
      case "reading":
        return <FileText className="w-4 h-4" />
      case "quiz":
        return <BookOpen className="w-4 h-4" />
      default:
        return <BookOpen className="w-4 h-4" />
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100 p-6">
      <div className="max-w-6xl mx-auto space-y-6 animate-slide-in-up">
        {/* Welcome Header */}
        <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-8 border border-purple-200/50 shadow-xl">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 bg-clip-text text-transparent">
                {dashboardConfig.welcomeMessage.title}
              </h1>
              <p className="text-gray-600 mt-3 text-lg">{dashboardConfig.welcomeMessage.subtitle}</p>
            </div>
            <div className="flex items-center space-x-6 text-sm text-gray-500">
              <div className="flex items-center space-x-2 bg-purple-50 px-4 py-2 rounded-full">
                <Users className="w-5 h-5 text-purple-600" />
                <span className="font-medium">{dashboardConfig.stats.totalStudents}</span>
              </div>
              <div className="flex items-center space-x-2 bg-yellow-50 px-4 py-2 rounded-full">
                <Star className="w-5 h-5 text-yellow-500 fill-current" />
                <span className="font-medium">{dashboardConfig.stats.rating}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Modules Grid */}
        <div className="grid gap-8">
          {modules.map((module, index) => (
            <Card
              key={module.id}
              className="bg-white/90 backdrop-blur-sm border-purple-200/50 shadow-xl hover:shadow-2xl transition-all duration-300 rounded-2xl overflow-hidden animate-slide-in-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <CardHeader className="pb-4 bg-gradient-to-r from-purple-600/5 to-indigo-600/5">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <CardTitle className="text-2xl font-bold text-gray-800 flex items-center space-x-3">
                      <div className="p-2 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-xl shadow-lg">
                        <BookOpen className="w-6 h-6 text-white" />
                      </div>
                      <span>{module.title}</span>
                    </CardTitle>
                    <CardDescription className="text-gray-600 mt-2 text-base">
                      {module.description}
                    </CardDescription>
                  </div>
                  <Button
                    variant="ghost"
                    size="lg"
                    onClick={() => toggleModule(module.id)}
                    className="hover:bg-purple-100 transition-colors rounded-xl p-3"
                  >
                    {expandedModules[module.id] ? (
                      <ChevronDown className="w-6 h-6 text-purple-600" />
                    ) : (
                      <ChevronRight className="w-6 h-6 text-purple-600" />
                    )}
                  </Button>
                </div>

                {/* Enhanced Progress Bar */}
                <div className="mt-6">
                  <div className="flex justify-between items-center text-sm text-gray-600 mb-3">
                    <div className="flex items-center space-x-2">
                      <CheckCircle2 className="w-4 h-4 text-green-500" />
                      <span className="font-medium">
                        {module.completedLessons}/{module.totalLessons} lessons completed
                      </span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="text-lg font-bold text-purple-600">{module.progress}%</span>
                    </div>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3 shadow-inner">
                    <div
                      className="bg-gradient-to-r from-purple-500 via-indigo-500 to-blue-500 h-3 rounded-full transition-all duration-700 ease-out shadow-lg relative overflow-hidden"
                      style={{ width: `${module.progress}%` }}
                    >
                      <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
                    </div>
                  </div>
                </div>
              </CardHeader>

              {/* Expandable Content */}
              {expandedModules[module.id] && (
                <CardContent className="pt-2 pb-6 animate-slide-in-up">
                  <div className="space-y-4">
                    {module.content.map((item, itemIndex) => (
                      <div
                        key={itemIndex}
                        className={`group flex items-center justify-between p-5 rounded-xl border-2 transition-all duration-300 hover:shadow-lg ${
                          item.completed
                            ? "bg-gradient-to-r from-green-50 to-emerald-50 border-green-200 shadow-sm"
                            : "bg-gradient-to-r from-gray-50 to-slate-50 border-gray-200 hover:from-purple-50 hover:to-indigo-50 hover:border-purple-300"
                        }`}
                      >
                        <div className="flex items-center space-x-4">
                          {/* Custom Checkbox */}
                          <div
                            className={`relative w-6 h-6 rounded-lg border-2 cursor-pointer transition-all duration-200 flex items-center justify-center ${
                              item.completed
                                ? "bg-green-500 border-green-500 shadow-lg"
                                : "border-gray-300 hover:border-purple-400 hover:shadow-md"
                            }`}
                            onClick={() => toggleCompletion(module.id, itemIndex)}
                          >
                            {item.completed && (
                              <Check className="w-4 h-4 text-white animate-in fade-in duration-200" />
                            )}
                          </div>

                          <div
                            className={`p-3 rounded-xl shadow-md ${
                              item.completed 
                                ? "bg-green-100 text-green-600" 
                                : "bg-purple-100 text-purple-600 group-hover:bg-indigo-100 group-hover:text-indigo-600"
                            }`}
                          >
                            {getContentIcon(item.type)}
                          </div>
                          <div>
                            <h4 className={`font-semibold text-lg ${
                              item.completed ? "text-green-800" : "text-gray-800"
                            }`}>
                              {item.title}
                            </h4>
                            <div className="flex items-center space-x-2 text-sm text-gray-500 mt-1">
                              <Clock className="w-4 h-4" />
                              <span className="font-medium">{item.duration}</span>
                              {item.completed && (
                                <span className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium">
                                  Completed
                                </span>
                              )}
                              {/* Show video indicator */}
                              {item.type === "video" && (
                                <span className="px-2 py-1 bg-red-100 text-red-700 rounded-full text-xs font-medium">
                                  Video
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                        <Button
                          size="lg"
                          variant={item.completed ? "outline" : "default"}
                          className={
                            item.completed
                              ? "border-green-300 text-green-600 hover:bg-green-50 px-6 py-2"
                              : "bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white px-6 py-2 shadow-lg"
                          }
                          onClick={() => startLesson(module.id, itemIndex)}
                        >
                          {item.completed ? "Review" : (item.type === "video" ? "Watch" : "Start")}
                        </Button>
                      </div>
                    ))}
                  </div>
                </CardContent>
              )}
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Dashboard