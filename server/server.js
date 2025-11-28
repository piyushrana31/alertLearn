const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

// Load environment variables
dotenv.config();

const app = express();

// Middleware
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true
}));

app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));

// MongoDB Connection (NON-BLOCKING)
let isConnected = false;

const connectDB = async () => {
  try {
    console.log('🔄 Trying to connect to LOCAL MongoDB...');
    
    const conn = await mongoose.connect('mongodb://localhost:27017/alertlearn');
    
    console.log('✅ LOCAL MongoDB Connected Successfully!');
    console.log(`🗄️  Database: ${conn.connection.name}`);
    console.log(`🌍 Host: ${conn.connection.host}:${conn.connection.port}`);
    isConnected = true;
    
  } catch (error) {
    console.error('❌ LOCAL MongoDB Connection Failed:');
    console.error('🔍 Error:', error.message);
    console.warn('⚠️  Server will continue running without database...');
    
    if (error.message.includes('ECONNREFUSED')) {
      console.error('💡 MongoDB is not running. Try:');
      console.error('   • Start MongoDB service: net start MongoDB');
      console.error('   • Or run manually: mongod');
    }
    isConnected = false;
  }
};

// Try to connect (don't wait for it)
connectDB();

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'OK',
    message: 'AlertLearn Network API is running',
    database: isConnected ? 'Connected' : 'Disconnected',
    timestamp: new Date().toISOString()
  });
});

// Test database endpoint
app.get('/api/test-db', (req, res) => {
  res.json({
    success: isConnected,
    database: {
      type: 'Local MongoDB',
      status: isConnected ? 'Connected' : 'Not Connected',
      message: isConnected 
        ? 'Database is working perfectly!' 
        : 'Start MongoDB service to enable database functionality'
    }
  });
});

// Import and load all routes
console.log('🔄 Loading routes...');

// AUTH ROUTES
try {
  const authRoutes = require('./routes/auth');
  app.use('/api/auth', authRoutes);
  console.log('✅ Auth routes loaded');
} catch (error) {
  console.error('❌ Auth routes failed to load:', error.message);
  console.log('📝 Creating basic auth endpoints...');
  
  // Fallback auth endpoints
  app.post('/api/auth/login', (req, res) => {
    res.json({
      success: false,
      message: 'Auth routes not found. Please create routes/auth.js'
    });
  });
  
  app.post('/api/auth/register', (req, res) => {
    res.json({
      success: false,
      message: 'Auth routes not found. Please create routes/auth.js'
    });
  });
}

// STUDENT ROUTES
try {
  const studentRoutes = require('./routes/student');
  app.use('/api/student', studentRoutes);
  console.log('✅ Student routes loaded');
} catch (error) {
  console.error('❌ Student routes failed to load:', error.message);
  console.log('📝 Creating basic student endpoints...');
  
  app.get('/api/student/dashboard', (req, res) => {
    res.json({
      success: true,
      message: 'Student dashboard - basic version',
      data: {
        user: { name: 'Test Student', email: 'student@test.com' },
        student: { level: 1, xp: 0 }
      }
    });
  });
  
  app.get('/api/student/tests', (req, res) => {
    res.json({
      success: true,
      message: 'Student tests - basic version',
      data: { tests: [], totalTests: 0 }
    });
  });
}

// TEACHER ROUTES
try {
  const teacherRoutes = require('./routes/teacher');
  app.use('/api/teacher', teacherRoutes);
  console.log('✅ Teacher routes loaded');
} catch (error) {
  console.error('❌ Teacher routes failed to load:', error.message);
  console.log('📝 Creating basic teacher endpoints...');
  
  app.get('/api/teacher/dashboard', (req, res) => {
    res.json({
      success: true,
      message: 'Teacher dashboard - basic version',
      data: {
        user: { name: 'Test Teacher', email: 'teacher@test.com' },
        teacher: { experience: 5 }
      }
    });
  });
  
  app.get('/api/teacher/students', (req, res) => {
    res.json({
      success: true,
      message: 'Teacher students - basic version',
      data: { students: [], totalStudents: 0 }
    });
  });
}

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.method} ${req.originalUrl}`,
    availableRoutes: [
      'GET /api/health',
      'GET /api/test-db',
      'POST /api/auth/login',
      'POST /api/auth/register',
      'GET /api/student/dashboard',
      'GET /api/teacher/dashboard'
    ]
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('🚨 Server Error:', err.stack);
  res.status(500).json({
    success: false,
    message: 'Something went wrong!',
    error: process.env.NODE_ENV === 'development' ? err.message : 'Internal server error'
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log('\n🚀 AlertLearn Network API running on port', PORT);
  console.log('📱 Frontend URL:', process.env.FRONTEND_URL || 'http://localhost:5173');
  console.log('\n💡 Test your server:');
  console.log('   Health: http://localhost:' + PORT + '/api/health');
  console.log('   Database: http://localhost:' + PORT + '/api/test-db');
  console.log('\n🎯 Server will run with OR without MongoDB!');
  console.log('📁 Create these files to unlock full functionality:');
  console.log('   • server/routes/auth.js');
  console.log('   • server/routes/student.js');
  console.log('   • server/routes/teacher.js');
  console.log('');
});
