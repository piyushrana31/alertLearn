const Student = require('../models/Student');
const Achievement = require('../models/Achievement');
const { TestResult } = require('../models/Test');
const User = require('../models/User');

// Get Student Dashboard Data
exports.getStudentDashboard = async (req, res) => {
  try {
    // Return empty assignments for now
    res.status(200).json({
      success: true,
      data: {
        assignments: [],
        totalAssignments: 0,
        pendingAssignments: 0,
        overdueAssignments: 0
      }
    });
  } catch (error) {
    console.error('❌ Get Student Assignments error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error getting assignments'
    });
  }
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
    
    // Get or create student profile
    let student = await Student.findOne({ userId });
    
    if (!student) {
      // Create student profile if doesn't exist
      student = await Student.create({
        userId,
        grade: 'Not Set',
        school: 'Not Set',
        totalXP: 0,
        level: 1,
        currentStreak: 0,
        longestStreak: 0,
        testStats: {
          totalTestsCompleted: 0,
          averageScore: 0,
          totalTestTime: 0,
          perfectScores: 0,
          categoryPerformance: {}
        },
        streakData: {
          current: 0,
          longest: 0,
          lastActivity: new Date()
        }
      });
    }
    
    // Initialize missing fields
    if (!student.testStats) {
      student.testStats = {
        totalTestsCompleted: 0,
        averageScore: 0,
        totalTestTime: 0,
        perfectScores: 0,
        categoryPerformance: {}
      };
    }
    
    if (!student.streakData) {
      student.streakData = {
        current: 0,
        longest: 0,
        lastActivity: new Date()
      };
    }
    
    // Update streak if method exists
    if (student.updateStreak && typeof student.updateStreak === 'function') {
      student.updateStreak();
    }
    await student.save();

    // Get recent test results - SAFE VERSION
    let formattedRecentTests = [];
    try {
      const recentTests = await TestResult.find({ studentId: student._id })
        .sort({ completedAt: -1 })
        .limit(5)
        .populate('testId', 'title difficulty category');

      // Filter out null testId entries and format safely
      formattedRecentTests = recentTests
        .filter(test => test.testId && test.testId._id) // Remove null/undefined testId
        .map(test => ({
          testId: test.testId._id,
          title: test.testId.title,
          difficulty: test.testId.difficulty,
          category: test.testId.category,
          score: test.score,
          maxScore: test.maxScore,
          percentage: test.percentage,
          xpEarned: test.xpEarned,
          completedAt: test.completedAt,
          status: test.status
        }));
    } catch (testError) {
      console.log('⚠️ Recent tests query failed, continuing without them:', testError.message);
    }

    // Calculate XP progress
    const levelThresholds = [0, 300, 700, 1200, 1800, 2500, 3300, 4200, 5200, 6300];
    const currentLevel = student.level || 1;
    const nextLevelXP = levelThresholds[currentLevel] || levelThresholds[levelThresholds.length - 1];
    const xpToNextLevel = Math.max(0, nextLevelXP - (student.totalXP || 0));
    
    // Get achievements count safely
    let totalAchievements = 0;
    try {
      totalAchievements = await Achievement.countDocuments({ isActive: true });
    } catch (achievementError) {
      console.log('⚠️ Achievement count failed:', achievementError.message);
    }
    
    const unlockedCount = student.unlockedAchievements ? student.unlockedAchievements.length : 0;
    
    // Calculate global rank safely
    let globalRank = 1;
    try {
      const studentsWithHigherXP = await Student.countDocuments({ 
        totalXP: { $gt: student.totalXP || 0 } 
      });
      globalRank = studentsWithHigherXP + 1;
      student.globalRank = globalRank;
      await student.save();
    } catch (rankError) {
      console.log('⚠️ Global rank calculation failed:', rankError.message);
    }
    
    res.status(200).json({
      success: true,
      data: {
        user: {
          name: `${user.firstName} ${user.lastName}`,
          email: user.email
        },
        profile: {
          studentId: student.studentId,
          grade: student.grade || 'Not Set',
          school: student.school || 'Not Set',
          
          // Gamification Data
          totalXP: student.totalXP || 0,
          level: student.level || 1,
          xpToNextLevel,
          nextLevelXP,
          
          // Ranking
          rank: student.rank || 'Beginner',
          globalRank,
          
          // Streak Data
          currentStreak: student.streakData?.current || student.currentStreak || 0,
          longestStreak: student.streakData?.longest || student.longestStreak || 0,
          
          // Test Statistics
          totalTests: student.testStats?.totalTestsCompleted || 0,
          averageScore: Math.round((student.testStats?.averageScore || 0) * 100) / 100,
          perfectScores: student.testStats?.perfectScores || 0,
          
          // Achievements
          achievementsUnlocked: unlockedCount,
          totalAchievements,
          achievementProgress: totalAchievements > 0 ? Math.round((unlockedCount / totalAchievements) * 100) : 0,
          
          // Recent achievements
          recentAchievements: student.unlockedAchievements 
            ? student.unlockedAchievements
                .sort((a, b) => b.unlockedAt - a.unlockedAt)
                .slice(0, 3)
            : []
        },
        
        // Recent tests - now safe from null errors
        recentTests: formattedRecentTests,
        
        // Category performance
        categoryPerformance: student.testStats?.categoryPerformance || {},
        
        // Learning insights
        insights: {
          strongSubjects: student.learningProfile?.strongSubjects || [],
          weakSubjects: student.learningProfile?.weakSubjects || [],
          preferredDifficulty: student.learningProfile?.preferredDifficulty || 'Beginner',
          averageSessionTime: student.learningProfile?.averageSessionTime || 0
        }
      }
    });
    
  } catch (error) {
    console.error('❌ Dashboard error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error getting dashboard data'
    });
  }
};


// Get Student Achievements
exports.getStudentAchievements = async (req, res) => {
  try {
    const userId = req.user.id;
    
    const student = await Student.findOne({ userId });
    if (!student) {
      return res.status(404).json({
        success: false,
        message: 'Student profile not found'
      });
    }
    
    // Get all available achievements
    const allAchievements = await Achievement.find({ isActive: true });
    
    // Get student's unlocked achievements
    const unlockedIds = student.unlockedAchievements.map(a => a.achievementId);
    
    // Separate locked and unlocked
    const achievements = allAchievements.map(achievement => {
      const isUnlocked = unlockedIds.includes(achievement.achievementId);
      const unlockedData = student.unlockedAchievements.find(a => a.achievementId === achievement.achievementId);
      
      return {
        id: achievement.achievementId,
        name: achievement.name,
        description: achievement.description,
        icon: achievement.icon,
        category: achievement.category,
        difficulty: achievement.difficulty,
        xpReward: achievement.xpReward,
        requirements: achievement.requirements,
        isUnlocked,
        unlockedAt: unlockedData?.unlockedAt || null,
        progress: isUnlocked ? 100 : calculateAchievementProgress(achievement, student)
      };
    });
    
    res.status(200).json({
      success: true,
      data: {
        achievements,
        summary: {
          total: achievements.length,
          unlocked: unlockedIds.length,
          locked: achievements.length - unlockedIds.length,
          totalXPEarned: student.unlockedAchievements.reduce((sum, a) => sum + (a.xpEarned || 0), 0)
        }
      }
    });
    
  } catch (error) {
    console.error('Achievements error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error getting achievements'
    });
  }
};

// Get Leaderboard
exports.getLeaderboard = async (req, res) => {
  try {
    const { timeframe = 'all', limit = 10 } = req.query;
    
    let dateFilter = {};
    if (timeframe === 'week') {
      const weekAgo = new Date();
      weekAgo.setDate(weekAgo.getDate() - 7);
      dateFilter = { lastActiveDate: { $gte: weekAgo } };
    } else if (timeframe === 'month') {
      const monthAgo = new Date();
      monthAgo.setMonth(monthAgo.getMonth() - 1);
      dateFilter = { lastActiveDate: { $gte: monthAgo } };
    }
    
    // Get top students
    const topStudents = await Student.find(dateFilter)
      .populate('userId', 'firstName lastName')
      .sort({ totalXP: -1 })
      .limit(parseInt(limit));
    
    // Get current user's position
    const userId = req.user.id;
    const currentStudent = await Student.findOne({ userId });
    let userRank = null;
    
    if (currentStudent) {
      const studentsWithHigherXP = await Student.countDocuments({
        ...dateFilter,
        totalXP: { $gt: currentStudent.totalXP }
      });
      userRank = studentsWithHigherXP + 1;
    }
    
    const leaderboard = topStudents.map((student, index) => ({
      rank: index + 1,
      studentId: student.studentId,
      name: student.userId.firstName + ' ' + student.userId.lastName,
      school: student.school,
      grade: student.grade,
      totalXP: student.totalXP,
      level: student.level,
      rank: student.rank,
      currentStreak: student.streakData.current,
      testsCompleted: student.testStats.totalTestsCompleted,
      isCurrentUser: student.userId._id.toString() === userId
    }));
    
    res.status(200).json({
      success: true,
      data: {
        leaderboard,
        currentUserRank: userRank,
        timeframe,
        totalStudents: await Student.countDocuments(dateFilter)
      }
    });
    
  } catch (error) {
    console.error('Leaderboard error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error getting leaderboard'
    });
  }
};

exports.getStudentAssignments = async (req, res) => {
  try {
    const userId = req.user.id;
    
    const student = await Student.findOne({ userId });
    if (!student) {
      return res.status(404).json({
        success: false,
        message: 'Student profile not found'
      });
    }
    
    // Get assignments for this student
    const assignments = await TestAssignment.find({ studentId: student._id })
      .populate('testId', 'title description difficulty duration xpReward category')
      .populate('teacherId', 'teacherId')
      .populate({
        path: 'teacherId',
        populate: {
          path: 'userId',
          select: 'firstName lastName'
        }
      })
      .sort({ assignedAt: -1 });
    
    // Update assignment statuses
    const updatedAssignments = assignments.map(assignment => {
      assignment.updateStatus();
      return assignment;
    });
    
    // Save updated statuses
    await Promise.all(updatedAssignments.map(a => a.save()));
    
    // Format assignments for frontend
    const formattedAssignments = updatedAssignments.map(assignment => ({
      id: assignment._id,
      assignmentId: assignment.assignmentId,
      title: assignment.title,
      message: assignment.message,
      
      // Test Details
      test: {
        id: assignment.testId._id,
        title: assignment.testId.title,
        description: assignment.testId.description,
        difficulty: assignment.testId.difficulty,
        duration: assignment.testId.duration,
        xpReward: assignment.testId.xpReward,
        category: assignment.testId.category
      },
      
      // Teacher Details
      teacher: {
        id: assignment.teacherId._id,
        teacherId: assignment.teacherId.teacherId,
        name: `${assignment.teacherId.userId.firstName} ${assignment.teacherId.userId.lastName}`
      },
      
      // Timing
      assignedAt: assignment.assignedAt,
      dueDate: assignment.dueDate,
      
      // Status
      status: assignment.status,
      priority: assignment.priority,
      
      // Completion
      startedAt: assignment.startedAt,
      completedAt: assignment.completedAt,
      score: assignment.score,
      
      // Calculated fields
      isOverdue: new Date() > assignment.dueDate && assignment.status !== 'completed',
      daysLeft: Math.ceil((assignment.dueDate - new Date()) / (1000 * 60 * 60 * 24)),
      timeLeft: assignment.dueDate - new Date()
    }));
    
    res.status(200).json({
      success: true,
      data: {
        assignments: formattedAssignments,
        totalAssignments: formattedAssignments.length,
        pendingAssignments: formattedAssignments.filter(a => a.status === 'assigned').length,
        overdueAssignments: formattedAssignments.filter(a => a.isOverdue).length
      }
    });
    
  } catch (error) {
    console.error('❌ Get Student Assignments error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error getting assignments'
    });
  }
};

// Update Student Profile
exports.updateStudentProfile = async (req, res) => {
  try {
    const userId = req.user.id;
    const { grade, school, preferences } = req.body;
    
    const updateData = {};
    if (grade) updateData.grade = grade;
    if (school) updateData.school = school;
    if (preferences) updateData.preferences = preferences;
    
    const student = await Student.findOneAndUpdate(
      { userId },
      updateData,
      { new: true, runValidators: true }
    );
    
    if (!student) {
      return res.status(404).json({
        success: false,
        message: 'Student profile not found'
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'Profile updated successfully',
      data: {
        grade: student.grade,
        school: student.school,
        preferences: student.preferences
      }
    });
    
  } catch (error) {
    console.error('Update profile error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error updating profile'
    });
  }
};

// Helper function to calculate achievement progress
function calculateAchievementProgress(achievement, student) {
  const req = achievement.requirements;
  let progress = 0;
  
  if (req.testsCompleted) {
    progress = Math.min((student.testStats.totalTestsCompleted / req.testsCompleted) * 100, 100);
  } else if (req.streakDays) {
    progress = Math.min((student.streakData.longest / req.streakDays) * 100, 100);
  } else if (req.minimumScore) {
    progress = Math.min((student.testStats.averageScore / req.minimumScore) * 100, 100);
  }
  
  return Math.round(progress);
}

module.exports = exports;
