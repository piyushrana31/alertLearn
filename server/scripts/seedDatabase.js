const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

// You'll need to make sure these models exist
const seedDatabase = async () => {
  try {
    console.log('🔄 Connecting to MongoDB Atlas...');
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB Atlas');

    // Clear existing collections
    const collections = await mongoose.connection.db.listCollections().toArray();
    
    for (let collection of collections) {
      await mongoose.connection.db.collection(collection.name).deleteMany({});
      console.log(`🧹 Cleared ${collection.name} collection`);
    }

    // Create Users Collection
    const userSchema = new mongoose.Schema({
      firstName: String,
      lastName: String,
      email: { type: String, unique: true },
      password: String,
      role: String,
      isActive: { type: Boolean, default: true },
      createdAt: { type: Date, default: Date.now }
    });

    const User = mongoose.models.User || mongoose.model('User', userSchema);

    // Create Students Collection  
    const studentSchema = new mongoose.Schema({
      userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
      studentId: String,
      level: { type: Number, default: 1 },
      totalXP: { type: Number, default: 0 },
      currentStreak: { type: Number, default: 0 },
      testStats: {
        totalTestsCompleted: { type: Number, default: 0 },
        averageScore: { type: Number, default: 0 },
        bestScore: { type: Number, default: 0 },
        totalTimeSpent: { type: Number, default: 0 }
      },
      createdAt: { type: Date, default: Date.now }
    });

    const Student = mongoose.models.Student || mongoose.model('Student', studentSchema);

    // Create Teachers Collection
    const teacherSchema = new mongoose.Schema({
      userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
      teacherId: String,
      subject: String,
      students: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Student' }],
      teachingStats: {
        totalStudents: { type: Number, default: 0 },
        totalTestsAssigned: { type: Number, default: 0 },
        averageClassScore: { type: Number, default: 0 }
      },
      createdAt: { type: Date, default: Date.now }
    });

    const Teacher = mongoose.models.Teacher || mongoose.model('Teacher', teacherSchema);

    // Create Tests Collection
    const testSchema = new mongoose.Schema({
      title: String,
      description: String,
      difficulty: String,
      duration: Number, // in minutes
      xpReward: Number,
      maxPoints: Number,
      category: String,
      features: [String],
      questions: [{
        id: Number,
        question: String,
        options: [String],
        correct: Number,
        explanation: String
      }],
      createdAt: { type: Date, default: Date.now }
    });

    const Test = mongoose.models.Test || mongoose.model('Test', testSchema);

    // Create test users
    const studentPassword = await bcrypt.hash('student123', 12);
    const teacherPassword = await bcrypt.hash('teacher123', 12);

    const studentUser = await User.create({
      firstName: 'John',
      lastName: 'Student',
      email: 'john.student@test.com',
      password: studentPassword,
      role: 'student'
    });

    const teacherUser = await User.create({
      firstName: 'Sarah',
      lastName: 'Teacher',
      email: 'sarah.teacher@test.com',
      password: teacherPassword,
      role: 'teacher'
    });

    await Student.create({
      userId: studentUser._id,
      studentId: 'STU001',
      level: 1,
      totalXP: 0,
      currentStreak: 0
    });

    await Teacher.create({
      userId: teacherUser._id,
      teacherId: 'TEA001',
      subject: 'Disaster Preparedness'
    });

    // Create disaster preparedness tests
    await Test.create([
      {
        title: "🔥 Fire Safety & Emergency Response",
        description: "Essential fire safety knowledge and emergency response procedures",
        difficulty: "Beginner",
        duration: 12,
        xpReward: 120,
        maxPoints: 120,
        category: "preparedness",
        features: ["Interactive", "Timed", "Emergency Response"],
        questions: [
          {
            id: 1,
            question: "What is the most important first step in fire safety preparedness?",
            options: [
              "Install smoke detectors in every room",
              "Create and practice an evacuation plan", 
              "Buy fire extinguishers",
              "Remove all flammable materials"
            ],
            correct: 1,
            explanation: "Creating and practicing an evacuation plan ensures everyone knows how to escape safely and quickly."
          },
          {
            id: 2,
            question: "How often should smoke detector batteries be replaced?",
            options: [
              "Every 6 months",
              "Once a year",
              "Every 2 years", 
              "Only when they beep"
            ],
            correct: 1,
            explanation: "Smoke detector batteries should be replaced annually to ensure proper functioning."
          },
          {
            id: 3,
            question: "What is the correct way to use a fire extinguisher?",
            options: [
              "Point, Aim, Squeeze, Sweep",
              "Pull, Aim, Squeeze, Sweep",
              "Pull, Point, Squeeze, Spray",
              "Aim, Pull, Squeeze, Sweep"
            ],
            correct: 1,
            explanation: "Remember PASS: Pull the pin, Aim at the base, Squeeze the handle, Sweep side to side."
          },
          {
            id: 4,
            question: "What should be included in a fire emergency kit?",
            options: [
              "Food and water for 3 days",
              "First aid supplies and flashlight",
              "Important documents in waterproof container",
              "All of the above"
            ],
            correct: 3,
            explanation: "A comprehensive emergency kit should include all essential items for survival and safety."
          }
        ]
      },
      {
        title: "🌊 Flood Preparedness & Water Safety",
        description: "Comprehensive flood safety, evacuation procedures, and water emergency response",
        difficulty: "Intermediate",
        duration: 15,
        xpReward: 150,
        maxPoints: 150,
        category: "natural-disasters",
        features: ["Scenario-based", "Timed", "Water Safety"],
        questions: [
          {
            id: 1,
            question: "What is the safest place to be during a flood?",
            options: [
              "In a basement",
              "On higher ground",
              "Near a river",
              "In a car"
            ],
            correct: 1,
            explanation: "Higher ground is the safest place during a flood as water flows downward."
          },
          {
            id: 2,
            question: "How much emergency water should you store per person per day?",
            options: [
              "1 liter",
              "2 liters", 
              "4 liters",
              "6 liters"
            ],
            correct: 2,
            explanation: "Store at least 4 liters of water per person per day for drinking and sanitation."
          },
          {
            id: 3,
            question: "What should you do if your car gets caught in flood water?",
            options: [
              "Drive through it quickly",
              "Turn around and find another route",
              "Wait for help inside the car",
              "Get out and push the car"
            ],
            correct: 1,
            explanation: "Turn around, don't drown! Just 6 inches of moving water can knock you down."
          },
          {
            id: 4,
            question: "When is it safe to return home after a flood?",
            options: [
              "As soon as the water recedes",
              "After authorities give the all-clear",
              "When neighbors return",
              "After 24 hours"
            ],
            correct: 1,
            explanation: "Wait for official clearance as there may be hidden dangers like structural damage or contamination."
          },
          {
            id: 5,
            question: "What is the most important flood preparation step?",
            options: [
              "Buy sandbags",
              "Create an evacuation plan",
              "Stock up on food",
              "Buy a boat"
            ],
            correct: 1,
            explanation: "Having a clear evacuation plan and knowing escape routes can save lives."
          }
        ]
      },
      {
        title: "🏔️ Earthquake Safety & Preparedness",
        description: "Earthquake response, building safety, and post-earthquake procedures",
        difficulty: "Intermediate",
        duration: 18,
        xpReward: 180,
        maxPoints: 180,
        category: "natural-disasters",
        features: ["Interactive", "Simulation", "Safety Drills"],
        questions: [
          {
            id: 1,
            question: "During an earthquake, what should you do if you're indoors?",
            options: [
              "Run outside immediately",
              "Stand in a doorway",
              "Drop, Cover, and Hold On",
              "Call emergency services first"
            ],
            correct: 2,
            explanation: "Drop, Cover, and Hold On is the recommended action to protect yourself from falling objects."
          },
          {
            id: 2,
            question: "After an earthquake, what should be your first priority?",
            options: [
              "Check for injuries and hazards",
              "Take photos for insurance",
              "Post on social media",
              "Start cleanup immediately"
            ],
            correct: 0,
            explanation: "Always check for injuries and immediate hazards like gas leaks or structural damage first."
          },
          {
            id: 3,
            question: "Where is the safest place to be during an earthquake if you're outside?",
            options: [
              "Under a bridge",
              "Near a tall building",
              "In an open area away from structures",
              "Inside a parked car"
            ],
            correct: 2,
            explanation: "Open areas away from buildings, trees, and power lines are safest."
          },
          {
            id: 4,
            question: "How long should your earthquake emergency kit last?",
            options: [
              "24 hours",
              "3 days",
              "1 week",
              "2 weeks"
            ],
            correct: 2,
            explanation: "Emergency kits should provide supplies for at least one week of self-sufficiency."
          },
          {
            id: 5,
            question: "What should you do if you're in bed during an earthquake?",
            options: [
              "Run to the nearest exit",
              "Stay in bed and cover your head",
              "Stand under the bedroom door frame",
              "Hide under the bed"
            ],
            correct: 1,
            explanation: "Stay in bed and cover your head with a pillow to protect from falling objects."
          },
          {
            id: 6,
            question: "Which type of building construction is generally safest in earthquakes?",
            options: [
              "Unreinforced masonry",
              "Wood frame",
              "Steel frame with base isolation",
              "Adobe/mud brick"
            ],
            correct: 2,
            explanation: "Steel frame buildings with base isolation systems are designed to withstand seismic forces."
          }
        ]
      },
      {
        title: "⛈️ Cyclone & Storm Safety",
        description: "Tropical cyclone preparedness, wind safety, and storm surge protection",
        difficulty: "Advanced",
        duration: 20,
        xpReward: 200,
        maxPoints: 200,
        category: "natural-disasters",
        features: ["Advanced", "Weather Monitoring", "Evacuation Planning"],
        questions: [
          {
            id: 1,
            question: "What is the best protection during a cyclone?",
            options: [
              "Stay near windows to watch outside",
              "Evacuate to a designated shelter",
              "Hide in your car",
              "Go to the beach to see the waves"
            ],
            correct: 1,
            explanation: "Designated cyclone shelters are built to withstand severe weather conditions."
          },
          {
            id: 2,
            question: "What is the 'eye' of a cyclone?",
            options: [
              "The most dangerous part",
              "A calm area in the center",
              "Where the cyclone starts",
              "The outer edge"
            ],
            correct: 1,
            explanation: "The eye is a calm area in the center, but dangerous winds return after it passes."
          },
          {
            id: 3,
            question: "When should you evacuate for a cyclone?",
            options: [
              "When winds reach 50 km/h",
              "When authorities issue evacuation orders",
              "When it starts raining",
              "When power goes out"
            ],
            correct: 1,
            explanation: "Always follow official evacuation orders - authorities have the best information about timing and safety."
          }
        ]
      },
      {
        title: "🌊 Tsunami Awareness & Response",
        description: "Tsunami warning systems, evacuation routes, and coastal safety",
        difficulty: "Advanced",
        duration: 15,
        xpReward: 150,
        maxPoints: 150,
        category: "natural-disasters",
        features: ["Coastal Safety", "Early Warning", "Evacuation"],
        questions: [
          {
            id: 1,
            question: "What should you do if caught in a tsunami?",
            options: [
              "Seek shelter in a building",
              "Get to high ground immediately",
              "Stay in your car",
              "Hide under a table"
            ],
            correct: 1,
            explanation: "Getting to high ground immediately is crucial during a tsunami warning."
          },
          {
            id: 2,
            question: "What is a natural tsunami warning sign?",
            options: [
              "Heavy rainfall",
              "Strong winds",
              "Ocean water receding rapidly",
              "Loud thunder"
            ],
            correct: 2,
            explanation: "Rapid ocean recession is a natural warning sign - evacuate to high ground immediately."
          },
          {
            id: 3,
            question: "How fast can tsunamis travel in the open ocean?",
            options: [
              "50 km/h",
              "200 km/h",
              "500 km/h",
              "800 km/h"
            ],
            correct: 3,
            explanation: "Tsunamis can travel up to 800 km/h in deep ocean waters."
          }
        ]
      },
      {
        title: "🏥 First Aid & Medical Emergency Response",
        description: "Essential first aid skills, CPR basics, and medical emergency procedures",
        difficulty: "Advanced",
        duration: 25,
        xpReward: 250,
        maxPoints: 250,
        category: "recovery",
        features: ["Medical Training", "Life-saving Skills", "Emergency Response"],
        questions: [
          {
            id: 1,
            question: "What is the first step in basic CPR?",
            options: [
              "Check for responsiveness",
              "Start chest compressions",
              "Give rescue breaths",
              "Call for help"
            ],
            correct: 0,
            explanation: "Always check if the person is responsive before starting CPR procedures."
          },
          {
            id: 2,
            question: "How deep should chest compressions be for an adult?",
            options: [
              "At least 2 inches (5 cm)",
              "At least 3 inches (7.5 cm)",
              "At least 1 inch (2.5 cm)",
              "At least 4 inches (10 cm)"
            ],
            correct: 0,
            explanation: "Chest compressions should be at least 2 inches deep for effective blood circulation."
          },
          {
            id: 3,
            question: "What should you do for severe bleeding?",
            options: [
              "Apply ice directly to the wound",
              "Apply direct pressure with clean cloth",
              "Pour hydrogen peroxide on the wound",
              "Elevate the injured area only"
            ],
            correct: 1,
            explanation: "Direct pressure with a clean cloth is the most effective way to control severe bleeding."
          },
          {
            id: 4,
            question: "How do you treat someone in shock?",
            options: [
              "Give them water to drink",
              "Keep them warm and elevate legs",
              "Make them walk around",
              "Give them coffee or stimulants"
            ],
            correct: 1,
            explanation: "Keep the person warm and elevate their legs to improve blood flow to vital organs."
          },
          {
            id: 5,
            question: "What is the recovery position used for?",
            options: [
              "Unconscious but breathing person",
              "Person having a heart attack",
              "Person with broken bones",
              "Person who is choking"
            ],
            correct: 0,
            explanation: "The recovery position keeps the airway open for unconscious but breathing individuals."
          }
        ]
      }
    ]);

    console.log('✅ Created test data successfully!');
    console.log('');
    console.log('🎉 DATABASE SETUP COMPLETE!');
    console.log('');
    console.log('👤 STUDENT LOGIN:');
    console.log('   Email: john.student@test.com');
    console.log('   Password: student123');
    console.log('');
    console.log('👩‍🏫 TEACHER LOGIN:');
    console.log('   Email: sarah.teacher@test.com');
    console.log('   Password: teacher123');
    console.log('');
    console.log('📚 TESTS CREATED: 6 disaster preparedness tests');
    console.log('');
    console.log('🌐 Your AlertLearn system is ready to use!');

    await mongoose.disconnect();
    process.exit(0);

  } catch (error) {
    console.error('❌ Seeding error:', error);
    process.exit(1);
  }
};

seedDatabase();
