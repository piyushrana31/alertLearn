const express = require('express');
const router = express.Router();

// GET /api/student/dashboard
router.get('/dashboard', (req, res) => {
  try {
    console.log('📊 Student dashboard requested');
    
    res.json({
      success: true,
      data: {
        user: {
          firstName: 'John',
          lastName: 'Student',
          email: 'john.student@alertlearn.com'
        },
        student: {
          level: 3,
          totalXP: 450,
          currentStreak: 5
        }
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error loading student dashboard'
    });
  }
});

// GET /api/student/tests
router.get('/tests', (req, res) => {
  try {
    console.log('📚 Student tests requested');
    
    const mockTests = [
      {
        id: '1',
        title: 'Fire Safety Basics',
        difficulty: 'Beginner',
        duration: 15,
        xpReward: 50
      }
    ];
    
    res.json({
      success: true,
      data: {
        tests: mockTests,
        totalTests: mockTests.length
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error loading tests'
    });
  }
});

module.exports = router;
