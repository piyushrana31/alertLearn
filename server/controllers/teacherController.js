const Teacher = require('../models/Teacher');
const Student = require('../models/Student');
const User = require('../models/User');
const { Test, TestResult } = require('../models/Test');
const Achievement = require('../models/Achievement');
const TestAssignment = require('../models/TestAssignment');

// Get Teacher Dashboard
exports.getTeacherDashboard = async (req, res) => {
  try {
    const userId = req.user.id;
    
    // Get user info
    const user = await User.findById(userId).select('firstName lastName email');
    
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }
    
    // Get or create teacher profile
    let teacher = await Teacher.findOne({ userId }).populate('students', 'studentId totalXP level rank currentStreak testStats');
    
    if (!teacher) {
      teacher = await Teacher.create({
        userId,
        school: 'Not Set',
        department: 'Emergency Preparedness',
        specialization: ['Disaster Management', 'First Aid', 'Safety Training']
      });
    }
    
    // Update last active
    await teacher.updateLastActive();
    
    // Get class performance statistics
    const classStats = await calculateClassStats(teacher.students);
    
    // Get recent test activities
    const recentActivities = await getRecentClassActivities(teacher.students);
    
    // Get upcoming assignments/deadlines
    const upcomingDeadlines = await getUpcomingDeadlines(teacher._id);
    
    res.status(200).json({
      success: true,
      data: {
        user: {
          name: `${user.firstName} ${user.lastName}`,
          email: user.email
        },
        teacher: {
          teacherId: teacher.teacherId,
          qualification: teacher.qualification,
          experience: teacher.experience,
          school: teacher.school,
          department: teacher.department,
          specialization: teacher.specialization,
          lastActive: teacher.lastActive
        },
        classOverview: {
          totalStudents: teacher.students.length,
          totalClasses: teacher.assignedClasses.length,
          averageClassScore: classStats.averageScore,
          completionRate: classStats.completionRate,
          activeStudents: classStats.activeStudents,
          strugglingStudents: classStats.strugglingStudents
        },
        recentActivities,
        upcomingDeadlines,
        quickStats: {
          testsCreated: teacher.teachingStats.totalTestsCreated,
          testsAssigned: teacher.teachingStats.totalTestsAssigned,
          studentProgressRate: classStats.progressRate,
          weeklyActiveStudents: classStats.weeklyActive
        }
      }
    });
    
  } catch (error) {
    console.error('❌ Teacher Dashboard error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error getting teacher dashboard data'
    });
  }
};

exports.assignTestToStudents = async (req, res) => {
  try {
    const userId = req.user.id;
    const { testId, studentIds, dueDate, message, priority = 'medium' } = req.body;
    
    const teacher = await Teacher.findOne({ userId });
    if (!teacher) {
      return res.status(404).json({
        success: false,
        message: 'Teacher profile not found'
      });
    }
    
    // Verify test exists
    const test = await Test.findById(testId);
    if (!test) {
      return res.status(404).json({
        success: false,
        message: 'Test not found'
      });
    }
    
    // Verify students exist and belong to teacher
    const students = await Student.find({ 
      _id: { $in: studentIds },
      _id: { $in: teacher.students }
    });
    
    if (students.length !== studentIds.length) {
      return res.status(400).json({
        success: false,
        message: 'Some students not found or not in your class'
      });
    }
    
    // Create assignments for each student
    const assignments = [];
    for (const studentId of studentIds) {
      const assignment = await TestAssignment.create({
        testId,
        teacherId: teacher._id,
        studentId,
        title: `Assignment: ${test.title}`,
        message: message || `Your teacher has assigned you a new test: ${test.title}`,
        dueDate: new Date(dueDate),
        priority
      });
      assignments.push(assignment);
    }
    
    // Update teacher stats
    teacher.teachingStats.totalTestsAssigned += assignments.length;
    await teacher.save();
    
    // Populate assignment details for response
    const populatedAssignments = await TestAssignment.find({
      _id: { $in: assignments.map(a => a._id) }
    })
    .populate('testId', 'title difficulty duration')
    .populate('studentId', 'studentId userId')
    .populate({
      path: 'studentId',
      populate: {
        path: 'userId',
        select: 'firstName lastName'
      }
    });
    
    console.log(`✅ Created ${assignments.length} test assignments`);
    
    res.status(200).json({
      success: true,
      message: `Test "${test.title}" assigned to ${assignments.length} students successfully`,
      data: {
        assignmentsCreated: assignments.length,
        testTitle: test.title,
        dueDate,
        assignments: populatedAssignments.map(assignment => ({
          assignmentId: assignment.assignmentId,
          studentName: `${assignment.studentId.userId.firstName} ${assignment.studentId.userId.lastName}`,
          studentId: assignment.studentId.studentId,
          status: assignment.status,
          assignedAt: assignment.assignedAt
        }))
      }
    });
    
  } catch (error) {
    console.error('❌ Assign Test error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error assigning test',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};


// Get Teacher's Students with Performance Data
exports.getTeacherStudents = async (req, res) => {
  try {
    const userId = req.user.id;
    const teacher = await Teacher.findOne({ userId });
    
    if (!teacher) {
      return res.status(404).json({
        success: false,
        message: 'Teacher profile not found'
      });
    }
    
    // Get students with detailed information
    const students = await Student.find({ _id: { $in: teacher.students } })
      .populate('userId', 'firstName lastName email')
      .sort({ totalXP: -1 });
    
    // Get recent test results for each student
    const studentsWithResults = await Promise.all(
      students.map(async (student) => {
        const recentTests = await TestResult.find({ studentId: student._id })
          .populate('testId', 'title category difficulty')
          .sort({ completedAt: -1 })
          .limit(3);
        
        return {
          id: student._id,
          studentId: student.studentId,
          name: `${student.userId.firstName} ${student.userId.lastName}`,
          email: student.userId.email,
          grade: student.grade,
          school: student.school,
          
          // Performance Data
          totalXP: student.totalXP || 0,
          level: student.level || 1,
          rank: student.rank || 'Beginner',
          currentStreak: student.currentStreak || 0,
          longestStreak: student.longestStreak || 0,
          
          // Test Statistics
          testsCompleted: student.testStats?.totalTestsCompleted || 0,
          averageScore: Math.round((student.testStats?.averageScore || 0) * 100) / 100,
          perfectScores: student.testStats?.perfectScores || 0,
          
          // Recent Performance
          recentTests: recentTests.map(test => ({
            testTitle: test.testId?.title || 'Unknown Test',
            category: test.testId?.category || 'general',
            difficulty: test.testId?.difficulty || 'Beginner',
            score: test.percentage,
            completedAt: test.completedAt,
            xpEarned: test.xpEarned
          })),
          
          // Performance Status
          status: getStudentStatus(student),
          lastActive: student.updatedAt
        };
      })
    );
    
    res.status(200).json({
      success: true,
      data: {
        students: studentsWithResults,
        totalStudents: studentsWithResults.length,
        classAverage: studentsWithResults.length > 0 
          ? Math.round(studentsWithResults.reduce((sum, s) => sum + s.averageScore, 0) / studentsWithResults.length)
          : 0
      }
    });
    
  } catch (error) {
    console.error('❌ Get Teacher Students error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error getting students data'
    });
  }
};

// Add Student to Teacher's Class
exports.addStudentToClass = async (req, res) => {
  try {
    const userId = req.user.id;
    const { studentEmail, className } = req.body;
    
    const teacher = await Teacher.findOne({ userId });
    if (!teacher) {
      return res.status(404).json({
        success: false,
        message: 'Teacher profile not found'
      });
    }
    
    // Find student by email
    const studentUser = await User.findOne({ email: studentEmail, role: 'student' });
    if (!studentUser) {
      return res.status(404).json({
        success: false,
        message: 'Student not found with this email'
      });
    }
    
    const student = await Student.findOne({ userId: studentUser._id });
    if (!student) {
      return res.status(404).json({
        success: false,
        message: 'Student profile not found'
      });
    }
    
    // Add student to teacher's class
    await teacher.addStudent(student._id);
    
    // Add class info if provided
    if (className) {
      const existingClass = teacher.assignedClasses.find(c => c.className === className);
      if (existingClass) {
        existingClass.studentCount += 1;
      } else {
        teacher.assignedClasses.push({
          className,
          grade: student.grade || 'Not Set',
          subject: 'Disaster Preparedness',
          studentCount: 1
        });
      }
      await teacher.save();
    }
    
    res.status(200).json({
      success: true,
      message: `Student ${studentUser.firstName} ${studentUser.lastName} added to your class successfully`,
      data: {
        studentId: student.studentId,
        studentName: `${studentUser.firstName} ${studentUser.lastName}`,
        className: className || 'Default Class'
      }
    });
    
  } catch (error) {
    console.error('❌ Add Student error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error adding student to class'
    });
  }
};

// Get Class Performance Analytics
exports.getClassAnalytics = async (req, res) => {
  try {
    const userId = req.user.id;
    const { timeframe = 'week' } = req.query;
    
    const teacher = await Teacher.findOne({ userId }).populate('students');
    if (!teacher) {
      return res.status(404).json({
        success: false,
        message: 'Teacher profile not found'
      });
    }
    
    // Calculate date range
    const dateFilter = getDateFilter(timeframe);
    
    // Get test results for all students in timeframe
    const testResults = await TestResult.find({
      studentId: { $in: teacher.students.map(s => s._id) },
      completedAt: { $gte: dateFilter }
    }).populate('testId', 'title category difficulty');
    
    // Calculate analytics
    const analytics = calculateClassAnalytics(testResults, teacher.students);
    
    res.status(200).json({
      success: true,
      data: {
        timeframe,
        totalStudents: teacher.students.length,
        activeStudents: analytics.activeStudents,
        
        // Performance Metrics
        averageScore: analytics.averageScore,
        completionRate: analytics.completionRate,
        improvementRate: analytics.improvementRate,
        
        // Category Performance
        categoryPerformance: analytics.categoryPerformance,
        
        // Difficulty Analysis
        difficultyPerformance: analytics.difficultyPerformance,
        
        // Student Rankings
        topPerformers: analytics.topPerformers,
        needsAttention: analytics.needsAttention,
        
        // Recent Activity
        recentActivity: analytics.recentActivity,
        
        // Trends
        performanceTrend: analytics.performanceTrend
      }
    });
    
  } catch (error) {
    console.error('❌ Class Analytics error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error getting class analytics'
    });
  }
};

// Assign Test to Students
exports.assignTestToStudents = async (req, res) => {
  try {
    const userId = req.user.id;
    const { testId, studentIds, dueDate, message } = req.body;
    
    const teacher = await Teacher.findOne({ userId });
    if (!teacher) {
      return res.status(404).json({
        success: false,
        message: 'Teacher profile not found'
      });
    }
    
    // Verify test exists
    const test = await Test.findById(testId);
    if (!test) {
      return res.status(404).json({
        success: false,
        message: 'Test not found'
      });
    }
    
    // For now, we'll just log the assignment (you can extend this with a TestAssignment model)
    console.log(`📝 Teacher ${teacher.teacherId} assigned test "${test.title}" to ${studentIds.length} students`);
    
    // Update teacher stats
    teacher.teachingStats.totalTestsAssigned += 1;
    await teacher.save();
    
    res.status(200).json({
      success: true,
      message: `Test "${test.title}" assigned to ${studentIds.length} students successfully`,
      data: {
        testTitle: test.title,
        studentsCount: studentIds.length,
        dueDate,
        message
      }
    });
    
  } catch (error) {
    console.error('❌ Assign Test error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error assigning test'
    });
  }
};

// Helper Functions
async function calculateClassStats(students) {
  if (!students || students.length === 0) {
    return {
      averageScore: 0,
      completionRate: 0,
      activeStudents: 0,
      strugglingStudents: 0,
      progressRate: 0,
      weeklyActive: 0
    };
  }
  
  const totalStudents = students.length;
  const totalScore = students.reduce((sum, student) => sum + (student.testStats?.averageScore || 0), 0);
  const averageScore = Math.round((totalScore / totalStudents) * 100) / 100;
  
  const weekAgo = new Date();
  weekAgo.setDate(weekAgo.getDate() - 7);
  
  const weeklyActive = students.filter(student => 
    new Date(student.updatedAt) > weekAgo
  ).length;
  
  const strugglingStudents = students.filter(student => 
    (student.testStats?.averageScore || 0) < 60
  ).length;
  
  return {
    averageScore,
    completionRate: Math.round((weeklyActive / totalStudents) * 100),
    activeStudents: weeklyActive,
    strugglingStudents,
    progressRate: Math.round(((totalStudents - strugglingStudents) / totalStudents) * 100),
    weeklyActive
  };
}

async function getRecentClassActivities(students) {
  if (!students || students.length === 0) return [];
  
  try {
    const studentIds = students.map(s => s._id);
    const recentResults = await TestResult.find({
      studentId: { $in: studentIds }
    })
    .populate('studentId', 'studentId')
    .populate('testId', 'title category')
    .sort({ completedAt: -1 })
    .limit(10);
    
    return recentResults.map(result => ({
      studentId: result.studentId?.studentId || 'Unknown',
      testTitle: result.testId?.title || 'Unknown Test',
      category: result.testId?.category || 'general',
      score: result.percentage,
      status: result.status,
      completedAt: result.completedAt,
      xpEarned: result.xpEarned
    }));
  } catch (error) {
    console.error('Error getting recent activities:', error);
    return [];
  }
}

async function getUpcomingDeadlines(teacherId) {
  // Placeholder for assignment deadlines
  // You can extend this with a TestAssignment model
  return [
    {
      type: 'assignment',
      title: 'Fire Safety Assessment',
      dueDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000), // 3 days from now
      studentsAssigned: 25,
      completed: 12
    },
    {
      type: 'reminder',
      title: 'Weekly Progress Review',
      dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 1 week from now
      description: 'Review student progress and provide feedback'
    }
  ];
}

function getStudentStatus(student) {
  const avgScore = student.testStats?.averageScore || 0;
  const testsCompleted = student.testStats?.totalTestsCompleted || 0;
  const streak = student.currentStreak || 0;
  
  if (avgScore >= 90 && streak >= 7) return 'excellent';
  if (avgScore >= 75 && testsCompleted >= 3) return 'good';
  if (avgScore >= 60) return 'average';
  if (testsCompleted === 0) return 'not-started';
  return 'needs-attention';
}

function getDateFilter(timeframe) {
  const now = new Date();
  switch (timeframe) {
    case 'day':
      return new Date(now.setDate(now.getDate() - 1));
    case 'week':
      return new Date(now.setDate(now.getDate() - 7));
    case 'month':
      return new Date(now.setMonth(now.getMonth() - 1));
    default:
      return new Date(now.setDate(now.getDate() - 7));
  }
}

function calculateClassAnalytics(testResults, students) {
  // Placeholder analytics calculation
  return {
    activeStudents: students.length,
    averageScore: testResults.length > 0 
      ? testResults.reduce((sum, r) => sum + r.percentage, 0) / testResults.length 
      : 0,
    completionRate: 75,
    improvementRate: 12,
    categoryPerformance: {},
    difficultyPerformance: {},
    topPerformers: [],
    needsAttention: [],
    recentActivity: [],
    performanceTrend: 'improving'
  };
}

// Get Available Tests for Teachers
exports.getTeacherTests = async (req, res) => {
  try {
    const userId = req.user.id;
    console.log('🔍 Getting tests for teacher:', userId);
    
    // Get student profile to check level (teachers can see all tests)
    const tests = await Test.find({})
      .select('title description difficulty duration xpReward maxPoints category features questions')
      .sort({ difficulty: 1, title: 1 });

    console.log('📊 Found tests in database:', tests.length);

    // Format tests the same way as student endpoint
    const formattedTests = tests.map(test => ({
      id: test._id,
      title: test.title,
      description: test.description,
      subject: test.subject || test.category,
      category: test.category,
      difficulty: test.difficulty,
      duration: test.duration,
      questions: test.questions?.length || 0,
      xpReward: test.xpReward,
      maxPoints: test.maxPoints,
      features: test.features || [],
      // Teacher-specific fields
      attempts: 0,
      maxAttempts: 999, // Teachers can assign unlimited times
      canAttempt: true,
      bestScore: 0,
      lastAttempted: null,
      status: 'available-for-assignment',
      totalXPEarned: 0
    }));

    console.log('✅ Formatted tests for teacher:', formattedTests.length);

    res.status(200).json({
      success: true,
      data: {
        tests: formattedTests,
        totalTests: formattedTests.length,
        teacherLevel: 'Master', // Teachers see all levels
        recommendedDifficulty: 'All'
      }
    });
    
  } catch (error) {
    console.error('❌ Get teacher tests error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error getting tests for teacher',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};



module.exports = exports;
