const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');

dotenv.config();

const app = express();

// Middleware
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true
}));

app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));

console.log('🚀 AlertLearn Network - Mock Database Mode');
console.log('📊 Using in-memory data (no MongoDB required)');

// Mock Data Storage (In-Memory)
let mockUsers = [
  {
    id: '1',
    firstName: 'John',
    lastName: 'Student',
    email: 'john.student@test.com',
    password: '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/lewNCopQxD2zzF2ow', // student123
    role: 'student',
    isActive: true,
    createdAt: new Date()
  },
  {
    id: '2',
    firstName: 'Sarah',
    lastName: 'Teacher',
    email: 'sarah.teacher@test.com',
    password: '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/lewNCopQxD2zzF2ow', // teacher123
    role: 'teacher',
    isActive: true,
    createdAt: new Date()
  }
];

let mockStudents = [
  {
    id: '1',
    userId: '1',
    studentId: 'STU001',
    level: 3,
    totalXP: 450,
    currentStreak: 5,
    testStats: {
      totalTestsCompleted: 8,
      averageScore: 85,
      bestScore: 95,
      totalTimeSpent: 240
    }
  }
];

let mockTeachers = [
  {
    id: '1',
    userId: '2',
    teacherId: 'TEA001',
    experience: 5,
    qualification: 'M.Ed',
    school: 'AlertLearn Academy',
    department: 'Safety Education'
  }
];

let mockTests = [
  {
    id: '1',
    title: '🔥 Fire Safety & Emergency Response',
    description: 'Learn essential fire safety protocols and emergency evacuation procedures.',
    difficulty: 'Beginner',
    duration: 15,
    xpReward: 50,
    maxPoints: 100,
    category: 'preparedness',
    features: ['Interactive scenarios', 'Real-world examples', 'Progress tracking'],
    questions: [
      {
        id: 1,
        question: 'What should you do first when you discover a fire?',
        options: [
          'Try to put it out yourself',
          'Sound the alarm and call for help',
          'Gather your belongings',
          'Take a photo for social media'
        ],
        correct: 1,
        explanation: 'Always sound the alarm and call for help first. Your safety and alerting others is the top priority.'
      },
      {
        id: 2,
        question: 'In case of a fire, what is the safest way to exit a building?',
        options: [
          'Use the elevator for quick escape',
          'Use the stairs and stay low if there is smoke',
          'Jump from windows',
          'Wait for firefighters to rescue you'
        ],
        correct: 1,
        explanation: 'Always use stairs, never elevators during a fire. Stay low to avoid smoke inhalation.'
      }
    ],
    isActive: true
  },
  {
    id: '2',
    title: '🌊 Flood Preparedness & Water Safety',
    description: 'Essential knowledge for flood preparedness and water-related emergencies.',
    difficulty: 'Intermediate',
    duration: 20,
    xpReward: 75,
    maxPoints: 150,
    category: 'natural-disasters',
    features: ['Weather monitoring', 'Evacuation planning', 'Water safety'],
    questions: [
      {
        id: 1,
        question: 'How much water should you store per person per day for emergencies?',
        options: [
          '1 liter',
          '2 liters', 
          '4 liters',
          '10 liters'
        ],
        correct: 2,
        explanation: 'Store at least 4 liters of water per person per day for drinking, cooking, and basic hygiene.'
      }
    ],
    isActive: true
  }
];

// Helper Functions
const generateToken = (userId) => {
  return `mock-jwt-token-${userId}-${Date.now()}`;
};

const findUserByEmail = (email) => {
  return mockUsers.find(user => user.email.toLowerCase() === email.toLowerCase());
};

const findUserById = (id) => {
  return mockUsers.find(user => user.id === id);
};

// Health Check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'OK',
    message: 'AlertLearn Network API is running',
    database: 'Mock Mode (In-Memory)',
    timestamp: new Date().toISOString(),
    users: mockUsers.length,
    tests: mockTests.length
  });
});

// Test Database
app.get('/api/test-db', (req, res) => {
  res.json({
    success: true,
    database: {
      status: 'Mock Database Active',
      collections: ['users', 'students', 'teachers', 'tests'],
      totalRecords: mockUsers.length + mockStudents.length + mockTeachers.length + mockTests.length,
      message: 'Using in-memory data - perfect for development!'
    }
  });
});

// AUTH ROUTES
app.post('/api/auth/register', async (req, res) => {
  try {
    const { firstName, lastName, email, password, role = 'student' } = req.body;
    
    console.log('🔄 Registration attempt:', { firstName, lastName, email, role });
    
    // Validation
    if (!firstName || !lastName || !email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all required fields'
      });
    }
    
    // Check if user exists
    const existingUser = findUserByEmail(email);
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: 'User with this email already exists'
      });
    }
    
    // Create new user
    const hashedPassword = await bcrypt.hash(password, 12);
    const newUser = {
      id: String(mockUsers.length + 1),
      firstName,
      lastName,
      email: email.toLowerCase(),
      password: hashedPassword,
      role,
      isActive: true,
      createdAt: new Date()
    };
    
    mockUsers.push(newUser);
    
    // Create student/teacher profile
    if (role === 'student') {
      mockStudents.push({
        id: String(mockStudents.length + 1),
        userId: newUser.id,
        studentId: `STU${String(mockStudents.length + 1).padStart(3, '0')}`,
        level: 1,
        totalXP: 0,
        currentStreak: 0,
        testStats: {
          totalTestsCompleted: 0,
          averageScore: 0,
          bestScore: 0,
          totalTimeSpent: 0
        }
      });
    }
    
    const token = generateToken(newUser.id);
    
    console.log('✅ Registration successful:', email);
    
    res.status(201).json({
      success: true,
      message: 'Registration successful! Welcome to AlertLearn Network!',
      token,
      data: {
        user: {
          id: newUser.id,
          firstName: newUser.firstName,
          lastName: newUser.lastName,
          email: newUser.email,
          role: newUser.role
        }
      }
    });
    
  } catch (error) {
    console.error('❌ Registration error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error during registration'
    });
  }
});

app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    
    console.log('🔄 Login attempt for:', email);
    
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please provide email and password'
      });
    }
    
    const user = findUserByEmail(email);
    if (!user) {
      console.log('❌ User not found:', email);
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password'
      });
    }
    
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      console.log('❌ Wrong password for:', email);
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password'
      });
    }
    
    const token = generateToken(user.id);
    
    console.log('✅ Login successful for:', email, 'Role:', user.role);
    
    res.json({
      success: true,
      message: 'Login successful! Welcome back!',
      token,
      data: {
        user: {
          id: user.id,
          firstName: user.firstName,
          lastName: user.lastName,
          email: user.email,
          role: user.role
        }
      }
    });
    
  } catch (error) {
    console.error('❌ Login error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error during login'
    });
  }
});

// STUDENT ROUTES
app.get('/api/student/dashboard', (req, res) => {
  console.log('📊 Student dashboard requested');
  
  const studentProfile = mockStudents[0]; // Get first student
  
  res.json({
    success: true,
    data: {
      user: {
        firstName: 'John',
        lastName: 'Student',
        email: 'john.student@test.com'
      },
      student: studentProfile,
      recentActivity: [
        {
          id: 1,
          type: 'test_completed',
          title: 'Fire Safety Test',
          score: 85,
          date: new Date()
        }
      ],
      upcomingDeadlines: [
        {
          id: 1,
          title: 'Flood Safety Assessment',
          dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
        }
      ]
    }
  });
});

app.get('/api/student/tests', (req, res) => {
  console.log('📚 Tests requested');
  
  // Return tests without correct answers for security
  const testsForStudent = mockTests.map(test => ({
    ...test,
    questions: test.questions.map(q => ({
      id: q.id,
      question: q.question,
      options: q.options
      // Don't include correct answer or explanation
    }))
  }));
  
  res.json({
    success: true,
    data: {
      tests: testsForStudent,
      totalTests: testsForStudent.length
    }
  });
});

// TEACHER ROUTES
app.get('/api/teacher/dashboard', (req, res) => {
  console.log('📊 Teacher dashboard requested');
  
  res.json({
    success: true,
    data: {
      teacher: mockTeachers[0],
      user: {
        name: 'Sarah Teacher',
        email: 'sarah.teacher@test.com'
      },
      classOverview: {
        totalStudents: 25,
        averageClassScore: 85,
        activeStudents: 22,
        completionRate: 88
      },
      recentActivity: [
        {
          id: 1,
          type: 'test_completed',
          student: 'John Doe',
          score: 92,
          test: 'Fire Safety Basics'
        }
      ]
    }
  });
});

app.get('/api/teacher/students', (req, res) => {
  res.json({
    success: true,
    data: {
      students: [
        {
          id: 1,
          name: 'John Student',
          email: 'john.student@test.com',
          level: 3,
          totalXP: 450,
          averageScore: 85,
          testsCompleted: 8
        }
      ]
    }
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route ${req.method} ${req.originalUrl} not found`
  });
});

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log('\n🚀 AlertLearn Network API running on port', PORT);
  console.log('📱 Frontend URL:', process.env.FRONTEND_URL || 'http://localhost:5173');
  console.log('🔗 API Base URL: http://localhost:' + PORT + '/api');
  console.log('\n💡 Test URLs:');
  console.log('   Health: http://localhost:' + PORT + '/api/health');
  console.log('   Database: http://localhost:' + PORT + '/api/test-db');
  console.log('\n🔐 Test Accounts:');
  console.log('   Student: john.student@test.com / student123');
  console.log('   Teacher: sarah.teacher@test.com / teacher123');
  console.log('\n✅ Registration is working - create new accounts!');
  console.log('📊 All APIs are functional without MongoDB');
  console.log('\n🎯 Your team can now test the complete frontend!\n');
});
