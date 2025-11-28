const express = require('express');
const router = express.Router();

// Mock teacher data
const mockTeacherData = {
  teacher: {
    teacherId: 'TEA001',
    experience: 5,
    qualification: 'M.Ed in Safety Education',
    school: 'AlertLearn Academy'
  },
  classOverview: {
    totalStudents: 25,
    averageClassScore: 87,
    activeThisWeek: 22,
    completionRate: 88
  },
  recentActivity: [
    {
      id: 1,
      type: 'test_completed',
      student: 'Alex Kumar',
      test: 'Fire Safety Basics',
      score: 95,
      timestamp: new Date()
    }
  ]
};

// GET /api/teacher/dashboard
router.get('/dashboard', (req, res) => {
  try {
    console.log('📊 Teacher dashboard requested');
    
    res.json({
      success: true,
      data: {
        user: {
          name: 'Sarah Teacher',
          email: 'sarah.teacher@alertlearn.com',
          role: 'teacher'
        },
        ...mockTeacherData
      }
    });
  } catch (error) {
    console.error('❌ Teacher dashboard error:', error);
    res.status(500).json({
      success: false,
      message: 'Error loading teacher dashboard'
    });
  }
});

// GET /api/teacher/students  
router.get('/students', (req, res) => {
  try {
    console.log('👥 Teacher students requested');
    
    const mockStudents = [
      {
        studentId: 'STU001',
        name: 'Alex Kumar',
        email: 'alex.kumar@student.com',
        level: 5,
        totalXP: 850,
        averageScore: 92
      }
    ];
    
    res.json({
      success: true,
      data: {
        students: mockStudents,
        totalStudents: mockStudents.length
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error loading students'
    });
  }
});

module.exports = router;
