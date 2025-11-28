
"use client"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card"
import { Button } from "../components/ui/button"
import { Badge } from "../components/ui/badge"
import { Progress } from "../components/ui/progress"
import { useState, useEffect } from "react"
import {
  FileText,
  TrendingUp,
  Clock,
  Award,
  CheckCircle,
  AlertCircle,
  Calendar,
  Target,
  BarChart3,
  Play,
  Trophy,
  Star,
  Zap,
  Shield,
  Users,
  Timer,
  Brain,
  Medal,
  Flame,
  Map
} from "lucide-react"
import { 
  testsPageConfig, 
  upcomingTests, 
  recentResults, 
  scoreConfig,
  gameConfig,
  streakConfig,
  achievements
} from "../parentData/testData"

function Tests() {
  const [userStats, setUserStats] = useState({
    currentStreak: 5,
    totalXP: 2340,
    level: 8,
    rank: "Safety Champion",
    completedTests: 12,
    averageScore: 82,
    badges: ["first-test", "streak-master", "quick-responder", "preparedness-expert"]
  })

  const [selectedCategory, setSelectedCategory] = useState("all")
  const [showAchievements, setShowAchievements] = useState(false)

  const getScoreColor = (percentage) => {
    if (percentage >= scoreConfig.excellent.threshold)
      return `${scoreConfig.excellent.textColor} ${scoreConfig.excellent.bgColor}`
    if (percentage >= scoreConfig.good.threshold) 
      return `${scoreConfig.good.textColor} ${scoreConfig.good.bgColor}`
    if (percentage >= scoreConfig.average.threshold)
      return `${scoreConfig.average.textColor} ${scoreConfig.average.bgColor}`
    return `${scoreConfig.poor.textColor} ${scoreConfig.poor.bgColor}`
  }

  const getProgressColor = (percentage) => {
    if (percentage >= scoreConfig.excellent.threshold) return scoreConfig.excellent.progressColor
    if (percentage >= scoreConfig.good.threshold) return scoreConfig.good.progressColor
    if (percentage >= scoreConfig.average.threshold) return scoreConfig.average.progressColor
    return scoreConfig.poor.progressColor
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case "excellent":
        return <Award className="w-4 h-4 text-green-600" />
      case "good":
        return <CheckCircle className="w-4 h-4 text-blue-600" />
      case "needs-improvement":
        return <AlertCircle className="w-4 h-4 text-yellow-600" />
      default:
        return <FileText className="w-4 h-4" />
    }
  }

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case "Beginner":
        return "bg-green-100 text-green-700"
      case "Intermediate":
        return "bg-yellow-100 text-yellow-700"
      case "Advanced":
        return "bg-red-100 text-red-700"
      default:
        return "bg-gray-100 text-gray-700"
    }
  }

  const getXPProgress = () => {
    const currentLevelXP = userStats.level * 300
    const nextLevelXP = (userStats.level + 1) * 300
    const progress = ((userStats.totalXP % 300) / 300) * 100
    return progress
  }

  const filteredTests = selectedCategory === "all" 
    ? upcomingTests 
    : upcomingTests.filter(test => test.category === selectedCategory)

  const categories = ["all", "preparedness", "natural-disasters", "man-made", "recovery"]

  return (
    <div className="space-y-6 animate-slide-in-up min-h-screen bg-gradient-to-br from-purple-50 to-indigo-50">
      {/* Gamified Header with Stats */}
      <div className="bg-white/90 backdrop-blur-sm rounded-xl p-6 border border-purple-200/50 shadow-xl">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">
              {testsPageConfig.header.title}
            </h1>
            <p className="text-gray-600 mt-2">{testsPageConfig.header.subtitle}</p>
          </div>

          {/* User Stats Dashboard */}
          <div className="flex flex-wrap gap-4">
            <div className="bg-gradient-to-r from-purple-600 to-indigo-600 rounded-lg p-4 text-white min-w-32">
              <div className="flex items-center gap-2 mb-2">
                <Zap className="w-4 h-4" />
                <span className="text-sm font-medium">XP</span>
              </div>
              <p className="text-2xl font-bold">{userStats.totalXP}</p>
              <p className="text-xs opacity-80">Level {userStats.level}</p>
            </div>

            <div className="bg-gradient-to-r from-orange-500 to-red-500 rounded-lg p-4 text-white min-w-32">
              <div className="flex items-center gap-2 mb-2">
                <Flame className="w-4 h-4" />
                <span className="text-sm font-medium">Streak</span>
              </div>
              <p className="text-2xl font-bold">{userStats.currentStreak}</p>
              <p className="text-xs opacity-80">Days Active</p>
            </div>

            <div className="bg-gradient-to-r from-green-500 to-teal-500 rounded-lg p-4 text-white min-w-32">
              <div className="flex items-center gap-2 mb-2">
                <Trophy className="w-4 h-4" />
                <span className="text-sm font-medium">Rank</span>
              </div>
              <p className="text-lg font-bold">{userStats.rank}</p>
              <p className="text-xs opacity-80">{userStats.averageScore}% avg</p>
            </div>
          </div>
        </div>

        {/* XP Progress Bar */}
        <div className="mt-4">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm text-gray-600">Progress to Level {userStats.level + 1}</span>
            <span className="text-sm text-gray-600">{Math.round(getXPProgress())}%</span>
          </div>
          <Progress value={getXPProgress()} className="h-2 bg-gray-200">
            <div 
              className="h-full bg-gradient-to-r from-purple-600 to-indigo-600 rounded-full transition-all duration-500"
              style={{ width: `${getXPProgress()}%` }}
            />
          </Progress>
        </div>
      </div>

      {/* Category Filter & Quick Actions */}
      <div className="bg-white/80 backdrop-blur-sm rounded-xl p-4 border border-purple-200/50 shadow-lg">
        <div className="flex flex-wrap gap-2 mb-4">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                selectedCategory === category
                  ? "bg-purple-600 text-white shadow-lg"
                  : "bg-gray-100 text-gray-600 hover:bg-purple-100"
              }`}
            >
              {category.charAt(0).toUpperCase() + category.slice(1).replace("-", " ")}
            </button>
          ))}
        </div>

        <div className="flex gap-2">
          <Button 
            variant="outline" 
            onClick={() => setShowAchievements(!showAchievements)}
            className="flex items-center gap-2"
          >
            <Medal className="w-4 h-4" />
            View Achievements
          </Button>
          <Button variant="outline" className="flex items-center gap-2">
            <Users className="w-4 h-4" />
            Leaderboard
          </Button>
          <Button variant="outline" className="flex items-center gap-2">
            <Map className="w-4 h-4" />
            Learning Path
          </Button>
        </div>
      </div>

      {/* Achievements Panel */}
      {showAchievements && (
        <div className="bg-white/90 backdrop-blur-sm rounded-xl p-6 border border-purple-200/50 shadow-xl animate-slide-in-up">
          <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
            <Medal className="w-5 h-5 text-yellow-500" />
            Your Achievements
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {achievements.map((achievement) => (
              <div
                key={achievement.id}
                className={`p-4 rounded-lg border-2 transition-all duration-200 ${
                  userStats.badges.includes(achievement.id)
                    ? "border-yellow-400 bg-yellow-50 shadow-md"
                    : "border-gray-200 bg-gray-50 opacity-60"
                }`}
              >
                <div className="text-center">
                  <div className={`text-3xl mb-2 ${userStats.badges.includes(achievement.id) ? "grayscale-0" : "grayscale"}`}>
                    {achievement.icon}
                  </div>
                  <h4 className="font-semibold text-sm">{achievement.name}</h4>
                  <p className="text-xs text-gray-600 mt-1">{achievement.description}</p>
                  {userStats.badges.includes(achievement.id) && (
                    <Badge className="mt-2 bg-yellow-100 text-yellow-800">Earned!</Badge>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Main Cards */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Gamified Take Test Card */}
        <Card className="bg-white/90 backdrop-blur-sm border-purple-200/50 shadow-xl hover:shadow-2xl transition-all duration-300 animate-slide-in-up">
          <CardHeader className="text-center pb-4">
            <div className="mx-auto w-16 h-16 bg-gradient-to-br from-purple-600 to-indigo-600 rounded-full flex items-center justify-center animate-pulse-glow mb-4 relative">
              <FileText className="w-8 h-8 text-white" />
              <div className="absolute -top-1 -right-1 w-6 h-6 bg-orange-500 rounded-full flex items-center justify-center">
                <span className="text-white text-xs font-bold">{filteredTests.filter(t => t.status === "available").length}</span>
              </div>
            </div>
            <CardTitle className="text-2xl font-bold text-gray-800">{testsPageConfig.takeTestCard.title}</CardTitle>
            <CardDescription className="text-gray-600">{testsPageConfig.takeTestCard.description}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              {filteredTests.map((test, index) => (
                <div
                  key={test.id}
                  className="p-4 rounded-lg border border-gray-200 hover:border-purple-300 transition-all duration-200 hover:shadow-md relative overflow-hidden"
                >
                  {/* Difficulty & XP Rewards */}
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h4 className="font-semibold text-gray-800">{test.title}</h4>
                      <p className="text-sm text-purple-600 font-medium">{test.subject}</p>
                    </div>
                    <div className="flex flex-col gap-2 items-end">
                      <Badge className={getDifficultyColor(test.difficulty)}>
                        {test.difficulty}
                      </Badge>
                      <div className="flex items-center gap-1 text-xs text-orange-600 bg-orange-50 px-2 py-1 rounded">
                        <Zap className="w-3 h-3" />
                        +{test.xpReward} XP
                      </div>
                    </div>
                  </div>

                  {/* Test Info */}
                  <div className="flex items-center flex-wrap gap-4 text-sm text-gray-500 mb-3">
                    <div className="flex items-center space-x-1">
                      <Clock className="w-3 h-3" />
                      <span>{test.duration}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Target className="w-3 h-3" />
                      <span>{test.questions} questions</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Calendar className="w-3 h-3" />
                      <span>Due: {test.dueDate}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Star className="w-3 h-3" />
                      <span>{test.maxPoints} pts</span>
                    </div>
                  </div>

                  {/* Special Features */}
                  {test.features && (
                    <div className="flex gap-2 mb-3">
                      {test.features.map((feature, idx) => (
                        <Badge key={idx} variant="outline" className="text-xs">
                          {feature}
                        </Badge>
                      ))}
                    </div>
                  )}

                  {/* Progress Bar for Attempted Tests */}
                  {test.progress && test.progress > 0 && (
                    <div className="mb-3">
                      <div className="flex justify-between text-xs text-gray-500 mb-1">
                        <span>Progress</span>
                        <span>{test.progress}%</span>
                      </div>
                      <Progress value={test.progress} className="h-2" />
                    </div>
                  )}

                  <Button
                    className={`w-full ${
                      test.status === "available"
                        ? "bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 shadow-lg"
                        : "bg-gray-300 cursor-not-allowed"
                    }`}
                    disabled={test.status !== "available"}
                    onClick={() => {
                      // Navigation logic will go here
                      console.log("Starting test:", test.id)
                    }}
                  >
                    {test.status === "available" ? (
                      <>
                        <Play className="w-4 h-4 mr-2" />
                        {test.progress && test.progress > 0 ? "Continue Test" : testsPageConfig.buttons.startTest}
                      </>
                    ) : (
                      <>
                        <Timer className="w-4 h-4 mr-2" />
                        {testsPageConfig.buttons.notAvailable}
                      </>
                    )}
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Enhanced Results & Analytics Card */}
        <Card className="bg-white/90 backdrop-blur-sm border-purple-200/50 shadow-xl hover:shadow-2xl transition-all duration-300 animate-slide-in-up delay-100">
          <CardHeader className="text-center pb-4">
            <div className="mx-auto w-16 h-16 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-full flex items-center justify-center animate-pulse-glow mb-4">
              <TrendingUp className="w-8 h-8 text-white" />
            </div>
            <CardTitle className="text-2xl font-bold text-gray-800">{testsPageConfig.seeResultsCard.title}</CardTitle>
            <CardDescription className="text-gray-600">{testsPageConfig.seeResultsCard.description}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-3 mb-4">
              <div className="text-center p-3 bg-blue-50 rounded-lg">
                <Brain className="w-6 h-6 text-blue-600 mx-auto mb-1" />
                <p className="text-lg font-bold text-blue-600">{userStats.completedTests}</p>
                <p className="text-xs text-gray-600">Tests Taken</p>
              </div>
              <div className="text-center p-3 bg-green-50 rounded-lg">
                <Trophy className="w-6 h-6 text-green-600 mx-auto mb-1" />
                <p className="text-lg font-bold text-green-600">{userStats.averageScore}%</p>
                <p className="text-xs text-gray-600">Average Score</p>
              </div>
              <div className="text-center p-3 bg-purple-50 rounded-lg">
                <Medal className="w-6 h-6 text-purple-600 mx-auto mb-1" />
                <p className="text-lg font-bold text-purple-600">{userStats.badges.length}</p>
                <p className="text-xs text-gray-600">Badges Earned</p>
              </div>
            </div>

            {/* Recent Results */}
            <div className="space-y-3">
              {recentResults.map((result, index) => (
                <div
                  key={result.id}
                  className="p-4 rounded-lg border border-gray-200 hover:border-purple-300 transition-all duration-200 hover:shadow-md"
                >
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h4 className="font-semibold text-gray-800">{result.title}</h4>
                      <p className="text-sm text-indigo-600 font-medium">{result.subject}</p>
                    </div>
                    <div className="flex items-center space-x-2">
                      {getStatusIcon(result.status)}
                      <span className={`px-2 py-1 rounded-full text-sm font-bold ${getScoreColor(result.percentage)}`}>
                        {result.percentage}%
                      </span>
                      {result.improvement && (
                        <Badge className="bg-green-100 text-green-700 text-xs">
                          +{result.improvement}%
                        </Badge>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-sm text-gray-500 mb-3">
                    <div className="flex items-center space-x-4">
                      <span>
                        {result.score}/{result.maxScore} points
                      </span>
                      <div className="flex items-center space-x-1">
                        <Clock className="w-3 h-3" />
                        <span>{result.duration}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Zap className="w-3 h-3" />
                        <span>+{result.xpEarned} XP</span>
                      </div>
                    </div>
                    <span>{result.completedDate}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2 mb-3">
                    <div
                      className={`h-2 rounded-full transition-all duration-500 ${getProgressColor(result.percentage)}`}
                      style={{ width: `${result.percentage}%` }}
                    ></div>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      className="flex-1 hover:bg-purple-50 hover:border-purple-300 bg-transparent"
                      onClick={() => {
                        // Navigation to detailed results
                        console.log("Viewing detailed results for:", result.id)
                      }}
                    >
                      <BarChart3 className="w-4 h-4 mr-2" />
                      {testsPageConfig.buttons.viewResults}
                    </Button>
                    {result.canRetake && (
                      <Button
                        variant="outline"
                        className="flex-1 hover:bg-green-50 hover:border-green-300"
                      >
                        <Play className="w-4 h-4 mr-2" />
                        Retake
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <Button 
              className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700"
              onClick={() => {
                // Navigation to full analytics dashboard
                console.log("Opening full analytics dashboard")
              }}
            >
              <BarChart3 className="w-4 h-4 mr-2" />
              View Full Analytics Dashboard
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default Tests
