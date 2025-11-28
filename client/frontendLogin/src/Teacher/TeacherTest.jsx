"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Progress } from "../components/ui/progress";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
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
  Map,
  Send,
  UserPlus,
  Filter,
  Eye,
  ArrowLeft,
  X,
  Search,
  Plus,
  BookOpen,
  GraduationCap,
  TrendingDown,
  User,
  Mail,
  MessageSquare,
  ChevronRight,
  Copy,
  ExternalLink,
  Download
} from "lucide-react";
import { useTheme } from "../contexts/ThemeContext";
import apiService from "../services/api";

function TeacherTests() {
  // State management
  const [availableTests, setAvailableTests] = useState([]);
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState('tests'); // 'tests', 'students', 'assign'
  const [selectedTest, setSelectedTest] = useState(null);
  const [selectedStudents, setSelectedStudents] = useState([]);
  const [testPreview, setTestPreview] = useState(null);
  const [assignmentMessage, setAssignmentMessage] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [showAssignModal, setShowAssignModal] = useState(false);
  const [showPreviewModal, setShowPreviewModal] = useState(false);
  const [showAddStudentModal, setShowAddStudentModal] = useState(false);
  const [newStudentEmail, setNewStudentEmail] = useState('');
  const [newStudentClass, setNewStudentClass] = useState('Class A');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterDifficulty, setFilterDifficulty] = useState('all');
  const [successMessage, setSuccessMessage] = useState('');

  const navigate = useNavigate();
  const { darkMode } = useTheme();

  useEffect(() => {
    loadTeacherData();
  }, []);

  useEffect(() => {
    if (successMessage) {
      const timer = setTimeout(() => setSuccessMessage(''), 3000);
      return () => clearTimeout(timer);
    }
  }, [successMessage]);

  const loadTeacherData = async () => {
    try {
      setLoading(true);
      setError('');

      const [testsRes, studentsRes] = await Promise.all([
        apiService.getTeacherAvailableTests(),
        apiService.getTeacherStudents()
      ]);

      if (testsRes.success) {
        setAvailableTests(testsRes.data.tests || []);
      }

      if (studentsRes.success) {
        setStudents(studentsRes.data.students || []);
      }

    } catch (err) {
      console.error('Teacher data load error:', err);
      setError(err.message || 'Failed to load teacher data');
    } finally {
      setLoading(false);
    }
  };

  const handlePreviewTest = async (test) => {
    try {
      setLoading(true);
      const response = await apiService.previewTest(test.id);
      
      if (response.success) {
        setTestPreview({
          test: test,
          questions: response.data.questions
        });
        setShowPreviewModal(true);
      }
    } catch (err) {
      setError('Failed to load test preview');
    } finally {
      setLoading(false);
    }
  };

  const handleAssignTest = (test) => {
    setSelectedTest(test);
    setShowAssignModal(true);
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 7);
    setDueDate(tomorrow.toISOString().split('T')[0]);
    setAssignmentMessage(`Complete the ${test.title} assessment by the due date. This test contains 10 questions and has a 40-minute time limit. Good luck!`);
  };

  const handleStudentSelection = (studentId) => {
    setSelectedStudents(prev => {
      if (prev.includes(studentId)) {
        return prev.filter(id => id !== studentId);
      } else {
        return [...prev, studentId];
      }
    });
  };

  const selectAllStudents = () => {
    if (selectedStudents.length === students.length) {
      setSelectedStudents([]);
    } else {
      setSelectedStudents(students.map(s => s.studentId));
    }
  };

  const submitAssignment = async () => {
    if (!selectedTest || selectedStudents.length === 0) {
      setError('Please select a test and at least one student');
      return;
    }

    try {
      setLoading(true);
      const response = await apiService.assignTestToStudents(
        selectedTest.id,
        selectedStudents,
        dueDate,
        assignmentMessage
      );

      if (response.success) {
        setSuccessMessage(`Test "${selectedTest.title}" assigned to ${selectedStudents.length} students successfully!`);
        setShowAssignModal(false);
        setSelectedTest(null);
        setSelectedStudents([]);
        setAssignmentMessage('');
        await loadTeacherData(); // Refresh data
      }
    } catch (err) {
      setError('Failed to assign test: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleAddStudent = async () => {
    if (!newStudentEmail) {
      setError('Please enter a student email');
      return;
    }

    try {
      setLoading(true);
      const response = await apiService.addStudentToClass(newStudentEmail, newStudentClass);

      if (response.success) {
        setSuccessMessage(`Student ${response.data.studentName} added to ${newStudentClass} successfully!`);
        setShowAddStudentModal(false);
        setNewStudentEmail('');
        await loadTeacherData(); // Refresh data
      }
    } catch (err) {
      setError('Failed to add student: ' + err.message);
    } finally {
      setLoading(false);
    }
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
      case 'active':
        return 'text-green-600 dark:text-green-400';
      case 'inactive':
        return 'text-red-600 dark:text-red-400';
      case 'pending':
        return 'text-yellow-600 dark:text-yellow-400';
      default:
        return 'text-gray-600 dark:text-gray-400';
    }
  };

  const filteredTests = availableTests.filter(test => {
    const matchesSearch = test.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         test.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDifficulty = filterDifficulty === 'all' || test.difficulty.toLowerCase() === filterDifficulty.toLowerCase();
    return matchesSearch && matchesDifficulty;
  });

  const filteredStudents = students.filter(student => 
    student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Loading state
  if (loading && availableTests.length === 0) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="relative mb-8">
            <div className="w-16 h-16 border-4 border-purple-200 rounded-full animate-spin"></div>
            <div className="absolute top-0 left-0 w-16 h-16 border-4 border-purple-600 rounded-full animate-spin border-t-transparent"></div>
            <GraduationCap className="absolute top-4 left-4 h-8 w-8 text-purple-600" />
          </div>
          <p className="text-gray-600 dark:text-gray-400 text-lg">Loading your test library...</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
      {/* Header */}
      <div className={`${darkMode ? 'bg-gradient-to-r from-gray-800 via-purple-900 to-indigo-900' : 'bg-gradient-to-r from-white via-purple-50 to-blue-100'} shadow-xl border-b`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className={`text-4xl font-black ${darkMode ? 'text-white' : 'text-gray-900'} mb-2`}>
                🎓 Teacher Test Management
              </h1>
              <p className={`text-lg ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                Assign and manage disaster preparedness assessments for your students
              </p>
            </div>
            <div className="flex items-center space-x-4">
              <Button onClick={() => setShowAddStudentModal(true)} className="bg-blue-600 hover:bg-blue-700">
                <UserPlus className="h-4 w-4 mr-2" />
                Add Student
              </Button>
              <Button onClick={() => navigate('/teacher-dashboard')} variant="outline">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Dashboard
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Success/Error Messages */}
      {successMessage && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
          <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-4">
            <CheckCircle className="h-4 w-4 inline mr-2" />
            {successMessage}
          </div>
        </div>
      )}

      {error && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
            <AlertCircle className="h-4 w-4 inline mr-2" />
            {error}
            <Button onClick={() => setError('')} className="ml-2 text-red-700 hover:text-red-900" variant="ghost" size="sm">
              <X className="h-3 w-3" />
            </Button>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Navigation Tabs */}
        <div className="flex space-x-1 mb-8">
          <button
            onClick={() => setActiveTab('tests')}
            className={`px-6 py-3 rounded-lg font-medium transition-colors ${
              activeTab === 'tests'
                ? 'bg-purple-600 text-white'
                : darkMode 
                  ? 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            <FileText className="h-4 w-4 inline mr-2" />
            Test Library ({availableTests.length})
          </button>
          <button
            onClick={() => setActiveTab('students')}
            className={`px-6 py-3 rounded-lg font-medium transition-colors ${
              activeTab === 'students'
                ? 'bg-purple-600 text-white'
                : darkMode 
                  ? 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            <Users className="h-4 w-4 inline mr-2" />
            Students ({students.length})
          </button>
        </div>

        {/* Test Library Tab */}
        {activeTab === 'tests' && (
          <div className="space-y-6">
            {/* Search and Filter Bar */}
            <div className="flex flex-col md:flex-row gap-4 mb-6">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search tests by title or description..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className={`w-full pl-10 pr-4 py-3 rounded-lg border ${
                    darkMode 
                      ? 'bg-gray-800 border-gray-600 text-white placeholder-gray-400'
                      : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
                  } focus:ring-2 focus:ring-purple-500 focus:border-transparent`}
                />
              </div>
              <div className="flex items-center space-x-2">
                <Filter className="h-4 w-4 text-gray-400" />
                <select
                  value={filterDifficulty}
                  onChange={(e) => setFilterDifficulty(e.target.value)}
                  className={`px-4 py-3 rounded-lg border ${
                    darkMode 
                      ? 'bg-gray-800 border-gray-600 text-white'
                      : 'bg-white border-gray-300 text-gray-900'
                  } focus:ring-2 focus:ring-purple-500 focus:border-transparent`}
                >
                  <option value="all">All Difficulties</option>
                  <option value="beginner">Beginner</option>
                  <option value="intermediate">Intermediate</option>
                  <option value="advanced">Advanced</option>
                </select>
              </div>
            </div>

            {/* Tests Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredTests.map((test) => (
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
                        {test.duration} min
                      </div>
                      <div className={`flex items-center text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                        <Target className="h-4 w-4 mr-1" />
                        {test.questions} questions
                      </div>
                      <div className={`flex items-center text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                        <Award className="h-4 w-4 mr-1" />
                        {test.xpReward} XP
                      </div>
                    </div>
                  </CardHeader>

                  <CardContent>
                    {/* Test Statistics */}
                    <div className="bg-gradient-to-r from-purple-50 to-blue-50 dark:from-purple-900/20 dark:to-blue-900/20 rounded-lg p-4 mb-4">
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className={`font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                            Assigned: 
                          </span>
                          <span className={`ml-1 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                            {test.totalAssignments || 0}
                          </span>
                        </div>
                        <div>
                          <span className={`font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                            Completed: 
                          </span>
                          <span className={`ml-1 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                            {test.completedByStudents || 0}
                          </span>
                        </div>
                        <div>
                          <span className={`font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                            Avg Score: 
                          </span>
                          <span className={`ml-1 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                            {test.averageScore || 0}%
                          </span>
                        </div>
                        <div>
                          <span className={`font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                            Top Score: 
                          </span>
                          <span className={`ml-1 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                            {test.topScore || 0}%
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex space-x-3">
                      <Button
                        onClick={() => handlePreviewTest(test)}
                        variant="outline"
                        className="flex-1"
                        disabled={loading}
                      >
                        <Eye className="h-4 w-4 mr-2" />
                        Preview
                      </Button>
                      <Button
                        onClick={() => handleAssignTest(test)}
                        className="flex-1 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
                        disabled={loading}
                      >
                        <Send className="h-4 w-4 mr-2" />
                        Assign
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {filteredTests.length === 0 && (
              <div className="text-center py-12">
                <FileText className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                <h3 className={`text-xl font-semibold mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  No Tests Found
                </h3>
                <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  {searchTerm || filterDifficulty !== 'all' 
                    ? 'Try adjusting your search or filter criteria.'
                    : 'No tests are available in your library.'}
                </p>
              </div>
            )}
          </div>
        )}

        {/* Students Tab */}
        {activeTab === 'students' && (
          <div className="space-y-6">
            {/* Search Bar */}
            <div className="relative mb-6">
              <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search students by name or email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className={`w-full pl-10 pr-4 py-3 rounded-lg border ${
                  darkMode 
                    ? 'bg-gray-800 border-gray-600 text-white placeholder-gray-400'
                    : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
                } focus:ring-2 focus:ring-purple-500 focus:border-transparent`}
              />
            </div>

            {/* Students Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredStudents.map((student) => (
                <Card key={student.studentId} className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'} hover:shadow-lg transition-shadow`}>
                  <CardContent className="p-6">
                    <div className="flex items-center space-x-4 mb-4">
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center ${darkMode ? 'bg-purple-700' : 'bg-purple-100'}`}>
                        <User className={`h-6 w-6 ${darkMode ? 'text-white' : 'text-purple-600'}`} />
                      </div>
                      <div className="flex-1">
                        <h3 className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                          {student.name}
                        </h3>
                        <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                          {student.email}
                        </p>
                      </div>
                      <div className={`text-xs font-medium ${getStatusColor(student.status)}`}>
                        {student.status}
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 text-sm mb-4">
                      <div>
                        <span className={`font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Level:</span>
                        <span className={`ml-1 ${darkMode ? 'text-white' : 'text-gray-900'}`}>{student.level}</span>
                      </div>
                      <div>
                        <span className={`font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>XP:</span>
                        <span className={`ml-1 ${darkMode ? 'text-white' : 'text-gray-900'}`}>{student.totalXP}</span>
                      </div>
                      <div>
                        <span className={`font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Avg Score:</span>
                        <span className={`ml-1 ${darkMode ? 'text-white' : 'text-gray-900'}`}>{student.averageScore}%</span>
                      </div>
                      <div>
                        <span className={`font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Tests:</span>
                        <span className={`ml-1 ${darkMode ? 'text-white' : 'text-gray-900'}`}>{student.testsCompleted}</span>
                      </div>
                    </div>

                    <div className={`text-xs ${darkMode ? 'text-gray-500' : 'text-gray-500'}`}>
                      Last active: {new Date(student.lastActive).toLocaleDateString()}
                    </div>

                    {student.currentAssignments && student.currentAssignments.length > 0 && (
                      <div className="mt-3 pt-3 border-t border-gray-200 dark:border-gray-700">
                        <p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-600'} mb-1`}>
                          Pending Assignments:
                        </p>
                        {student.currentAssignments.slice(0, 2).map((assignment, index) => (
                          <div key={index} className={`text-xs ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                            • {assignment.testTitle}
                          </div>
                        ))}
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>

            {filteredStudents.length === 0 && (
              <div className="text-center py-12">
                <Users className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                <h3 className={`text-xl font-semibold mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  No Students Found
                </h3>
                <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  {searchTerm 
                    ? 'Try adjusting your search criteria.'
                    : 'No students are enrolled in your class yet.'}
                </p>
                <Button onClick={() => setShowAddStudentModal(true)} className="mt-4 bg-purple-600 hover:bg-purple-700">
                  <UserPlus className="h-4 w-4 mr-2" />
                  Add First Student
                </Button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Test Preview Modal */}
      {showPreviewModal && testPreview && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className={`max-w-4xl w-full max-h-[90vh] overflow-auto rounded-lg ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
            <div className="sticky top-0 bg-gradient-to-r from-purple-600 to-blue-600 text-white p-6 rounded-t-lg">
              <div className="flex justify-between items-center">
                <div>
                  <h2 className="text-2xl font-bold">{testPreview.test.title}</h2>
                  <p className="text-purple-100">{testPreview.questions.length} Questions • {testPreview.test.duration} Minutes</p>
                </div>
                <Button onClick={() => setShowPreviewModal(false)} variant="ghost" className="text-white hover:bg-white hover:bg-opacity-20">
                  <X className="h-5 w-5" />
                </Button>
              </div>
            </div>
            
            <div className="p-6 space-y-6">
              {testPreview.questions.map((question, index) => (
                <Card key={question.id} className={`${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50'}`}>
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4 mb-4">
                      <div className="w-8 h-8 rounded-full bg-purple-600 text-white flex items-center justify-center font-bold text-sm">
                        {index + 1}
                      </div>
                      <div className="flex-1">
                        <h3 className={`font-semibold text-lg mb-3 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                          {question.question}
                        </h3>
                        <div className="space-y-2">
                          {question.options.map((option, optionIndex) => (
                            <div key={optionIndex} className={`flex items-center p-3 rounded-lg ${
                              optionIndex === question.correctAnswer 
                                ? 'bg-green-100 border-2 border-green-500 dark:bg-green-900 dark:border-green-400'
                                : darkMode ? 'bg-gray-600' : 'bg-white border border-gray-200'
                            }`}>
                              <div className={`w-6 h-6 rounded-full border-2 mr-3 flex items-center justify-center ${
                                optionIndex === question.correctAnswer 
                                  ? 'border-green-500 bg-green-500' 
                                  : 'border-gray-400'
                              }`}>
                                {optionIndex === question.correctAnswer && (
                                  <CheckCircle className="w-4 h-4 text-white" />
                                )}
                              </div>
                              <span className={`${darkMode ? 'text-gray-200' : 'text-gray-700'} ${
                                optionIndex === question.correctAnswer ? 'font-semibold' : ''
                              }`}>
                                {option}
                              </span>
                            </div>
                          ))}
                        </div>
                        {question.explanation && (
                          <div className="mt-4 p-4 bg-blue-50 dark:bg-blue-900 rounded-lg">
                            <p className={`text-sm ${darkMode ? 'text-blue-100' : 'text-blue-900'}`}>
                              <strong>Explanation:</strong> {question.explanation}
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="p-6 border-t border-gray-200 dark:border-gray-700">
              <div className="flex justify-between items-center">
                <div className="text-sm text-gray-600 dark:text-gray-400">
                  This test contains {testPreview.questions.length} comprehensive questions designed to assess disaster preparedness knowledge.
                </div>
                <div className="space-x-3">
                  <Button onClick={() => setShowPreviewModal(false)} variant="outline">
                    Close Preview
                  </Button>
                  <Button 
                    onClick={() => {
                      setShowPreviewModal(false);
                      handleAssignTest(testPreview.test);
                    }}
                    className="bg-purple-600 hover:bg-purple-700"
                  >
                    <Send className="h-4 w-4 mr-2" />
                    Assign This Test
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Assignment Modal */}
      {showAssignModal && selectedTest && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className={`max-w-2xl w-full rounded-lg ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
            <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white p-6 rounded-t-lg">
              <div className="flex justify-between items-center">
                <div>
                  <h2 className="text-2xl font-bold">Assign Test</h2>
                  <p className="text-purple-100">{selectedTest.title}</p>
                </div>
                <Button onClick={() => setShowAssignModal(false)} variant="ghost" className="text-white hover:bg-white hover:bg-opacity-20">
                  <X className="h-5 w-5" />
                </Button>
              </div>
            </div>
            
            <div className="p-6 space-y-6">
              {/* Student Selection */}
              <div>
                <div className="flex justify-between items-center mb-4">
                  <label className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                    Select Students ({selectedStudents.length} selected)
                  </label>
                  <Button onClick={selectAllStudents} variant="outline" size="sm">
                    {selectedStudents.length === students.length ? 'Deselect All' : 'Select All'}
                  </Button>
                </div>
                <div className="max-h-60 overflow-auto border rounded-lg p-2 space-y-2">
                  {students.map((student) => (
                    <label key={student.studentId} className="flex items-center space-x-3 p-2 hover:bg-gray-50 dark:hover:bg-gray-700 rounded cursor-pointer">
                      <input
                        type="checkbox"
                        checked={selectedStudents.includes(student.studentId)}
                        onChange={() => handleStudentSelection(student.studentId)}
                        className="rounded border-gray-300 text-purple-600 focus:ring-purple-500"
                      />
                      <div className="flex-1">
                        <p className={`font-medium ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                          {student.name}
                        </p>
                        <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                          {student.email} • Level {student.level}
                        </p>
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              {/* Due Date */}
              <div>
                <label className={`block font-semibold mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  Due Date
                </label>
                <input
                  type="date"
                  value={dueDate}
                  onChange={(e) => setDueDate(e.target.value)}
                  className={`w-full p-3 rounded-lg border ${
                    darkMode 
                      ? 'bg-gray-700 border-gray-600 text-white'
                      : 'bg-white border-gray-300 text-gray-900'
                  } focus:ring-2 focus:ring-purple-500 focus:border-transparent`}
                />
              </div>

              {/* Assignment Message */}
              <div>
                <label className={`block font-semibold mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  Message to Students
                </label>
                <textarea
                  value={assignmentMessage}
                  onChange={(e) => setAssignmentMessage(e.target.value)}
                  rows={4}
                  className={`w-full p-3 rounded-lg border ${
                    darkMode 
                      ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400'
                      : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
                  } focus:ring-2 focus:ring-purple-500 focus:border-transparent`}
                  placeholder="Enter instructions or motivation for your students..."
                />
              </div>
            </div>

            <div className="p-6 border-t border-gray-200 dark:border-gray-700">
              <div className="flex justify-end space-x-3">
                <Button onClick={() => setShowAssignModal(false)} variant="outline">
                  Cancel
                </Button>
                <Button 
                  onClick={submitAssignment}
                  disabled={selectedStudents.length === 0 || loading}
                  className="bg-purple-600 hover:bg-purple-700"
                >
                  {loading ? (
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  ) : (
                    <Send className="h-4 w-4 mr-2" />
                  )}
                  Assign Test
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Add Student Modal */}
      {showAddStudentModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className={`max-w-md w-full rounded-lg ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
            <div className="bg-gradient-to-r from-blue-600 to-green-600 text-white p-6 rounded-t-lg">
              <div className="flex justify-between items-center">
                <div>
                  <h2 className="text-xl font-bold">Add Student</h2>
                  <p className="text-blue-100">Add a new student to your class</p>
                </div>
                <Button onClick={() => setShowAddStudentModal(false)} variant="ghost" className="text-white hover:bg-white hover:bg-opacity-20">
                  <X className="h-5 w-5" />
                </Button>
              </div>
            </div>
            
            <div className="p-6 space-y-4">
              <div>
                <label className={`block font-semibold mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  Student Email
                </label>
                <input
                  type="email"
                  value={newStudentEmail}
                  onChange={(e) => setNewStudentEmail(e.target.value)}
                  placeholder="student@example.com"
                  className={`w-full p-3 rounded-lg border ${
                    darkMode 
                      ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400'
                      : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
                  } focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
                />
              </div>

              <div>
                <label className={`block font-semibold mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  Class
                </label>
                <select
                  value={newStudentClass}
                  onChange={(e) => setNewStudentClass(e.target.value)}
                  className={`w-full p-3 rounded-lg border ${
                    darkMode 
                      ? 'bg-gray-700 border-gray-600 text-white'
                      : 'bg-white border-gray-300 text-gray-900'
                  } focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
                >
                  <option value="Class A">Class A</option>
                  <option value="Class B">Class B</option>
                  <option value="Class C">Class C</option>
                </select>
              </div>
            </div>

            <div className="p-6 border-t border-gray-200 dark:border-gray-700">
              <div className="flex justify-end space-x-3">
                <Button onClick={() => setShowAddStudentModal(false)} variant="outline">
                  Cancel
                </Button>
                <Button 
                  onClick={handleAddStudent}
                  disabled={!newStudentEmail || loading}
                  className="bg-blue-600 hover:bg-blue-700"
                >
                  {loading ? (
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  ) : (
                    <UserPlus className="h-4 w-4 mr-2" />
                  )}
                  Add Student
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default TeacherTests;
