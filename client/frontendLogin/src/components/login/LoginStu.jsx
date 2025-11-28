"use client"
import { Button } from "../ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card"
import { Label } from "../ui/label"
import { Sparkles, Mail, Lock, Eye, EyeOff, AlertCircle, CheckCircle } from "lucide-react"
import { useState } from "react"
import { useNavigate } from "react-router-dom"
import ThemeToggle from "../ui/ThemeToggle"
import { useTheme } from "../../contexts/ThemeContext"
import apiService from "../../services/api";


function LoginStu() {
  const [showPassword, setShowPassword] = useState(false)
const [email, setEmail] = useState("")
const [password, setPassword] = useState("")
const [loading, setLoading] = useState(false)        // ← NEW: Loading state
const [error, setError] = useState("")               // ← NEW: Error messages
const [success, setSuccess] = useState("")           // ← NEW: Success messages
const navigate = useNavigate()
const { darkMode } = useTheme()


  const handleSubmit = async (e) => {
  e.preventDefault();
  
  // Clear previous messages
  setError("");
  setSuccess("");
  
  // Basic validation
  if (!email || !password) {
    setError("Please provide both email and password");
    return;
  }
  
  setLoading(true);
  
  try {
    console.log("🔐 Student login attempt:", { email });
    
    // Use the API service (same as teacher login)
    const response = await apiService.login(email, password);
    
    if (response.success) {
      console.log("✅ Student login successful!");
      
      // Check if user is actually a student
      const userRole = response.data.user.role;
      if (userRole !== 'student') {
        throw new Error('Access denied. Student credentials required.');
      }
      
      setSuccess(`Welcome back, ${response.data.user.name}! 🎉`);
      
      // Redirect to student dashboard after showing success
      setTimeout(() => {
        navigate('/dashboard1'); // Student dashboard
      }, 1500);
      
    } else {
      throw new Error(response.message || 'Login failed');
    }
    
  } catch (error) {
    console.error("❌ Student login error:", error);
    setError(error.message || 'Login failed. Please check your credentials.');
  } finally {
    setLoading(false);
  }
};



  return (
    <div className={`min-h-screen transition-all duration-700 relative overflow-hidden ${
      darkMode 
        ? 'bg-gradient-to-br from-gray-900 via-purple-900 to-indigo-900' 
        : 'bg-gradient-to-br from-slate-50 via-purple-50 to-indigo-50'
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
          <Button
            onClick={() => navigate("/")}
            variant="outline"
            className={`transition-all duration-300 hover:scale-105 bg-transparent ${
              darkMode
                ? 'border-purple-600 hover:bg-purple-700 hover:text-white text-gray-200'
                : 'border-purple-300 hover:bg-purple-600 hover:text-white text-gray-900'
            }`}
          >
            Back to Home
          </Button>
        </div>
      </header>
      {/* Main Content */}
      <main className="relative z-10 flex flex-col items-center justify-center min-h-[calc(100vh-120px)] px-4">
        {/* Login Form */}
        <div className="w-full max-w-md animate-slide-in-up delay-75">
          <Card className={`backdrop-blur-sm shadow-xl ${
            darkMode
              ? 'bg-gray-800/80 border-purple-500/50 shadow-2xl shadow-purple-900/50'
              : 'bg-white/80 border-purple-200/50'
          }`}>
            <CardHeader className="text-center space-y-4">
              <div className="mx-auto w-16 h-16 bg-gradient-to-br from-purple-600 to-indigo-600 rounded-full flex items-center justify-center animate-pulse-glow">
                <Sparkles className="w-8 h-8 text-white" />
              </div>
              <CardTitle className={`text-2xl font-bold transition-colors duration-500 ${
                darkMode ? 'text-white' : 'text-gray-800'
              }`}>
                Welcome Back
              </CardTitle>
              <CardDescription className={darkMode ? 'text-gray-300' : 'text-gray-600'}>
                Sign in to your Student's account
              </CardDescription>
            </CardHeader>
            <CardContent>
              {/* Error Message */}
              {error && (
                <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 rounded-lg text-sm flex items-center space-x-2">
                  <AlertCircle className="w-4 h-4" />
                  <span>{error}</span>
                </div>
              )}
              
              {/* Success Message */}
              {success && (
                <div className="mb-4 p-3 bg-green-50 border border-green-200 text-green-700 rounded-lg text-sm flex items-center space-x-2">
                  <CheckCircle className="w-4 h-4" />
                  <span>{success}</span>
                </div>
              )}
              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Email Field */}
                <div className="space-y-2">
                  <Label htmlFor="email" className={`text-sm font-medium ${
                    darkMode ? 'text-gray-200' : 'text-gray-700'
                  }`}>
                    Email Address
                  </Label>
                  <div className="relative">
                    <Mail className={`absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 ${
                      darkMode ? 'text-gray-400' : 'text-gray-400'
                    }`} />
                    <input
                      id="email"
                      type="email"
                      value={email}
                      disabled={loading}
                      onChange={(e) => setEmail(e.target.value)}
                      className={`w-full pl-10 pr-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300 ${
                        darkMode 
                          ? 'bg-gray-700/50 border-gray-600 text-gray-100 placeholder-gray-400'
                          : 'bg-white/50 border-purple-200 text-gray-900 placeholder-gray-400'
                      }`}
                      placeholder="Enter your email"
                      required
                    />
                  </div>
                </div>
                {/* Password Field */}
                <div className="space-y-2">
                  <Label htmlFor="password" className={`text-sm font-medium ${
                    darkMode ? 'text-gray-200' : 'text-gray-700'
                  }`}>
                    Password
                  </Label>
                  <div className="relative">
                    <Lock className={`absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 ${
                      darkMode ? 'text-gray-400' : 'text-gray-400'
                    }`} />
                    <input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      value={password}
                      disabled={loading}
                      onChange={(e) => setPassword(e.target.value)}
                      className={`w-full pl-10 pr-12 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300 ${
                        darkMode
                          ? 'bg-gray-700/50 border-gray-600 text-gray-100 placeholder-gray-400'
                          : 'bg-white/50 border-purple-200 text-gray-900 placeholder-gray-400'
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
                {/* Remember Me & Forgot Password */}
                <div className="flex items-center justify-between text-sm">
                  <label className="flex items-center space-x-2 cursor-pointer">
                    <input
                      type="checkbox"
                      className={`w-4 h-4 rounded focus:ring-purple-500 ${
                        darkMode ? 'text-purple-400 border-gray-600 bg-gray-700' : 'text-purple-600 border-purple-300'
                      }`}
                    />
                    <span className={darkMode ? 'text-gray-300' : 'text-gray-600'}>Remember me</span>
                  </label>
                  <a
                    href="#"
                    className={`transition-colors ${
                      darkMode ? 'text-purple-400 hover:text-purple-500' : 'text-purple-600 hover:text-purple-700'
                    }`}
                  >
                    Forgot password?
                  </a>
                </div>
                {/* Login Button */}
                <Button 
                  type="submit" 
                  className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                  disabled={loading}
                  >
                  {loading ? (
                    <div className="flex items-center justify-center space-x-2">
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      <span>Signing in...</span>
                    </div>
                  ) : (
                    "Sign In 🚀"
                  )}
                </Button>
              </form>
              {/* Sign Up Link */}
              <div className={`text-center pt-4 border-t transition-colors ${
                darkMode ? 'border-purple-700' : 'border-purple-100'
              }`}>
                <p className={darkMode ? 'text-gray-300' : 'text-gray-600'}>
                  Don't have an account?{" "}
                  <button
                    type="button"
                    onClick={() => navigate("/register")}
                    className={`font-medium transition-colors ${
                      darkMode ? 'text-purple-400 hover:text-purple-500' : 'text-purple-600 hover:text-purple-700'
                    }`}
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

export default LoginStu
