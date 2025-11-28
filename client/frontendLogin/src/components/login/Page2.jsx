"use client"

import { useState } from "react"
import { Button } from "../ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select"
import { Label } from "../ui/label"
import { GraduationCap, Users, Shield, Building, BookOpen, Sparkles } from "lucide-react"
import { useNavigate } from "react-router-dom"
import ThemeToggle from "../ui/ThemeToggle";
import { useTheme } from "../../contexts/ThemeContext";

function Page2() {
  const navigate = useNavigate();
  const { darkMode } = useTheme();
  const [selectedRole, setSelectedRole] = useState("Student")

  const roleIcons = {
    "Teacher/Admin": Shield,
    Student: GraduationCap,
    "Parent/Guardian": Users,
    "Govt. Dept.": Building,
    "Educational Institution": BookOpen,
  }

  const getRoleIcon = (role) => {
    const IconComponent = roleIcons[role] || GraduationCap
    return <IconComponent className="w-5 h-5" />
  }

  // Navigation logic based on selected role
  const handleRoleNavigation = () => {
    const roleRoutes = {
      "Student": "/login1",
      "Teacher/Admin": "/login2", 
      "Parent/Guardian": "/login3",
      "Govt. Dept.": "/login4",
      "Educational Institution": "/login5"
    }
    
    navigate(roleRoutes[selectedRole] || "/login1")
  }

  return (
    <div className={`min-h-screen transition-all duration-700 relative overflow-hidden ${
      darkMode 
        ? 'bg-gradient-to-br from-gray-900 via-purple-900 to-indigo-900' 
        : 'bg-gradient-to-br from-slate-50 via-purple-50 to-indigo-100'
    }`}>
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Light mode elements */}
        <div className={`transition-opacity duration-700 ${darkMode ? 'opacity-0' : 'opacity-100'}`}>
          <div className="absolute top-20 left-10 w-32 h-32 bg-purple-200/30 rounded-full animate-float delay-100"></div>
          <div className="absolute top-40 right-20 w-24 h-24 bg-indigo-200/40 rounded-full animate-float delay-300"></div>
          <div className="absolute bottom-32 left-1/4 w-40 h-40 bg-purple-100/20 rounded-full animate-float delay-500"></div>
          <div className="absolute bottom-20 right-10 w-28 h-28 bg-indigo-200/30 rounded-full animate-float delay-200"></div>
          <div className="absolute top-1/3 left-1/3 w-64 h-64 bg-gradient-to-r from-purple-300/20 to-indigo-300/20 rounded-full blur-3xl animate-pulse-glow"></div>
          <div className="absolute bottom-1/3 right-1/3 w-48 h-48 bg-gradient-to-r from-indigo-200/15 to-purple-200/15 rounded-full blur-2xl animate-pulse-glow delay-300"></div>
        </div>

        {/* Dark mode elements */}
        <div className={`transition-opacity duration-700 ${darkMode ? 'opacity-100' : 'opacity-0'}`}>
          <div className="absolute top-20 left-10 w-32 h-32 bg-purple-500/20 rounded-full animate-float delay-100"></div>
          <div className="absolute top-40 right-20 w-24 h-24 bg-indigo-500/30 rounded-full animate-float delay-300"></div>
          <div className="absolute bottom-32 left-1/4 w-40 h-40 bg-purple-400/15 rounded-full animate-float delay-500"></div>
          <div className="absolute bottom-20 right-10 w-28 h-28 bg-indigo-500/20 rounded-full animate-float delay-200"></div>
          <div className="absolute top-1/3 left-1/3 w-64 h-64 bg-gradient-to-r from-purple-600/15 to-indigo-600/15 rounded-full blur-3xl animate-pulse-glow"></div>
          <div className="absolute bottom-1/3 right-1/3 w-48 h-48 bg-gradient-to-r from-indigo-500/10 to-purple-500/10 rounded-full blur-2xl animate-pulse-glow delay-300"></div>

          {/* Stars for dark mode */}
          {[...Array(15)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-white rounded-full animate-pulse"
              style={{
                top: `${Math.random() * 80 + 10}%`,
                left: `${Math.random() * 80 + 10}%`,
                animationDelay: `${Math.random() * 3}s`,
              }}
            ></div>
          ))}
        </div>
      </div>

      {/* Header */}
      <header className="relative z-10 flex justify-between items-center p-6">
        <div className="flex items-center space-x-3 animate-slide-in-left">
          <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-indigo-600 rounded-lg flex items-center justify-center animate-pulse-glow">
            <Sparkles className="w-6 h-6 text-white" />
          </div>
          <h1 className={`text-2xl font-bold transition-colors duration-500 ${
            darkMode 
              ? 'bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent' 
              : 'bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent'
          }`}>
            AltLearn-Network
          </h1>
        </div>

        <div className="flex items-center gap-4 animate-slide-in-right">
          <ThemeToggle />
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 flex flex-col items-center justify-center min-h-[calc(100vh-120px)] px-4">
        {/* Role Selection Card */}
        <Card className={`rounded-2xl w-full max-w-md mb-8 animate-slide-in-up delay-200 hover:shadow-2xl transition-all duration-500 ${
          darkMode
            ? 'border-purple-500/50 bg-gray-800/80 backdrop-blur-sm shadow-2xl shadow-purple-900/50'
            : 'border-purple-200/50 bg-white/80 backdrop-blur-sm'
        }`}>
          <CardHeader className="text-center space-y-4">
            <div className="mx-auto w-16 h-16 bg-gradient-to-br from-purple-600 to-indigo-600 rounded-full flex items-center justify-center animate-pulse-glow">
              {getRoleIcon(selectedRole)}
            </div>
            <CardTitle className={`text-2xl font-bold transition-colors duration-500 ${
              darkMode ? 'text-white' : 'text-gray-800'
            }`}>
              You are
            </CardTitle>
            <CardDescription className={`transition-colors duration-500 ${
              darkMode ? 'text-gray-300' : 'text-gray-600'
            }`}>
              Select your role to get started with AltLearn-Network
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="role-select" className={`text-sm font-medium mb-5 transition-colors duration-500 ${
                darkMode ? 'text-gray-200' : 'text-gray-700'
              }`}>
                Choose your role
              </Label>
              <Select value={selectedRole} onValueChange={setSelectedRole}>
                <SelectTrigger
                  id="role-select"
                  className={`w-full hover:border-2 hover:border-purple-300 transition-colors duration-300 mt-2 ${
                    darkMode 
                      ? 'bg-gray-700/50 border-gray-600 text-white hover:bg-gray-600/50' 
                      : 'bg-white border-gray-300 text-gray-900'
                  }`}>
                  <SelectValue placeholder="Select your role" />
                </SelectTrigger>
                <SelectContent className={darkMode ? 'bg-gray-800 border-gray-600' : 'bg-purple-200'}>
                  <SelectItem value="Teacher/Admin" className={`transition-colors duration-300 ${
                    darkMode ? 'hover:bg-gray-700 hover:text-white text-gray-200' : 'hover:bg-purple-800 hover:text-white'
                  }`}>
                    <div className="flex items-center space-x-2">
                      <Shield className="w-4 h-4" />
                      <span>Teacher/Admin</span>
                    </div>
                  </SelectItem>
                  <SelectItem value="Student" className={`transition-colors duration-300 ${
                    darkMode ? 'hover:bg-gray-700 hover:text-white text-gray-200' : 'hover:bg-purple-800 hover:text-white'
                  }`}>
                    <div className="flex items-center space-x-2">
                      <GraduationCap className="w-4 h-4" />
                      <span>Student</span>
                    </div>
                  </SelectItem>
                  <SelectItem value="Parent/Guardian" className={`transition-colors duration-300 ${
                    darkMode ? 'hover:bg-gray-700 hover:text-white text-gray-200' : 'hover:bg-purple-800 hover:text-white'
                  }`}>
                    <div className="flex items-center space-x-2">
                      <Users className="w-4 h-4" />
                      <span>Parent/Guardian</span>
                    </div>
                  </SelectItem>
                  <SelectItem value="Govt. Dept." className={`transition-colors duration-300 ${
                    darkMode ? 'hover:bg-gray-700 hover:text-white text-gray-200' : 'hover:bg-purple-800 hover:text-white'
                  }`}>
                    <div className="flex items-center space-x-2">
                      <Building className="w-4 h-4" />
                      <span>Govt. Dept.</span>
                    </div>
                  </SelectItem>
                  <SelectItem value="Educational Institution" className={`transition-colors duration-300 ${
                    darkMode ? 'hover:bg-gray-700 hover:text-white text-gray-200' : 'hover:bg-purple-800 hover:text-white'
                  }`}>
                    <div className="flex items-center space-x-2">
                      <BookOpen className="w-4 h-4" />
                      <span>Educational Institution</span>
                    </div>
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Button
              className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white font-semibold py-3 transition-all duration-300 hover:scale-105 animate-gradient"
              size="lg"
              onClick={handleRoleNavigation}
            >
              Continue as {selectedRole}
            </Button>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}

export default Page2