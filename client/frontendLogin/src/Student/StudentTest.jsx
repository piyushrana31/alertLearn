"use client"

import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Play, 
  Trophy, 
  Clock, 
  Target, 
  Star, 
  CheckCircle, 
  XCircle, 
  ArrowRight, 
  BookOpen, 
  Award, 
  Flame, 
  RotateCcw,
  ArrowLeft,
  AlertCircle,
  CheckSquare,
  Zap,
  Medal,
  Brain,
  Timer
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Progress } from '../components/ui/progress';
import { useTheme } from '../contexts/ThemeContext';
import apiService from '../services/api';

function StudentTest() {
  const [availableTests, setAvailableTests] = useState([]);
  const [currentTest, setCurrentTest] = useState(null);
  const [testQuestions, setTestQuestions] = useState([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [testStartTime, setTestStartTime] = useState(null);
  const [testResults, setTestResults] = useState(null);
  const [recentResults, setRecentResults] = useState([]);
  const [studentProfile, setStudentProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [testMode, setTestMode] = useState('browse'); // 'browse', 'taking', 'results'
  const [timeLeft, setTimeLeft] = useState(null);
  const [error, setError] = useState('');
  const [testSessionId, setTestSessionId] = useState(null);
  const [showConfirmSubmit, setShowConfirmSubmit] = useState(false);

  const navigate = useNavigate();
  const { darkMode } = useTheme();

  useEffect(() => {
    loadTestData();
  }, []);

  // Enhanced Timer effect with warnings
  useEffect(() => {
    let timer;
    if (testMode === 'taking' && timeLeft > 0) {
      timer = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            handleTestSubmit(true); // Auto-submit when time runs out
            return 0;
          }
          // Show warning when 5 minutes left
          if (prev === 300) {
            showTimeWarning("⏰ 5 minutes remaining!");
          }
          // Show final warning when 1 minute left  
          if (prev === 60) {
            showTimeWarning("🚨 1 minute remaining!");
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [testMode, timeLeft]);

  const showTimeWarning = (message) => {
    // Create a toast notification
    const toast = document.createElement('div');
    toast.className = `fixed top-20 right-4 z-50 bg-orange-500 text-white p-4 rounded-lg shadow-lg animate-bounce`;
    toast.textContent = message;
    document.body.appendChild(toast);
    
    setTimeout(() => {
      document.body.removeChild(toast);
    }, 3000);
  };

  const loadTestData = async () => {
    try {
      setLoading(true);
      setError('');

      const [testsRes, dashboardRes, resultsRes] = await Promise.all([
        apiService.getAvailableTests(),
        apiService.getStudentDashboard(),
        apiService.getTestResults()
      ]);

      if (testsRes.success) {
        setAvailableTests(testsRes.data.tests || []);
      }

      if (dashboardRes.success) {
        setStudentProfile(dashboardRes.data.profile);
      }

      if (resultsRes.success) {
        setRecentResults(resultsRes.data.results || []);
      }

    } catch (err) {
      console.error('Test data load error:', err);
      setError(err.message || 'Failed to load test data');
    } finally {
      setLoading(false);
    }
  };

  const startTest = async (test) => {
    try {
      setError('');
      setLoading(true);
      
      const response = await apiService.startTest(test.id);

      if (response.success) {
        setCurrentTest(test);
        // ✅ Use questions from API response, not from test object
        setTestQuestions(response.data.questions || []);
        setTestStartTime(new Date(response.data.startTime));
        setTimeLeft(response.data.timeLimit || (40 * 60)); // 40 minutes default
        setTestSessionId(response.data.sessionId);
        setSelectedAnswers({});
        setCurrentQuestionIndex(0);
        setTestMode('taking');
        
        // Show start notification
        showNotification("🎯 Test started! Good luck!", "success");
      }
    } catch (err) {
      setError(err.message || 'Failed to start test');
      showNotification("❌ Failed to start test", "error");
    } finally {
      setLoading(false);
    }
  };

  const showNotification = (message, type = "info") => {
    const toast = document.createElement('div');
    const bgColor = type === "success" ? "bg-green-500" : 
                   type === "error" ? "bg-red-500" : "bg-blue-500";
    toast.className = `fixed top-4 right-4 z-50 ${bgColor} text-white p-4 rounded-lg shadow-lg`;
    toast.textContent = message;
    document.body.appendChild(toast);
    
    setTimeout(() => {
      if (document.body.contains(toast)) {
        document.body.removeChild(toast);
      }
    }, 3000);
  };

  const handleAnswerSelect = (questionIndex, answerIndex) => {
    setSelectedAnswers(prev => ({
      ...prev,
      [questionIndex]: answerIndex
    }));
  };

  const nextQuestion = () => {
    if (currentQuestionIndex < testQuestions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    }
  };

  const prevQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1);
    }
  };

  const handleTestSubmit = async (autoSubmit = false) => {
    try {
      setLoading(true);
      
      // Convert selectedAnswers object to array
      const answers = [];
      for (let i = 0; i < testQuestions.length; i++) {
        answers[i] = selectedAnswers[i] !== undefined ? selectedAnswers[i] : -1;
      }

      const timeSpentSeconds = (currentTest.duration * 60) - timeLeft;
      
      const response = await apiService.submitTest(
        currentTest.id,
        answers,
        testStartTime.toISOString(),
        timeSpentSeconds
      );

      if (response.success) {
        setTestResults(response.data.result);
        setTestMode('results');
        
        // Show completion notification
        const score = response.data.result.percentage;
        const message = score >= 90 ? "🏆 Excellent work!" : 
                       score >= 75 ? "👍 Good job!" : 
                       score >= 60 ? "📈 Keep improving!" : "💪 Don't give up!";
        showNotification(message, "success");
        
        // Refresh data to show updated stats
        await loadTestData();
      }
    } catch (err) {
      setError(err.message || 'Failed to submit test');
      showNotification("❌ Failed to submit test", "error");
    } finally {
      setLoading(false);
      setShowConfirmSubmit(false);
    }
  };

  const resetTest = () => {
    setTestMode('browse');
    setCurrentTest(null);
    setTestQuestions([]);
    setSelectedAnswers({});
    setTestResults(null);
    setCurrentQuestionIndex(0);
    setTimeLeft(null);
    setTestSessionId(null);
    setShowConfirmSubmit(false);
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getDifficultyColor = (difficulty) => {
    switch (difficulty?.toLowerCase()) {
      case 'beginner':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'intermediate':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
      case 'advanced':
        return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200';
    }
  };

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case 'excellent':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'good':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200';
      case 'average':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
      case 'needs-improvement':
        return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200';
    }
  };

  // Calculate test progress
  const getTestProgress = () => {
    const totalAnswered = Object.keys(selectedAnswers).length;
    return {
      answered: totalAnswered,
      remaining: testQuestions.length - totalAnswered,
      percentage: (totalAnswered / testQuestions.length) * 100
    };
  };

  // Loading state
  if (loading && testMode === 'browse') {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="relative mb-8">
            <div className="w-16 h-16 border-4 border-purple-200 rounded-full animate-spin"></div>
            <div className="absolute top-0 left-0 w-16 h-16 border-4 border-purple-600 rounded-full animate-spin border-t-transparent"></div>
            <Brain className="absolute top-4 left-4 h-8 w-8 text-purple-600" />
          </div>
          <p className="text-gray-600 dark:text-gray-400 text-lg">Loading your tests...</p>
        </div>
      </div>
    );
  }

  // Error state
  if (error && testMode === 'browse') {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Card className="w-full max-w-md">
          <CardContent className="text-center p-6">
            <AlertCircle className="h-12 w-12 text-red-500 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-red-700 dark:text-red-400 mb-2">Error Loading Tests</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">{error}</p>
            <Button onClick={loadTestData} variant="outline">
              <RotateCcw className="h-4 w-4 mr-2" />
              Try Again
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Test Results View - Enhanced
  if (testMode === 'results' && testResults) {
    return (
      <div className={`min-h-screen ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
        <div className="max-w-4xl mx-auto px-4 py-8">
          <Card className={`${darkMode ? 'bg-gray-800 border-gray-700' : ''} overflow-hidden`}>
            <CardHeader className="text-center bg-gradient-to-r from-purple-500 to-blue-500 text-white">
              <div className="mx-auto mb-4">
                {testResults.percentage >= 75 ? (
                  <Trophy className="h-20 w-20 mx-auto animate-bounce text-yellow-300" />
                ) : testResults.percentage >= 60 ? (
                  <Medal className="h-20 w-20 mx-auto text-blue-300" />
                ) : (
                  <Target className="h-20 w-20 mx-auto text-orange-300" />
                )}
              </div>
              <CardTitle className="text-4xl font-bold">
                {testResults.percentage >= 90 ? '🏆 Outstanding!' : 
                 testResults.percentage >= 75 ? '🎉 Great Job!' : 
                 testResults.percentage >= 60 ? '👍 Good Work!' : '💪 Keep Trying!'}
              </CardTitle>
              <CardDescription className="text-xl text-purple-100">
                {currentTest?.title}
              </CardDescription>
            </CardHeader>

            <CardContent className="p-8">
              {/* Score Summary */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
                <div className="text-center">
                  <div className={`text-4xl font-bold mb-2 ${
                    testResults.percentage >= 75 ? 'text-green-600' : 
                    testResults.percentage >= 60 ? 'text-blue-600' : 'text-orange-600'
                  }`}>
                    {testResults.percentage}%
                  </div>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    Your Score
                  </p>
                </div>
                
                <div className="text-center">
                  <div className={`text-4xl font-bold mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                    {testResults.correctAnswers}/{testResults.totalQuestions}
                  </div>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    Correct Answers
                  </p>
                </div>

                <div className="text-center">
                  <div className="text-4xl font-bold mb-2 text-purple-600">
                    +{testResults.totalXPEarned}
                  </div>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    Total XP Earned
                  </p>
                </div>

                <div className="text-center">
                  <div className={`text-4xl font-bold mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                    {formatTime(testResults.timeSpent)}
                  </div>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    Time Taken
                  </p>
                </div>
              </div>

              {/* Bonus XP */}
              {testResults.bonusXP > 0 && (
                <div className="bg-gradient-to-r from-yellow-400 to-orange-500 rounded-lg p-4 mb-6">
                  <div className="flex items-center justify-center text-white">
                    <Zap className="h-6 w-6 mr-2" />
                    <span className="font-bold">
                      Bonus! +{testResults.bonusXP} XP for {testResults.bonusType} performance!
                    </span>
                  </div>
                </div>
              )}

              {/* New Achievements */}
              {testResults.newAchievements && testResults.newAchievements.length > 0 && (
                <div className="mb-6">
                  <h4 className={`font-bold mb-3 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                    🎉 New Achievements Unlocked!
                  </h4>
                  <div className="space-y-2">
                    {testResults.newAchievements.map((achievement, index) => (
                      <div key={index} className="flex items-center p-3 bg-gradient-to-r from-purple-500 to-blue-500 rounded-lg text-white">
                        <span className="text-2xl mr-3">{achievement.icon}</span>
                        <div>
                          <p className="font-semibold">{achievement.name}</p>
                          <p className="text-sm opacity-90">{achievement.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Progress Bar */}
              <div className="mb-6">
                <div className="flex justify-between items-center mb-2">
                  <span className={`font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                    Performance
                  </span>
                  <Badge className={getStatusColor(testResults.status)}>
                    {testResults.status.replace('-', ' ').toUpperCase()}
                  </Badge>
                </div>
                <Progress value={testResults.percentage} className="h-4" />
              </div>

              {/* Action Buttons */}
              <div className="flex justify-center space-x-4">
                <Button onClick={resetTest} variant="outline" className="min-w-[150px]">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back to Tests
                </Button>
                <Button 
                  onClick={() => startTest(currentTest)} 
                  className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 min-w-[150px]"
                >
                  <RotateCcw className="h-4 w-4 mr-2" />
                  Retake Test
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  // Taking Test View - Enhanced
  if (testMode === 'taking' && currentTest && testQuestions.length > 0) {
    const currentQuestion = testQuestions[currentQuestionIndex];
    const progress = ((currentQuestionIndex + 1) / testQuestions.length) * 100;
    const testProgress = getTestProgress();

    return (
      <div className={`min-h-screen ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
        <div className="max-w-5xl mx-auto px-4 py-6">
          {/* Enhanced Test Header */}
          <div className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} rounded-xl shadow-lg p-6 mb-6 border`}>
            <div className="flex justify-between items-start mb-4">
              <div className="flex-1">
                <h2 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'} mb-2`}>
                  {currentTest.title}
                </h2>
                <div className="flex items-center space-x-6 text-sm">
                  <span className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    Question {currentQuestionIndex + 1} of {testQuestions.length}
                  </span>
                  <span className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    Answered: {testProgress.answered}/{testQuestions.length}
                  </span>
                </div>
              </div>
              
              <div className="flex items-center space-x-4">
                <div className={`flex items-center px-4 py-2 rounded-lg ${
                  timeLeft < 300 
                    ? 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300' 
                    : 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300'
                }`}>
                  <Clock className="h-5 w-5 mr-2" />
                  <span className="font-bold text-lg">
                    {formatTime(timeLeft)}
                  </span>
                </div>
                <Button onClick={resetTest} variant="outline" size="sm">
                  <XCircle className="h-4 w-4 mr-2" />
                  Exit Test
                </Button>
              </div>
            </div>
            
            <div className="space-y-2">
              <Progress value={progress} className="h-3" />
              <div className="flex justify-between text-xs text-gray-500">
                <span>Progress: {Math.round(progress)}%</span>
                <span>{testProgress.remaining} questions remaining</span>
              </div>
            </div>
          </div>

          {/* Enhanced Question Card */}
          <Card className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'} shadow-xl`}>
            <CardContent className="p-8">
              <div className="mb-8">
                <div className="flex items-center space-x-3 mb-4">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold ${
                    selectedAnswers[currentQuestionIndex] !== undefined 
                      ? 'bg-green-500' 
                      : 'bg-gray-400'
                  }`}>
                    {currentQuestionIndex + 1}
                  </div>
                  <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
                    {currentTest.difficulty}
                  </Badge>
                </div>
                
                <h3 className={`text-xl font-semibold leading-relaxed ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  {currentQuestion.question}
                </h3>
              </div>

              <div className="space-y-4 mb-8">
                {currentQuestion.options?.map((option, optionIndex) => (
                  <div
                    key={optionIndex}
                    className={`p-5 rounded-xl border-2 cursor-pointer transition-all duration-300 transform hover:scale-[1.02] ${
                      selectedAnswers[currentQuestionIndex] === optionIndex
                        ? darkMode 
                          ? 'border-purple-500 bg-purple-900/30 shadow-lg' 
                          : 'border-purple-500 bg-purple-50 shadow-lg'
                        : darkMode
                          ? 'border-gray-600 bg-gray-700 hover:bg-gray-600 hover:border-gray-500'
                          : 'border-gray-200 bg-gray-50 hover:bg-gray-100 hover:border-gray-300'
                    }`}
                    onClick={() => handleAnswerSelect(currentQuestionIndex, optionIndex)}
                  >
                    <div className="flex items-center">
                      <div className={`w-6 h-6 rounded-full border-3 mr-4 flex items-center justify-center ${
                        selectedAnswers[currentQuestionIndex] === optionIndex
                          ? 'border-purple-500 bg-purple-500'
                          : darkMode ? 'border-gray-500' : 'border-gray-300'
                      }`}>
                        {selectedAnswers[currentQuestionIndex] === optionIndex && (
                          <CheckSquare className="w-4 h-4 text-white" />
                        )}
                      </div>
                      <span className={`font-medium ${darkMode ? 'text-gray-200' : 'text-gray-700'}`}>
                        {option}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Enhanced Navigation */}
              <div className="flex justify-between items-center">
                <Button 
                  onClick={prevQuestion} 
                  disabled={currentQuestionIndex === 0}
                  variant="outline"
                  className="min-w-[120px]"
                >
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Previous
                </Button>

                <div className="flex items-center space-x-4">
                  {/* Question Navigator */}
                  <div className="flex space-x-1">
                    {testQuestions.slice(0, 10).map((_, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentQuestionIndex(index)}
                        className={`w-8 h-8 rounded-full text-xs font-bold transition-colors ${
                          index === currentQuestionIndex
                            ? 'bg-purple-600 text-white'
                            : selectedAnswers[index] !== undefined
                              ? 'bg-green-500 text-white'
                              : darkMode 
                                ? 'bg-gray-700 text-gray-300'
                                : 'bg-gray-200 text-gray-700'
                        }`}
                      >
                        {index + 1}
                      </button>
                    ))}
                  </div>
                </div>

                {currentQuestionIndex === testQuestions.length - 1 ? (
                  <Button 
                    onClick={() => setShowConfirmSubmit(true)} 
                    className="bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 min-w-[120px]"
                  >
                    Submit Test
                    <CheckCircle className="h-4 w-4 ml-2" />
                  </Button>
                ) : (
                  <Button 
                    onClick={nextQuestion} 
                    disabled={selectedAnswers[currentQuestionIndex] === undefined}
                    className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 min-w-[120px]"
                  >
                    Next
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Confirm Submit Modal */}
          {showConfirmSubmit && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
              <Card className="max-w-md mx-4">
                <CardContent className="p-6 text-center">
                  <AlertCircle className="h-12 w-12 text-orange-500 mx-auto mb-4" />
                  <h3 className="text-xl font-bold mb-2">Submit Test?</h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-6">
                    Are you sure you want to submit your test? You have answered {testProgress.answered} out of {testQuestions.length} questions.
                  </p>
                  <div className="flex space-x-4">
                    <Button 
                      onClick={() => setShowConfirmSubmit(false)} 
                      variant="outline" 
                      className="flex-1"
                    >
                      Continue Test
                    </Button>
                    <Button 
                      onClick={() => handleTestSubmit()} 
                      className="bg-green-600 hover:bg-green-700 flex-1"
                    >
                      Submit Now
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </div>
    );
  }

  // Browse Tests View (Main) - Enhanced
  return (
    <div className={`min-h-screen ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
      {/* Enhanced Header */}
      <div className={`${darkMode ? 'bg-gradient-to-r from-gray-800 via-purple-900 to-indigo-900' : 'bg-gradient-to-r from-white via-purple-50 to-blue-100'} shadow-xl border-b`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className={`text-4xl font-black ${darkMode ? 'text-white' : 'text-gray-900'} mb-2`}>
                🎯 Disaster Preparedness Tests
              </h1>
              <p className={`text-lg ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                Test your knowledge with our comprehensive 10-question assessments (40 minutes each)
              </p>
            </div>
            <Button onClick={() => navigate('/dashboard')} variant="outline" className="min-w-[150px]">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Dashboard
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid gap-8">
          
          {/* Enhanced Student Stats */}
          {studentProfile && (
            <Card className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'} shadow-xl`}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-6">
                    <div className={`p-4 rounded-full bg-gradient-to-r from-purple-500 to-blue-500`}>
                      <Star className="h-8 w-8 text-white" />
                    </div>
                    <div>
                      <h3 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                        Level {studentProfile.level || 3} - Emergency Expert
                      </h3>
                      <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                        {studentProfile.totalXP || 1250} Total XP • {studentProfile.currentStreak || 5} Day Streak
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                      {studentProfile.testsCompleted || 8}
                    </div>
                    <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                      Tests Completed
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Enhanced Available Tests */}
          <div className="grid gap-6">
            <div className="flex items-center justify-between">
              <h2 className={`text-3xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                Available Tests
              </h2>
              <div className="flex items-center space-x-2 text-sm">
                <Timer className="h-4 w-4" />
                <span className={darkMode ? 'text-gray-400' : 'text-gray-600'}>
                  Each test: 10 questions, 40 minutes
                </span>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
              {availableTests.map((test) => (
                <Card key={test.id} className={`transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}`}>
                  <CardHeader className="pb-4">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <CardTitle className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'} mb-2`}>
                          {test.title}
                        </CardTitle>
                        <CardDescription className="text-base leading-relaxed">
                          {test.description}
                        </CardDescription>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-4 flex-wrap gap-2">
                      <Badge className={getDifficultyColor(test.difficulty)}>
                        {test.difficulty}
                      </Badge>
                      <div className={`flex items-center text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                        <Clock className="h-4 w-4 mr-1" />
                        40 min
                      </div>
                      <div className={`flex items-center text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                        <Target className="h-4 w-4 mr-1" />
                        10 questions
                      </div>
                      <div className={`flex items-center text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                        <Award className="h-4 w-4 mr-1" />
                        {test.xpReward} XP
                      </div>
                    </div>
                  </CardHeader>

                  <CardContent className="pt-4">
                    <div className="space-y-4">
                      {/* Test Info */}
                      <div className="bg-gradient-to-r from-purple-50 to-blue-50 dark:from-purple-900/20 dark:to-blue-900/20 rounded-lg p-4">
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <span className={`font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                              Questions: 
                            </span>
                            <span className={`ml-1 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                              10
                            </span>
                          </div>
                          <div>
                            <span className={`font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                              Time Limit: 
                            </span>
                            <span className={`ml-1 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                              40 min
                            </span>
                          </div>
                          <div>
                            <span className={`font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                              Passing: 
                            </span>
                            <span className={`ml-1 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                              {test.passingScore}%
                            </span>
                          </div>
                          <div>
                            <span className={`font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                              Best Score: 
                            </span>
                            <span className={`ml-1 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                              {test.bestScore || 0}%
                            </span>
                          </div>
                        </div>
                      </div>

                      <Button 
                        onClick={() => startTest(test)} 
                        className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 h-12 text-lg font-bold"
                        disabled={loading}
                      >
                        {loading ? (
                          <>
                            <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                            Starting...
                          </>
                        ) : (
                          <>
                            <Play className="h-5 w-5 mr-2" />
                            Start Test
                          </>
                        )}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Enhanced Recent Results */}
          {recentResults.length > 0 && (
            <div className="grid gap-6">
              <h2 className={`text-3xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                Recent Results
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {recentResults.slice(0, 6).map((result) => (
                  <Card key={result.id} className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'} hover:shadow-lg transition-shadow`}>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <h4 className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-900'} text-sm`}>
                          {result.test?.title}
                        </h4>
                        <Badge className={getStatusColor(result.status)}>
                          {result.status}
                        </Badge>
                      </div>
                      
                      <div className="space-y-3">
                        <div className={`text-3xl font-black ${
                          result.percentage >= 75 ? 'text-green-600' : 
                          result.percentage >= 60 ? 'text-blue-600' : 'text-orange-600'
                        }`}>
                          {result.percentage}%
                        </div>
                        <div className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                          Time: {formatTime(result.timeSpent)} • +{result.xpEarned} XP
                          {result.bonusType && (
                            <span className="ml-2 text-yellow-600 font-medium">
                              {result.bonusType} bonus!
                            </span>
                          )}
                        </div>
                        <div className={`text-xs ${darkMode ? 'text-gray-500' : 'text-gray-500'}`}>
                          {new Date(result.completedAt).toLocaleDateString('en-US', {
                            year: 'numeric',
                            month: 'short',
                            day: 'numeric'
                          })}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default StudentTest;
