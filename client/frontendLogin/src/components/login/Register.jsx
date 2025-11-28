"use client"
import { Button } from "../ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card"
import { Label } from "../ui/label"
import { Sparkles, Mail, Lock, Eye, EyeOff, User, AlertCircle, CheckCircle, Loader2 } from "lucide-react"
import { useState } from "react"
import { useNavigate } from "react-router-dom";
import ThemeToggle from "../ui/ThemeToggle"
import { useTheme } from "../../contexts/ThemeContext"

function Register() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [firstName, setFirstName] = useState("")
  const [lastName, setLastName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [role, setRole] = useState("student") // Default role
  
  // Additional Teacher Fields
  const [school, setSchool] = useState("")
  const [experience, setExperience] = useState("")
  const [qualification, setQualification] = useState("")
  
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")
  
  const { darkMode } = useTheme()

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    // Clear previous messages
    setError("")
    setSuccess("")
    
    // Validation
    if (!firstName || !lastName || !email || !password || !confirmPassword) {
      setError("Please fill in all fields")
      return
    }
    
    if (password !== confirmPassword) {
      setError("Passwords do not match")
      return
    }
    
    if (password.length < 6) {
      setError("Password must be at least 6 characters long")
      return
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      setError("Please enter a valid email address")
      return
    }
    
    setLoading(true)
    
    try {
      console.log("🔄 Registering user with backend...", { firstName, lastName, email, role })
      
      // Prepare registration data
      const registrationData = {
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        email: email.trim().toLowerCase(),
        password,
        role
      };

      // Add teacher-specific fields if role is teacher
      if (role === 'teacher') {
        registrationData.school = school.trim();
        registrationData.experience = experience;
        registrationData.qualification = qualification.trim();
      }
      
      // Call backend registration API
      const response = await fetch('http://localhost:5000/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(registrationData),
      })
      
      const data = await response.json()
      console.log("📡 Registration response:", data)
      
      if (data.success) {
        setSuccess(`🎉 Account created successfully! Welcome, ${firstName}!`)
        
        // Auto-login after successful registration
        localStorage.setItem('authToken', data.token)
        localStorage.setItem('userRole', data.data.user.role)
        localStorage.setItem('userId', data.data.user.id)
        localStorage.setItem('userName', `${data.data.user.firstName} ${data.data.user.lastName}`)
        
        // Redirect to appropriate dashboard after 2 seconds
        setTimeout(() => {
          if (role === 'student') {
            navigate('/dashboard1')
          } else if (role === 'teacher') {
            navigate('/dashboard2')
          } else {
            navigate('/dashboard')
          }
        }, 2000)
        
      } else {
        setError(data.message || 'Registration failed. Please try again.')
      }
      
    } catch (error) {
      console.error("❌ Registration error:", error)
      setError('Network error. Please make sure the server is running and try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className={`min-h-screen flex items-center justify-center p-4 transition-colors duration-200 ${
      darkMode ? 'bg-gray-900' : 'bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100'
    }`}>
      <div className="w-full max-w-md">
        <div className="flex justify-end mb-4">
          <ThemeToggle />
        </div>
        
        <Card className={`shadow-2xl ${darkMode ? 'bg-gray-800' : 'bg-white/80'} backdrop-blur-sm border-0`}>
          <CardHeader className="space-y-1 text-center">
            <div className="flex justify-center mb-4">
              <div className="p-3 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-full">
                <Sparkles className="w-8 h-8 text-white" />
              </div>
            </div>
            <CardTitle className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              Create Account
            </CardTitle>
            <CardDescription className={darkMode ? 'text-gray-400' : 'text-gray-600'}>
              Join AlertLearn Network today
            </CardDescription>
          </CardHeader>
          
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              
              {/* Error/Success Messages */}
              {error && (
                <div className="flex items-center p-3 text-sm text-red-600 bg-red-50 dark:bg-red-900/30 dark:text-red-400 rounded-md">
                  <AlertCircle className="w-4 h-4 mr-2" />
                  {error}
                </div>
              )}
              
              {success && (
                <div className="flex items-center p-3 text-sm text-green-600 bg-green-50 dark:bg-green-900/30 dark:text-green-400 rounded-md">
                  <CheckCircle className="w-4 h-4 mr-2" />
                  {success}
                </div>
              )}
              
              {/* Name Fields */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="firstName" className={darkMode ? 'text-gray-300' : 'text-gray-700'}>
                    First Name
                  </Label>
                  <div className="relative">
                    <User className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <input
                      id="firstName"
                      placeholder="John"
                      type="text"
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      disabled={loading}
                      className={`pl-10 w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 ${
                        darkMode 
                          ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' 
                          : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
                      } ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
                      required
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="lastName" className={darkMode ? 'text-gray-300' : 'text-gray-700'}>
                    Last Name
                  </Label>
                  <div className="relative">
                    <User className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <input
                      id="lastName"
                      placeholder="Doe"
                      type="text"
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      disabled={loading}
                      className={`pl-10 w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 ${
                        darkMode 
                          ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' 
                          : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
                      } ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
                      required
                    />
                  </div>
                </div>
              </div>
              
              {/* Email Field */}
              <div className="space-y-2">
                <Label htmlFor="email" className={darkMode ? 'text-gray-300' : 'text-gray-700'}>
                  Email
                </Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <input
                    id="email"
                    placeholder="your.email@example.com"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    disabled={loading}
                    className={`pl-10 w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 ${
                      darkMode 
                        ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' 
                        : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
                    } ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
                    required
                  />
                </div>
              </div>
              
              {/* Role Selection */}
              <div className="space-y-2">
                <Label htmlFor="role" className={darkMode ? 'text-gray-300' : 'text-gray-700'}>
                  I am a...
                </Label>
                <select
                  id="role"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  disabled={loading}
                  className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 ${
                    darkMode 
                      ? 'bg-gray-700 border-gray-600 text-white' 
                      : 'bg-white border-gray-300 text-gray-900'
                  } ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
                  required
                >
                  <option value="student">🎓 Student</option>
                  <option value="teacher">👩‍🏫 Teacher</option>
                  <option value="parent">👨‍👩‍👧‍👦 Parent</option>
                  <option value="government">🏛️ Government Official</option>
                  <option value="educator">📚 Educator</option>
                </select>
              </div>

              {/* Additional Teacher Fields */}
              {role === 'teacher' && (
                <>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="school" className={darkMode ? 'text-gray-300' : 'text-gray-700'}>
                        School (Optional)
                      </Label>
                      <input
                        id="school"
                        placeholder="Your School Name"
                        type="text"
                        value={school}
                        onChange={(e) => setSchool(e.target.value)}
                        disabled={loading}
                        className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 ${
                          darkMode 
                            ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' 
                            : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
                        } ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="experience" className={darkMode ? 'text-gray-300' : 'text-gray-700'}>
                        Experience (Years)
                      </Label>
                      <input
                        id="experience"
                        placeholder="0"
                        type="number"
                        min="0"
                        max="50"
                        value={experience}
                        onChange={(e) => setExperience(e.target.value)}
                        disabled={loading}
                        className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 ${
                          darkMode 
                            ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' 
                            : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
                        } ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="qualification" className={darkMode ? 'text-gray-300' : 'text-gray-700'}>
                      Qualification (Optional)
                    </Label>
                    <input
                      id="qualification"
                      placeholder="B.Ed, M.Ed, PhD, etc."
                      type="text"
                      value={qualification}
                      onChange={(e) => setQualification(e.target.value)}
                      disabled={loading}
                      className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 ${
                        darkMode 
                          ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' 
                          : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
                      } ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
                    />
                  </div>
                </>
              )}
              
              {/* Password Fields */}
              <div className="space-y-2">
                <Label htmlFor="password" className={darkMode ? 'text-gray-300' : 'text-gray-700'}>
                  Password
                </Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <input
                    id="password"
                    placeholder="••••••••"
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    disabled={loading}
                    className={`pl-10 pr-10 w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 ${
                      darkMode 
                        ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' 
                        : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
                    } ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
                    required
                  />
                  <button
                    type="button"
                    className="absolute right-3 top-3 text-gray-400 hover:text-gray-600"
                    onClick={() => setShowPassword(!showPassword)}
                    disabled={loading}
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="confirmPassword" className={darkMode ? 'text-gray-300' : 'text-gray-700'}>
                  Confirm Password
                </Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <input
                    id="confirmPassword"
                    placeholder="••••••••"
                    type={showConfirmPassword ? "text" : "password"}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    disabled={loading}
                    className={`pl-10 pr-10 w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 ${
                      darkMode 
                        ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' 
                        : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
                    } ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
                    required
                  />
                  <button
                    type="button"
                    className="absolute right-3 top-3 text-gray-400 hover:text-gray-600"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    disabled={loading}
                  >
                    {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>
              
              <Button 
                type="submit" 
                className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white font-semibold py-2 px-4 rounded-md transition-all duration-200"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Creating Account...
                  </>
                ) : (
                  'Create Account'
                )}
              </Button>
            </form>
            
            <div className="mt-4 text-center text-sm">
              <span className={darkMode ? 'text-gray-400' : 'text-gray-600'}>
                Already have an account?{" "}
              </span>
              <button 
                onClick={() => navigate("/choose-role")}
                className="text-purple-600 hover:text-purple-700 font-medium hover:underline"
                disabled={loading}
              >
                Sign in
              </button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default Register
