"use client"
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Users, 
  BookOpen, 
  TrendingUp, 
  Award, 
  Clock, 
  Target,
  AlertCircle,
  CheckCircle,
  Star,
  Calendar,
  FileText,
  UserPlus,
  BarChart3
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { useTheme } from '../contexts/ThemeContext';
import apiService from '../services/api';

function TeacherDashboard() {
  const [dashboardData, setDashboardData] = useState(null);
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState('overview');
  const navigate = useNavigate();
  const { darkMode } = useTheme();

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      setLoading(true);
      
      // Load all teacher data
      const [dashboardRes, studentsRes] = await Promise.all([
        apiService.getTeacherDashboard(),
        apiService.getTeacherStudents()
      ]);
      
      if (dashboardRes.success) {
        setDashboardData(dashboardRes.data);
      }
      
      if (studentsRes.success) {
        setStudents(studentsRes.data.students);
      }
      
    } catch (err) {
      setError(err.message);
      console.error('Dashboard load error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddStudent = async () => {
    const studentEmail = prompt('Enter student email address:');
    if (studentEmail) {
      try {
        const response = await apiService.addStudentToClass(studentEmail, 'Main Class');
        if (response.success) {
          alert(`Student ${response.data.studentName} added successfully!`);
          loadDashboardData(); // Refresh data
        }
      } catch (err) {
        alert('Error adding student: ' + err.message);
      }
    }
  };

  if (loading) {
    return (
      <div className={`min-h-screen flex items-center justify-center ${darkMode ? 'bg-gray-900' : 'bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100'}`}>
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-purple-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className={`text-lg ${darkMode ? 'text-white' : 'text-gray-700'}`}>Loading your teacher dashboard...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className={`min-h-screen flex items-center justify-center ${darkMode ? 'bg-gray-900' : 'bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100'}`}>
        <div className="text-center">
          <AlertCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
          <h2 className={`text-2xl font-bold mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Dashboard Error</h2>
          <p className={`text-lg mb-4 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>{error}</p>
          <Button onClick={loadDashboardData} className="bg-purple-600 hover:bg-purple-700">
            Try Again
          </Button>
        </div>
      </div>
    );
  }

  const teacher = dashboardData?.teacher;
  const user = dashboardData?.user;
  const classOverview = dashboardData?.classOverview;

  return (
    <div className={`min-h-screen transition-colors duration-200 ${darkMode ? 'bg-gray-900' : 'bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100'}`}>
      <div className="container mx-auto px-4 py-8">
        
        {/* Header Section */}
        <div className="mb-8">
          <div className={`p-6 rounded-2xl shadow-xl ${darkMode ? 'bg-gray-800' : 'bg-white/80 backdrop-blur-sm'}`}>
            <div className="flex items-center justify-between">
              <div>
                <h1 className={`text-3xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  Welcome, {user?.name.split(' ')[0]}! 👩‍🏫
                </h1>
                <p className={`text-lg mt-2 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Disaster Preparedness Educator • {teacher?.school}
                </p>
              </div>
              <div className="flex items-center space-x-4">
                <div className="text-center">
                  <div className={`text-2xl font-bold ${darkMode ? 'text-purple-400' : 'text-purple-600'}`}>
                    {teacher?.teacherId}
                  </div>
                  <div className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    Teacher ID
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          
          {/* Total Students */}
          <Card className={`${darkMode ? 'bg-gray-800' : 'bg-white/80 backdrop-blur-sm'} hover:shadow-lg transition-shadow`}>
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="p-3 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg">
                  <Users className="w-6 h-6 text-white" />
                </div>
                <div className="ml-4">
                  <h3 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                    {classOverview?.totalStudents || 0}
                  </h3>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Total Students</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Average Score */}
          <Card className={`${darkMode ? 'bg-gray-800' : 'bg-white/80 backdrop-blur-sm'} hover:shadow-lg transition-shadow`}>
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="p-3 bg-gradient-to-r from-green-500 to-emerald-500 rounded-lg">
                  <Target className="w-6 h-6 text-white" />
                </div>
                <div className="ml-4">
                  <h3 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                    {Math.round(classOverview?.averageClassScore || 0)}%
                  </h3>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Class Average</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Active Students */}
          <Card className={`${darkMode ? 'bg-gray-800' : 'bg-white/80 backdrop-blur-sm'} hover:shadow-lg transition-shadow`}>
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="p-3 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-lg">
                  <TrendingUp className="w-6 h-6 text-white" />
                </div>
                <div className="ml-4">
                  <h3 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                    {classOverview?.activeStudents || 0}
                  </h3>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Active This Week</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Completion Rate */}
          <Card className={`${darkMode ? 'bg-gray-800' : 'bg-white/80 backdrop-blur-sm'} hover:shadow-lg transition-shadow`}>
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="p-3 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-lg">
                  <CheckCircle className="w-6 h-6 text-white" />
                </div>
                <div className="ml-4">
                  <h3 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                    {classOverview?.completionRate || 0}%
                  </h3>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Completion Rate</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Student Management */}
          <div className="lg:col-span-2">
            <Card className={`${darkMode ? 'bg-gray-800' : 'bg-white/80 backdrop-blur-sm'} shadow-xl`}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className={darkMode ? 'text-white' : 'text-gray-900'}>
                      👥 Your Students
                    </CardTitle>
                    <CardDescription className={darkMode ? 'text-gray-400' : 'text-gray-600'}>
                      Monitor student progress and performance
                    </CardDescription>
                  </div>
                  <Button 
                    onClick={handleAddStudent}
                    className="bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700"
                  >
                    <UserPlus className="w-4 h-4 mr-2" />
                    Add Student
                  </Button>
                </div>
              </CardHeader>
              
              <CardContent>
                {students.length === 0 ? (
                  <div className="text-center py-8">
                    <Users className={`w-16 h-16 mx-auto mb-4 ${darkMode ? 'text-gray-600' : 'text-gray-400'}`} />
                    <h3 className={`text-lg font-semibold mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                      No Students Yet
                    </h3>
                    <p className={`mb-4 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                      Add students to your class to start monitoring their progress
                    </p>
                    <Button onClick={handleAddStudent} variant="outline">
                      Add Your First Student
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {students.slice(0, 5).map((student) => (
                      <div key={student.id} className={`p-4 rounded-lg border ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'}`}>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-4">
                            <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white font-bold ${
                              student.status === 'excellent' ? 'bg-green-500' :
                              student.status === 'good' ? 'bg-blue-500' :
                              student.status === 'average' ? 'bg-yellow-500' :
                              student.status === 'not-started' ? 'bg-gray-500' : 'bg-red-500'
                            }`}>
                              {student.name.split(' ').map(n => n[0]).join('')}
                            </div>
                            
                            <div>
                              <h4 className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                                {student.name}
                              </h4>
                              <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                                {student.studentId} • Level {student.level} • {student.totalXP} XP
                              </p>
                            </div>
                          </div>
                          
                          <div className="text-right">
                            <div className={`text-lg font-bold ${
                              student.averageScore >= 90 ? 'text-green-600' :
                              student.averageScore >= 75 ? 'text-blue-600' :
                              student.averageScore >= 60 ? 'text-yellow-600' : 'text-red-600'
                            }`}>
                              {student.averageScore}%
                            </div>
                            <div className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                              {student.testsCompleted} tests
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                    
                    {students.length > 5 && (
                      <Button 
                        variant="outline" 
                        className="w-full" 
                        onClick={() => navigate('/dashboard2/students')}
                      >
                        View All {students.length} Students
                      </Button>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Quick Actions & Recent Activity */}
          <div className="space-y-6">
            
            {/* Quick Actions */}
            <Card className={`${darkMode ? 'bg-gray-800' : 'bg-white/80 backdrop-blur-sm'} shadow-xl`}>
              <CardHeader>
                <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'} flex items-center`}>
                  <Calendar className="w-5 h-5 mr-2" />
                  Quick Actions
                </CardTitle>
              </CardHeader>
              
              <CardContent className="space-y-3">
                <Button 
                  variant="outline" 
                  className="w-full justify-start"
                  onClick={() => navigate('/dashboard2/tests')}
                >
                  <BookOpen className="w-4 h-4 mr-2" />
                  Assign New Test
                </Button>
                
                <Button 
                  variant="outline" 
                  className="w-full justify-start"
                  onClick={() => navigate('/dashboard2/analytics')}
                >
                  <BarChart3 className="w-4 h-4 mr-2" />
                  View Analytics
                </Button>
                
                <Button 
                  variant="outline" 
                  className="w-full justify-start"
                  onClick={() => navigate('/dashboard2/reports')}
                >
                  <FileText className="w-4 h-4 mr-2" />
                  Generate Reports
                </Button>
              </CardContent>
            </Card>

            {/* Teacher Info */}
            <Card className={`${darkMode ? 'bg-gray-800' : 'bg-white/80 backdrop-blur-sm'} shadow-xl`}>
              <CardHeader>
                <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'} flex items-center`}>
                  <Star className="w-5 h-5 mr-2" />
                  Your Profile
                </CardTitle>
              </CardHeader>
              
              <CardContent className="space-y-3">
                <div>
                  <div className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Experience</div>
                  <div className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                    {teacher?.experience || 0} years
                  </div>
                </div>
                
                <div>
                  <div className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Qualification</div>
                  <div className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                    {teacher?.qualification || 'Not Set'}
                  </div>
                </div>
                
                <div>
                  <div className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Department</div>
                  <div className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                    {teacher?.department}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TeacherDashboard;
