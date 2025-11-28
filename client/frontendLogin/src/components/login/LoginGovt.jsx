"use client"

import { Button } from "../ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card"
import { Label } from "../ui/label"
import { Sparkles, Mail, Lock, Eye, EyeOff } from "lucide-react"
import { useState } from "react"
import { useNavigate } from "react-router-dom"

// ✅ Correct ThemeContext import
import { useTheme } from "../../contexts/ThemeContext"

function LoginGovt() {
  const [showPassword, setShowPassword] = useState(false)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const navigate = useNavigate()
  const { darkMode } = useTheme()

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log("Login attempt:", { email, password })
  }

  return (
    <div
      className={`min-h-screen relative overflow-hidden transition-colors duration-500 ${
        darkMode
          ? "bg-gradient-to-br from-gray-900 via-purple-900 to-indigo-900"
          : "bg-gradient-to-br from-slate-50 via-purple-50 to-indigo-50"
      }`}
    >
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {darkMode ? (
          <>
            <div className="absolute top-20 left-10 w-32 h-32 bg-purple-800/40 rounded-full animate-float delay-100"></div>
            <div className="absolute top-40 right-20 w-24 h-24 bg-indigo-800/40 rounded-full animate-float delay-300"></div>
            <div className="absolute bottom-32 left-1/4 w-40 h-40 bg-purple-700/30 rounded-full animate-float delay-500"></div>
            <div className="absolute bottom-20 right-10 w-28 h-28 bg-indigo-700/40 rounded-full animate-float delay-200"></div>

            {/* Twinkling stars ✨ */}
            {[...Array(15)].map((_, i) => (
              <div
                key={i}
                className="absolute w-1 h-1 bg-white rounded-full animate-pulse"
                style={{
                  top: `${Math.random() * 100}%`,
                  left: `${Math.random() * 100}%`,
                  animationDuration: `${2 + Math.random() * 3}s`,
                }}
              />
            ))}
          </>
        ) : (
          <>
            <div className="absolute top-20 left-10 w-32 h-32 bg-purple-200/30 rounded-full animate-float delay-100"></div>
            <div className="absolute top-40 right-20 w-24 h-24 bg-indigo-200/40 rounded-full animate-float delay-300"></div>
            <div className="absolute bottom-32 left-1/4 w-40 h-40 bg-purple-100/20 rounded-full animate-float delay-500"></div>
            <div className="absolute bottom-20 right-10 w-28 h-28 bg-indigo-200/30 rounded-full animate-float delay-200"></div>

            {/* Gradient orbs */}
            <div className="absolute top-1/3 left-1/3 w-64 h-64 bg-gradient-to-r from-purple-300/20 to-indigo-300/20 rounded-full blur-3xl animate-pulse-glow"></div>
            <div className="absolute bottom-1/3 right-1/3 w-48 h-48 bg-gradient-to-r from-indigo-200/15 to-purple-200/15 rounded-full blur-2xl animate-pulse-glow delay-300"></div>
          </>
        )}
      </div>

      {/* Header */}
      <header className="relative z-10 flex justify-between items-center p-6">
        <div className="flex items-center space-x-3 animate-slide-in-left">
          <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-indigo-600 rounded-lg flex items-center justify-center animate-pulse-glow">
            <Sparkles className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">
            AltLearn-Network
          </h1>
        </div>

        <div className="animate-slide-in-right">
          <Button
            onClick={() => navigate("/")}
            variant="outline"
            className={`hover:bg-purple-600 hover:text-white transition-all duration-300 hover:scale-105 bg-transparent border-purple-300 ${
              darkMode ? "text-gray-200 border-gray-500" : ""
            }`}
          >
            Back to Home
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 flex flex-col items-center justify-center min-h-[calc(100vh-120px)] px-4">
        <div className="w-full max-w-md animate-slide-in-up delay-75">
          <Card
            className={`backdrop-blur-sm border-purple-200/50 shadow-xl transition-colors duration-500 ${
              darkMode ? "bg-gray-800/80 border-gray-700" : "bg-white/80"
            }`}
          >
            <CardHeader className="text-center space-y-4">
              <div className="mx-auto w-16 h-16 bg-gradient-to-br from-purple-600 to-indigo-600 rounded-full flex items-center justify-center animate-pulse-glow">
                <Sparkles className="w-8 h-8 text-white" />
              </div>
              <CardTitle className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">
                Welcome Back
              </CardTitle>
              <CardDescription
                className={`transition-colors duration-500 ${
                  darkMode ? "text-gray-300" : "text-gray-600"
                }`}
              >
                Sign in to your Govt. Dept. account
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-6">
              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Email */}
                <div className="space-y-2">
                  <Label
                    htmlFor="email"
                    className={`text-sm font-medium ${
                      darkMode ? "text-gray-200" : "text-gray-700"
                    }`}
                  >
                    Email Address
                  </Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      id="email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className={`w-full pl-10 pr-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300 ${
                        darkMode
                          ? "bg-gray-700/50 border-gray-600 text-gray-200 placeholder-gray-400"
                          : "bg-white/50 border border-purple-200"
                      }`}
                      placeholder="Enter your email"
                      required
                    />
                  </div>
                </div>

                {/* Password */}
                <div className="space-y-2">
                  <Label
                    htmlFor="password"
                    className={`text-sm font-medium ${
                      darkMode ? "text-gray-200" : "text-gray-700"
                    }`}
                  >
                    Password
                  </Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className={`w-full pl-10 pr-12 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300 ${
                        darkMode
                          ? "bg-gray-700/50 border-gray-600 text-gray-200 placeholder-gray-400"
                          : "bg-white/50 border border-purple-200"
                      }`}
                      placeholder="Enter your password"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {/* Remember me + Forgot */}
                <div className="flex items-center justify-between text-sm">
                  <label className="flex items-center space-x-2 cursor-pointer">
                    <input
                      type="checkbox"
                      className="w-4 h-4 text-purple-600 border-purple-300 rounded focus:ring-purple-500"
                    />
                    <span
                      className={`${
                        darkMode ? "text-gray-300" : "text-gray-600"
                      }`}
                    >
                      Remember me
                    </span>
                  </label>
                  <a
                    href="#"
                    className="text-purple-600 hover:text-purple-700 transition-colors"
                  >
                    Forgot password?
                  </a>
                </div>

                {/* Sign In */}
                <Button
                  onClick={() => navigate("/dashboard4")}
                  type="submit"
                  className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white font-semibold py-3 text-lg transition-all duration-300 hover:scale-105 animate-gradient"
                >
                  Sign In
                </Button>
              </form>

              {/* Sign Up */}
              <div className="text-center pt-4 border-t border-purple-100">
                <p
                  className={`text-sm ${
                    darkMode ? "text-gray-300" : "text-gray-600"
                  }`}
                >
                  Don't have an account?{" "}
                  <button
                    type="button"
                    onClick={() => navigate("/register")}
                    className="text-purple-600 hover:text-purple-700 font-medium transition-colors"
                  >
                    Sign up here
                  </button>
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}

export default LoginGovt
