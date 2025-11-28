const mongoose = require('mongoose');

const testAssignmentSchema = new mongoose.Schema({
  // Assignment Details
  assignmentId: {
    type: String,
    unique: true,
    default: function() {
      return `ASSIGN-${Date.now().toString().slice(-8)}`;
    }
  },
  
  // Test Information
  testId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Test',
    required: true
  },
  
  // Teacher Information
  teacherId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Teacher',
    required: true
  },
  
  // Student Information
  studentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Student',
    required: true
  },
  
  // Assignment Details
  title: {
    type: String,
    required: true
  },
  message: {
    type: String,
    default: ''
  },
  
  // Timing
  assignedAt: {
    type: Date,
    default: Date.now
  },
  dueDate: {
    type: Date,
    required: true
  },
  
  // Status
  status: {
    type: String,
    enum: ['assigned', 'started', 'completed', 'overdue'],
    default: 'assigned'
  },
  
  // Priority
  priority: {
    type: String,
    enum: ['low', 'medium', 'high', 'urgent'],
    default: 'medium'
  },
  
  // Completion Details
  startedAt: {
    type: Date
  },
  completedAt: {
    type: Date
  },
  score: {
    type: Number
  },
  
  // Notifications
  notificationSent: {
    type: Boolean,
    default: false
  },
  reminderSent: {
    type: Boolean,
    default: false
  }
});

// Methods
testAssignmentSchema.methods.updateStatus = function() {
  if (this.completedAt) {
    this.status = 'completed';
  } else if (this.startedAt) {
    this.status = 'started';
  } else if (new Date() > this.dueDate) {
    this.status = 'overdue';
  } else {
    this.status = 'assigned';
  }
};

const TestAssignment = mongoose.model('TestAssignment', testAssignmentSchema);
module.exports = TestAssignment;
