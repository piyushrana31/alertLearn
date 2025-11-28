const express = require('express');
const router = express.Router();

// Mock users database (in-memory for now)
const mockUsers = [
  {
    id: '1',
    firstName: 'Sarah',
    lastName: 'Teacher',
    email: 'sarah.teacher@alertlearn.com',
    password: 'teacher123',
    role: 'teacher'
  },
  {
    id: '2', 
    firstName: 'John',
    lastName: 'Student',
    email: 'john.student@alertlearn.com',
    password: 'student123',
    role: 'student'
  },
  {
    id: '3',
    firstName: 'Admin',
    lastName: 'Government',
    email: 'admin@alertlearn.gov',
    password: 'admin123',
    role: 'government'
  }
];

// Helper function to find user
const findUser = (email, password) => {
  return mockUsers.find(user => 
    user.email.toLowerCase() === email.toLowerCase() && 
    user.password === password
  );
};

// POST /api/auth/login
router.post('/login', (req, res) => {
  try {
    const { email, password } = req.body;
    
    console.log('🔐 Login attempt:', email);
    
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Email and password are required'
      });
    }
    
    const user = findUser(email, password);
    
    if (!user) {
      console.log('❌ Invalid credentials for:', email);
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password'
      });
    }
    
    // Create mock JWT token
    const token = `mock-jwt-token-${user.id}-${Date.now()}`;
    
    console.log('✅ Login successful:', user.email, 'Role:', user.role);
    
    res.json({
      success: true,
      message: 'Login successful!',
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

// POST /api/auth/register
router.post('/register', (req, res) => {
  try {
    const { firstName, lastName, email, password, role = 'student' } = req.body;
    
    console.log('📝 Registration attempt:', email, 'Role:', role);
    
    if (!firstName || !lastName || !email || !password) {
      return res.status(400).json({
        success: false,
        message: 'All fields are required'
      });
    }
    
    // Check if user already exists
    const existingUser = mockUsers.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: 'User with this email already exists'
      });
    }
    
    // Create new user
    const newUser = {
      id: String(mockUsers.length + 1),
      firstName,
      lastName,
      email: email.toLowerCase(),
      password,
      role
    };
    
    mockUsers.push(newUser);
    
    const token = `mock-jwt-token-${newUser.id}-${Date.now()}`;
    
    console.log('✅ Registration successful:', newUser.email);
    
    res.status(201).json({
      success: true,
      message: 'Registration successful!',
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

module.exports = router;
