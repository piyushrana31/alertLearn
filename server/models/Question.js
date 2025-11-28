const mongoose = require('mongoose');

const questionSchema = new mongoose.Schema({
  // Basic Info
  questionText: {
    type: String,
    required: true
  },
  questionType: {
    type: String,
    enum: ['multiple-choice', 'drag-drop', 'scenario', 'simulation', 'media'],
    required: true
  },
  
  // Content
  options: [String],
  correctAnswer: {
    type: String,
    required: true
  },
  explanation: {
    type: String,
    required: true
  },
  
  // Categorization
  category: {
    type: String,
    enum: ['preparedness', 'natural-disasters', 'man-made', 'recovery'],
    required: true
  },
  subject: {
    type: String,
    required: true
  },
  difficulty: {
    type: String,
    enum: ['Beginner', 'Intermediate', 'Advanced'],
    required: true
  },
  
  // Gamification
  xpValue: {
    type: Number,
    default: 10
  },
  timeLimit: {
    type: Number, // seconds
    default: 60
  },
  
  // Media (for interactive questions)
  media: {
    type: String, // URL to image/video
    mediaType: String // 'image', 'video', 'audio'
  },
  
  // Usage Statistics
  timesUsed: {
    type: Number,
    default: 0
  },
  correctRate: {
    type: Number,
    default: 0
  },
  averageTime: {
    type: Number,
    default: 0
  },
  
  // Status
  isActive: {
    type: Boolean,
    default: true
  },
  
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Question', questionSchema);
