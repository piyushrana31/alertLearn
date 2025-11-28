const mongoose = require('mongoose');

const teacherSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true
  },
  
  teacherId: {
    type: String,
    unique: true,
    default: function() {
      return `ALN-T${Date.now().toString().slice(-6)}`;
    }
  },
  
  // Professional Info
  qualification: {
    type: String,
    default: 'Not Set'
  },
  
  experience: {
    type: Number, // years
    default: 0
  },
  
  specialization: {
    type: [String],
    default: ['Disaster Preparedness']
  },
  
  school: {
    type: String,
    default: 'Not Set'
  },
  
  department: {
    type: String,
    default: 'Not Set'
  },
  
  // Class Management
  assignedClasses: [{
    className: String,
    grade: String,
    subject: String,
    studentCount: {
      type: Number,
      default: 0
    }
  }],
  
  // Students under this teacher
  students: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Student'
  }],
  
  // Teacher Statistics
  teachingStats: {
    totalStudents: {
      type: Number,
      default: 0
    },
    totalTestsCreated: {
      type: Number,
      default: 0
    },
    totalTestsAssigned: {
      type: Number,
      default: 0
    },
    averageStudentScore: {
      type: Number,
      default: 0
    },
    completionRate: {
      type: Number,
      default: 0
    }
  },
  
  // Settings
  preferences: {
    emailNotifications: {
      type: Boolean,
      default: true
    },
    weeklyReports: {
      type: Boolean,
      default: true
    },
    studentProgressAlerts: {
      type: Boolean,
      default: true
    }
  },
  
  // Timestamps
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
teacherSchema.methods.addStudent = async function(studentId) {
  if (!this.students.includes(studentId)) {
    this.students.push(studentId);
    this.teachingStats.totalStudents = this.students.length;
    await this.save();
  }
};

teacherSchema.methods.removeStudent = async function(studentId) {
  this.students = this.students.filter(id => !id.equals(studentId));
  this.teachingStats.totalStudents = this.students.length;
  await this.save();
};

teacherSchema.methods.updateLastActive = async function() {
  this.lastActive = new Date();
  await this.save();
};

// Virtual for full teacher info
teacherSchema.virtual('fullInfo').get(function() {
  return {
    id: this._id,
    teacherId: this.teacherId,
    qualification: this.qualification,
    experience: this.experience,
    specialization: this.specialization,
    school: this.school,
    department: this.department,
    totalStudents: this.teachingStats.totalStudents,
    totalTestsCreated: this.teachingStats.totalTestsCreated
  };
});

const Teacher = mongoose.model('Teacher', teacherSchema);

module.exports = Teacher;
