const mongoose = require('mongoose');

const achievementSchema = new mongoose.Schema({
  // Achievement Definition
  achievementId: {
    type: String,
    required: true,
    unique: true
  },
  name: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  icon: {
    type: String,
    required: true
  },
  xpReward: {
    type: Number,
    required: true
  },
  
  // Achievement Type & Category
  category: {
    type: String,
    enum: ['test-completion', 'streak', 'performance', 'speed', 'mastery', 'exploration'],
    required: true
  },
  difficulty: {
    type: String,
    enum: ['bronze', 'silver', 'gold', 'platinum'],
    default: 'bronze'
  },
  
  // Requirements
  requirements: {
    testsCompleted: Number,
    streakDays: Number,
    minimumScore: Number,
    timeLimit: Number,
    specificTests: [String],
    consecutiveTests: Number
  },
  
  // Status
  isActive: {
    type: Boolean,
    default: true
  },
  
  // Timestamps
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Achievement', achievementSchema);
