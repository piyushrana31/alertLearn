const mongoose = require('mongoose');

// Test Schema (matches your testData.js structure)
const testSchema = new mongoose.Schema({
  // Basic Test Info
  title: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  subject: {
    type: String,
    required: true
  },
  category: {
    type: String,
    enum: ['preparedness', 'natural-disasters', 'man-made', 'recovery'],
    required: true
  },
  
  // Test Configuration
  duration: {
    type: Number, // in minutes
    required: true
  },
  questions: [{
    question: String,
    type: {
      type: String,
      enum: ['multiple-choice', 'true-false', 'drag-drop', 'scenario'],
      default: 'multiple-choice'
    },
    options: [String],
    correctAnswer: String,
    explanation: String,
    points: {
      type: Number,
      default: 10
    }
  }],
  
  // Gamification
  difficulty: {
    type: String,
    enum: ['Beginner', 'Intermediate', 'Advanced'],
    required: true
  },
  xpReward: {
    type: Number,
    required: true
  },
  maxPoints: {
    type: Number,
    required: true
  },
  
  // Access Control
  status: {
    type: String,
    enum: ['available', 'locked', 'archived'],
    default: 'available'
  },
  maxAttempts: {
    type: Number,
    default: 3
  },
  
  // Features
  features: [String], // ['Interactive', 'Timed', 'Branching Scenarios']
  
  // Dates
  dueDate: Date,
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// Test Result Schema
const testResultSchema = new mongoose.Schema({
  // Links
  studentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Student',
    required: true
  },
  testId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Test',
    required: true
  },
  
  // Results
  score: {
    type: Number,
    required: true
  },
  maxScore: {
    type: Number,
    required: true
  },
  percentage: {
    type: Number,
    required: true
  },
  
  // Time Tracking
  timeSpent: {
    type: Number, // in seconds
    required: true
  },
  averageTimePerQuestion: Number,
  
  // Detailed Analysis
  answers: [{
    questionIndex: Number,
    selectedAnswer: String,
    isCorrect: Boolean,
    timeSpent: Number, // seconds for this question
    points: Number
  }],
  
  // Performance Analysis (matches your testData.js)
  strongestTopics: [String],
  weakestTopics: [String],
  improvement: Number, // compared to previous attempt
  
  // Gamification
  xpEarned: {
    type: Number,
    required: true
  },
  achievementsUnlocked: [String],
  
  // Status
  status: {
    type: String,
    enum: ['excellent', 'good', 'average', 'needs-improvement'],
    required: true
  },
  attemptNumber: {
    type: Number,
    default: 1
  },
  
  // Timestamps
  completedAt: {
    type: Date,
    default: Date.now
  }
});

const Test = mongoose.model('Test', testSchema);
const TestResult = mongoose.model('TestResult', testResultSchema);

module.exports = { Test, TestResult };
