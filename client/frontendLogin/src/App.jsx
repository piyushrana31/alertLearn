"use client"
import { BrowserRouter as Router, Routes, Route, useNavigate } from "react-router-dom";
import { Button } from "./components/ui/button";
import { Sparkles, LogIn, UserPlus } from "lucide-react";
import Page2 from "./components/login/Page2";
import ThemeToggle from "./components/ui/ThemeToggle";
import LoginStu from "./components/login/LoginStu"; 
import LoginTeacher from "./components/login/LoginTeacher";
import LoginParent from "./components/login/LoginParent";
import LoginGovt from "./components/login/LoginGovt";
import LoginEdu from "./components/login/LoginEdu";
import Register from "./components/login/Register";
import { ThemeProvider, useTheme } from "./contexts/ThemeContext";
import Layout1 from "./components/Std/Layout1" 
import Layout2 from "./components/teacher/Layout2" 
import Layout3 from "./components/parent/Layout3" 
import Layout4 from "./components/govt/Layout4" 
import Layout5 from "./components/edu/Layout5" 
import LessonPage from "./components/LessonPage";
import StudentDashboard from "./Student/StudentDashboard"
import StudentTest from "./Student/StudentTest"
import StudentContact from "./Student/StudentContact"
import TeacherDashboard from "./Teacher/TeacherDashboard";
import TeacherTests from "./Teacher/TeacherTest";
import TeacherContact from "./Teacher/TeacherContact";
import ParentDashboard from "./Parent/ParentDashboard";
import ParentTests from "./Parent/ParentTest";
import ParentContact from "./Parent/ParentContact";
import GovtDashboard from "./Govt/GovtDashboard";
import GovtCurriculumReview from "./Govt/GovtCurriculumReview";
import GovtContact from "./Govt/GovtContact";
import EduDashboard from "./Edu/EduDashboard";
import EduCurriculumReview from "./Edu/EduCurriculumReview"; // New curriculum review component
import EduContact from "./Edu/EduContact";
import TestSelection from './pages/TestSelection';
import StudentModules from "./Student/StudentModules";


function Page1() {
  const navigate = useNavigate(); 
  const { darkMode } = useTheme();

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
          {[...Array(20)].map((_, i) => (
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
        <div className="w-full max-w-md space-y-6 animate-slide-in-up delay-75">
          <div className="text-center space-y-4 mb-8">
            <div className="mx-auto w-20 h-20 bg-gradient-to-br from-purple-600 to-indigo-600 rounded-full flex items-center justify-center animate-pulse-glow">
              <Sparkles className="w-10 h-10 text-white" />
            </div>
            <h2 className={`text-3xl font-bold transition-colors duration-500 ${
              darkMode 
                ? 'bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent' 
                : 'bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent'
            }`}>
              Welcome to AltLearn-Network
            </h2>
            <p className={`text-lg transition-colors duration-500 ${
              darkMode ? 'text-gray-300' : 'text-gray-600'
            }`}>
              Your gateway to innovative learning experiences
            </p>
          </div>

          {/* Buttons */}
          <div className="space-y-4">
            <Button
              className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white font-semibold py-4 text-lg transition-all duration-300 hover:scale-105 animate-gradient"
              size="lg"
              onClick={() => navigate("/page2")}
            >
              <LogIn className="w-5 h-5 mr-2" />
              Log In
            </Button>

            <Button
              variant="outline"
              className={`w-full border-2 font-semibold py-4 text-lg transition-all duration-300 hover:scale-105 ${
                darkMode
                  ? 'border-purple-400 hover:bg-purple-600 hover:text-white hover:border-purple-600 text-purple-400 bg-transparent'
                  : 'border-purple-300 hover:bg-purple-600 hover:text-white hover:border-purple-600 text-purple-600 bg-transparent'
              }`}
              size="lg"
              onClick={() => navigate("/register")}
            >
              <UserPlus className="w-5 h-5 mr-2" />
              Register
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
}



function App() {
  return (
    <ThemeProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Page1 />} />
          <Route path="/page2" element={<Page2 />} />
          <Route path="/login1" element={<LoginStu />} />
          <Route path="/login2" element={<LoginTeacher />} />
          <Route path="/login3" element={<LoginParent />} />
          <Route path="/login4" element={<LoginGovt />} />
          <Route path="/login5" element={<LoginEdu />} />
          <Route path="/register" element={<Register />} />

          <Route element={<Layout1 />}>
            <Route path="/dashboard1" element={<StudentDashboard />} />
            <Route path="/tests1" element={<StudentTest />} />
            <Route path="/contact1" element={<StudentContact />} />
            {/* New route to handle the lesson pages */}
            <Route path="/student-modules" element={<StudentModules />} />
            <Route path="/module/:moduleId/lesson/:lessonId" element={<LessonPage />} />
          </Route>
          <Route element={<Layout2 />}>
            <Route path="/dashboard2" element={<TeacherDashboard />} />
            <Route path="/tests2" element={<TeacherTests />} />
            <Route path="/contact2" element={<TeacherContact />} />
          </Route>
          <Route element={<Layout3 />}>
            <Route path="/dashboard3" element={<ParentDashboard />} />
            <Route path="/tests3" element={<ParentTests />} />
            <Route path="/contact3" element={<ParentContact />} />
          </Route>
          <Route element={<Layout4 />}>
            <Route path="/dashboard4" element={<GovtDashboard />} />
            <Route path="/curriculum4" element={<GovtCurriculumReview />} />
            <Route path="/contact4" element={<GovtContact />} />
          </Route>
          <Route element={<Layout5 />}>
            <Route path="/dashboard5" element={<EduDashboard />} />
            <Route path="/curriculum5" element={<EduCurriculumReview />} />
            <Route path="/contact5" element={<EduContact />} />
          </Route>
          <Route path="/test-selection" element={<TestSelection />} />
          <Route path="/modules" element={<StudentModules />} />
        </Routes>
      </Router>
    </ThemeProvider>
  );
}

export default App;