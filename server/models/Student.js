const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true
  },
  studentId: {
    type: String,
    unique: true,
    default: function() {
      return `STU${Date.now().toString().slice(-6)}`;
    }
  },
  grade: {
    type: String,
    default: 'Not specified'
  },
  school: {
    type: String,
    default: 'Not specified'
  },
  level: {
    type: Number,
    default: 1,
    min: 1,
    max: 100
  },
  totalXP: {
    type: Number,
    default: 0,
    min: 0
  },
  currentStreak: {
    type: Number,
    default: 0,
    min: 0
  },
  testStats: {
    totalTestsCompleted: {
      type: Number,
      default: 0
    },
    averageScore: {
      type: Number,
      default: 0
    },
    bestScore: {
      type: Number,
      default: 0
    },
    totalTimeSpent: {
      type: Number,
      default: 0 // in minutes
    }
  },
  achievements: [{
    achievementId: String,
    earnedAt: {
      type: Date,
      default: Date.now
    }
  }],
  createdAt: {
    type: Date,
    default: Date.now
  },
  lastActive: {
    type: Date,
    default: Date.now
  }
});

// Methods
studentSchema.methods.addXP = function(points) {
  this.totalXP += points;
  // Level up logic (every 100 XP = 1 level)
  this.level = Math.floor(this.totalXP / 100) + 1;
};

studentSchema.methods.updateStreak = function() {
  this.currentStreak += 1;
};

const Student = mongoose.model('Student', studentSchema);

module.exports = Student;
