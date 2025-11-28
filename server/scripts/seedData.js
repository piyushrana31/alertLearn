const mongoose = require('mongoose');
const Achievement = require('../models/Achievement');
const { Test } = require('../models/Test');
require('dotenv').config();

// Enhanced Disaster Preparedness Achievements
const disasterPreparednessAchievements = [
  {
    achievementId: 'first-responder',
    name: '🚨 First Responder',
    description: 'Complete your first disaster preparedness test',
    icon: '🎯',
    category: 'test-completion',
    difficulty: 'bronze',
    xpReward: 50,
    requirements: { testsCompleted: 1 }
  },
  {
    achievementId: 'fire-safety-expert',
    name: '🔥 Fire Safety Expert',
    description: 'Master fire safety with 90%+ score',
    icon: '🚒',
    category: 'performance',
    difficulty: 'gold',
    xpReward: 150,
    requirements: { minimumScore: 90, specificTests: ['fire-safety'] }
  },
  {
    achievementId: 'flood-hero',
    name: '🌊 Flood Hero',
    description: 'Excel in flood preparedness training',
    icon: '🛟',
    category: 'mastery',
    difficulty: 'silver',
    xpReward: 120,
    requirements: { minimumScore: 85, specificTests: ['flood-preparedness'] }
  },
  {
    achievementId: 'earthquake-survivor',
    name: '🏔️ Earthquake Survivor',
    description: 'Demonstrate earthquake safety knowledge',
    icon: '🏗️',
    category: 'mastery',
    difficulty: 'gold',
    xpReward: 180,
    requirements: { minimumScore: 90, specificTests: ['earthquake-safety'] }
  },
  {
    achievementId: 'storm-chaser',
    name: '⛈️ Storm Chaser',
    description: 'Master cyclone and storm safety',
    icon: '🌪️',
    category: 'mastery',
    difficulty: 'silver',
    xpReward: 140,
    requirements: { minimumScore: 85, specificTests: ['cyclone-safety'] }
  },
  {
    achievementId: 'lifesaver',
    name: '🏥 Lifesaver',
    description: 'Complete first aid certification test',
    icon: '⚕️',
    category: 'mastery',
    difficulty: 'platinum',
    xpReward: 200,
    requirements: { minimumScore: 95, specificTests: ['first-aid'] }
  },
  {
    achievementId: 'disaster-master',
    name: '🏆 Disaster Master',
    description: 'Complete all disaster preparedness modules',
    icon: '👑',
    category: 'test-completion',
    difficulty: 'platinum',
    xpReward: 500,
    requirements: { testsCompleted: 6 }
  },
  {
    achievementId: 'speed-responder',
    name: '⚡ Speed Responder',
    description: 'Complete any test in under 3 minutes',
    icon: '🏃‍♂️',
    category: 'speed',
    difficulty: 'silver',
    xpReward: 100,
    requirements: { timeLimit: 180 }
  }
];

// Comprehensive Disaster Preparedness Tests
const disasterPreparednessTests = [
  {
    title: '🔥 Fire Safety & Emergency Response',
    description: 'Essential fire safety knowledge and emergency response procedures',
    subject: 'Fire Safety',
    category: 'preparedness',
    difficulty: 'Beginner',
    duration: 12,
    xpReward: 120,
    maxPoints: 120,
    features: ['Interactive', 'Timed', 'Emergency Response'],
    questions: [
      {
        question: 'What should you do FIRST when you discover a fire?',
        type: 'multiple-choice',
        options: [
          'Try to extinguish it yourself',
          'Alert others and call emergency services',
          'Gather your valuable belongings',
          'Open windows for ventilation'
        ],
        correctAnswer: 'Alert others and call emergency services',
        explanation: 'The first priority is always to alert others and call emergency services (fire department). Life safety comes before property.',
        points: 30
      },
      {
        question: 'Which of these is NOT a safe escape route during a building fire?',
        type: 'multiple-choice',
        options: [
          'Stairways',
          'Elevators',
          'Fire escape ladders',
          'Ground floor exits'
        ],
        correctAnswer: 'Elevators',
        explanation: 'Never use elevators during a fire as they may malfunction, stop at fire floors, or lose power, trapping occupants.',
        points: 30
      },
      {
        question: 'If your clothes catch fire, what should you do?',
        type: 'multiple-choice',
        options: [
          'Run to find help',
          'Stop, Drop, and Roll',
          'Pat the flames with your hands',
          'Jump into water immediately'
        ],
        correctAnswer: 'Stop, Drop, and Roll',
        explanation: 'Stop where you are, drop to the ground, cover your face with hands, and roll back and forth to smother flames.',
        points: 30
      },
      {
        question: 'How often should smoke detector batteries be tested and replaced?',
        type: 'multiple-choice',
        options: [
          'Monthly testing, yearly battery replacement',
          'Weekly testing, monthly replacement',
          'Yearly testing, when beeping',
          'Only when they start beeping'
        ],
        correctAnswer: 'Monthly testing, yearly battery replacement',
        explanation: 'Test smoke detectors monthly and replace batteries at least once per year to ensure reliable operation.',
        points: 30
      }
    ]
  },

  {
    title: '🌊 Flood Preparedness & Water Safety',
    description: 'Comprehensive flood safety, evacuation procedures, and water emergency response',
    subject: 'Flood Safety',
    category: 'natural-disasters',
    difficulty: 'Intermediate',
    duration: 15,
    xpReward: 150,
    maxPoints: 150,
    features: ['Scenario-based', 'Timed', 'Water Safety'],
    questions: [
      {
        question: 'What is the most important rule when encountering flood water while driving?',
        type: 'multiple-choice',
        options: [
          'Drive through quickly to avoid getting stuck',
          'Turn around, don\'t drown - find an alternate route',
          'Follow other vehicles through the water',
          'Use hazard lights and drive slowly'
        ],
        correctAnswer: 'Turn around, don\'t drown - find an alternate route',
        explanation: 'Just 6 inches of moving water can knock you down, and 12 inches can carry away a vehicle. Never drive through flood water.',
        points: 30
      },
      {
        question: 'During a flood warning, what should be your first priority?',
        type: 'multiple-choice',
        options: [
          'Protect valuable possessions',
          'Move to higher ground immediately',
          'Stay and monitor the situation',
          'Help neighbors evacuate'
        ],
        correctAnswer: 'Move to higher ground immediately',
        explanation: 'Your life is the top priority. Move to higher ground immediately when flood warnings are issued.',
        points: 30
      },
      {
        question: 'What items should be in a flood emergency kit?',
        type: 'multiple-choice',
        options: [
          'Only food and water for 3 days',
          'Important documents in waterproof container, emergency supplies, battery radio',
          'Expensive electronics and jewelry',
          'Heavy furniture and appliances'
        ],
        correctAnswer: 'Important documents in waterproof container, emergency supplies, battery radio',
        explanation: 'A flood kit should include waterproof document storage, 3+ days of supplies, battery-powered radio, and emergency materials.',
        points: 30
      },
      {
        question: 'If trapped in a building during a flood, where should you go?',
        type: 'multiple-choice',
        options: [
          'Basement or lowest level',
          'Highest floor or roof',
          'Ground floor near exits',
          'Stay where you are'
        ],
        correctAnswer: 'Highest floor or roof',
        explanation: 'Move to the highest level of the building. If necessary, go to the roof where you can be seen by rescue teams.',
        points: 30
      },
      {
        question: 'After a flood, what should you do before entering your home?',
        type: 'multiple-choice',
        options: [
          'Enter immediately to assess damage',
          'Check for structural damage and hazards first',
          'Turn on all electrical systems',
          'Start cleaning up right away'
        ],
        correctAnswer: 'Check for structural damage and hazards first',
        explanation: 'Check for structural damage, gas leaks, electrical hazards, and contaminated water before entering flood-damaged buildings.',
        points: 30
      }
    ]
  },

  {
    title: '🏔️ Earthquake Safety & Preparedness',
    description: 'Earthquake response, building safety, and post-earthquake procedures',
    subject: 'Earthquake Safety',
    category: 'natural-disasters',
    difficulty: 'Intermediate',
    duration: 18,
    xpReward: 180,
    maxPoints: 180,
    features: ['Interactive', 'Simulation', 'Safety Drills'],
    questions: [
      {
        question: 'What should you do immediately when you feel an earthquake?',
        type: 'multiple-choice',
        options: [
          'Run outside as fast as possible',
          'Drop, Cover, and Hold On',
          'Stand in a doorway',
          'Get under a staircase'
        ],
        correctAnswer: 'Drop, Cover, and Hold On',
        explanation: 'Drop to hands and knees, take cover under a sturdy desk/table, and hold on. Protect your head and neck.',
        points: 30
      },
      {
        question: 'Where is the SAFEST place to be during an earthquake if you\'re indoors?',
        type: 'multiple-choice',
        options: [
          'Under a sturdy desk or table',
          'In a doorway',
          'Against an interior wall',
          'Near a window'
        ],
        correctAnswer: 'Under a sturdy desk or table',
        explanation: 'A sturdy desk or table provides the best protection from falling objects. Cover your head and neck.',
        points: 30
      },
      {
        question: 'If you\'re driving during an earthquake, what should you do?',
        type: 'multiple-choice',
        options: [
          'Speed up to get to safety quickly',
          'Pull over, stop, and stay in the vehicle',
          'Get out and lie flat on the ground',
          'Drive under an overpass for protection'
        ],
        correctAnswer: 'Pull over, stop, and stay in the vehicle',
        explanation: 'Pull over away from buildings, trees, and overpasses. Stay in the vehicle until shaking stops.',
        points: 30
      },
      {
        question: 'What should you NOT do immediately after an earthquake?',
        type: 'multiple-choice',
        options: [
          'Check for injuries and hazards',
          'Turn on gas appliances to check for leaks',
          'Listen for emergency broadcasts',
          'Prepare for aftershocks'
        ],
        correctAnswer: 'Turn on gas appliances to check for leaks',
        explanation: 'Never use matches, lighters, or electrical switches if you smell gas. This could cause explosions.',
        points: 30
      },
      {
        question: 'How long should your earthquake emergency kit sustain your household?',
        type: 'multiple-choice',
        options: [
          '24 hours',
          '3 days minimum',
          '1 week',
          '2 weeks'
        ],
        correctAnswer: '3 days minimum',
        explanation: 'Emergency kits should sustain your household for at least 72 hours (3 days) when help may not be available.',
        points: 30
      },
      {
        question: 'Which of these is a sign that a building may be unsafe after an earthquake?',
        type: 'multiple-choice',
        options: [
          'Visible cracks in walls or foundation',
          'Doors and windows that stick',
          'All of the above',
          'None of the above'
        ],
        correctAnswer: 'All of the above',
        explanation: 'Cracks, stuck doors/windows, tilting, and other structural changes indicate potential building damage and safety hazards.',
        points: 30
      }
    ]
  },

  {
    title: '⛈️ Cyclone & Storm Safety',
    description: 'Tropical cyclone preparedness, wind safety, and storm surge protection',
    subject: 'Storm Safety',
    category: 'natural-disasters',
    difficulty: 'Advanced',
    duration: 20,
    xpReward: 200,
    maxPoints: 200,
    features: ['Advanced', 'Weather Monitoring', 'Evacuation Planning'],
    questions: [
      {
        question: 'What is the most dangerous aspect of a tropical cyclone?',
        type: 'multiple-choice',
        options: [
          'High wind speeds',
          'Storm surge flooding',
          'Heavy rainfall',
          'Lightning strikes'
        ],
        correctAnswer: 'Storm surge flooding',
        explanation: 'Storm surge is responsible for about 50% of cyclone-related deaths. It can push walls of water 20+ feet high inland.',
        points: 25
      },
      {
        question: 'When should you evacuate for an approaching cyclone?',
        type: 'multiple-choice',
        options: [
          'When the cyclone arrives',
          'When authorities issue evacuation orders',
          'Only if your house is damaged',
          'Wait to see how bad it gets'
        ],
        correctAnswer: 'When authorities issue evacuation orders',
        explanation: 'Evacuate immediately when ordered by authorities. Waiting can put you and rescue workers at risk.',
        points: 25
      },
      {
        question: 'What should you do if caught in the "eye" of a cyclone?',
        type: 'multiple-choice',
        options: [
          'Go outside to assess damage',
          'Stay sheltered - the storm will resume',
          'Start cleanup activities',
          'Assume the storm has passed'
        ],
        correctAnswer: 'Stay sheltered - the storm will resume',
        explanation: 'The eye is a temporary calm. Winds will resume from the opposite direction, often with greater intensity.',
        points: 25
      },
      {
        question: 'Which area of your home is safest during a cyclone?',
        type: 'multiple-choice',
        options: [
          'Upper floors near windows',
          'Interior room on lowest floor, away from windows',
          'Basement below ground level',
          'Garage or carport'
        ],
        correctAnswer: 'Interior room on lowest floor, away from windows',
        explanation: 'Choose an interior room on the lowest floor, away from windows, preferably a bathroom or closet for structural strength.',
        points: 25
      },
      {
        question: 'How much emergency water should you store per person per day?',
        type: 'multiple-choice',
        options: [
          '1 liter per day',
          '2 liters per day',
          '4 liters per day',
          '8 liters per day'
        ],
        correctAnswer: '4 liters per day',
        explanation: 'Store at least 4 liters (1 gallon) of water per person per day for drinking, cooking, and basic hygiene.',
        points: 25
      },
      {
        question: 'When is it safe to go outside after a cyclone?',
        type: 'multiple-choice',
        options: [
          'As soon as winds die down',
          'When authorities declare it safe',
          'After 2 hours of calm weather',
          'When you need supplies'
        ],
        correctAnswer: 'When authorities declare it safe',
        explanation: 'Wait for official all-clear from authorities. Hazards like downed power lines, debris, and flooding may persist.',
        points: 25
      },
      {
        question: 'What does a cyclone "Category 5" rating indicate?',
        type: 'multiple-choice',
        options: [
          'Wind speeds 157+ mph, catastrophic damage expected',
          'Moderate winds with some damage',
          'Minimal impact expected',
          'Only affects coastal areas'
        ],
        correctAnswer: 'Wind speeds 157+ mph, catastrophic damage expected',
        explanation: 'Category 5 cyclones have sustained winds of 157+ mph and cause catastrophic damage to buildings and infrastructure.',
        points: 25
      },
      {
        question: 'What should be included in your cyclone emergency communication plan?',
        type: 'multiple-choice',
        options: [
          'Only local emergency numbers',
          'Out-of-area contact, meeting places, emergency numbers',
          'Social media accounts only',
          'Just your insurance information'
        ],
        correctAnswer: 'Out-of-area contact, meeting places, emergency numbers',
        explanation: 'Include an out-of-state contact, local meeting places, and all emergency numbers. Local lines may be down.',
        points: 25
      }
    ]
  },

  {
    title: '🌊 Tsunami Awareness & Response',
    description: 'Tsunami warning systems, evacuation routes, and coastal safety',
    subject: 'Tsunami Safety',
    category: 'natural-disasters',
    difficulty: 'Advanced',
    duration: 15,
    xpReward: 150,
    maxPoints: 150,
    features: ['Coastal Safety', 'Early Warning', 'Evacuation'],
    questions: [
      {
        question: 'What is often the first natural warning sign of a tsunami?',
        type: 'multiple-choice',
        options: [
          'Loud ocean roaring sound',
          'Rapid rise in sea level',
          'Ground shaking from earthquake',
          'Unusual animal behavior'
        ],
        correctAnswer: 'Ground shaking from earthquake',
        explanation: 'Strong earthquake shaking near the coast is often the first warning. If you feel it, immediately move to higher ground.',
        points: 30
      },
      {
        question: 'If you see the ocean receding (going out) dramatically, what should you do?',
        type: 'multiple-choice',
        options: [
          'Go to the beach to explore exposed areas',
          'Take photos of the unusual sight',
          'Immediately run to higher ground',
          'Wait to see what happens next'
        ],
        correctAnswer: 'Immediately run to higher ground',
        explanation: 'Ocean recession is a clear tsunami warning sign. You may have only minutes before waves arrive. Run inland and uphill immediately.',
        points: 30
      },
      {
        question: 'How high above sea level should you evacuate for tsunami safety?',
        type: 'multiple-choice',
        options: [
          '10 feet or 1/4 mile inland',
          '30 feet or 1/2 mile inland',
          '100+ feet or 1+ mile inland',
          '20 feet or exactly 1 mile inland'
        ],
        correctAnswer: '100+ feet or 1+ mile inland',
        explanation: 'Evacuate to at least 100 feet above sea level or 1+ mile inland. When in doubt, go higher and farther.',
        points: 30
      },
      {
        question: 'How long should you stay away from the coast after a tsunami warning?',
        type: 'multiple-choice',
        options: [
          'Until the first wave passes',
          'For 2-3 hours after the warning',
          'Until authorities give official all-clear',
          'When the ocean looks calm again'
        ],
        correctAnswer: 'Until authorities give official all-clear',
        explanation: 'Tsunamis consist of multiple waves over several hours. Stay away until authorities declare it safe to return.',
        points: 30
      },
      {
        question: 'If caught in tsunami waters, what should you try to do?',
        type: 'multiple-choice',
        options: [
          'Try to swim against the current',
          'Grab onto floating debris or trees',
          'Dive underwater to avoid debris',
          'Try to stand and walk to safety'
        ],
        correctAnswer: 'Grab onto floating debris or trees',
        explanation: 'If swept up, grab something that floats and try to avoid debris. Don\'t fight the current - focus on staying afloat.',
        points: 30
      }
    ]
  },

  {
    title: '🏥 First Aid & Medical Emergency Response',
    description: 'Essential first aid skills, CPR basics, and medical emergency procedures',
    subject: 'First Aid',
    category: 'recovery',
    difficulty: 'Advanced',
    duration: 25,
    xpReward: 250,
    maxPoints: 250,
    features: ['Medical Training', 'Life-saving Skills', 'Emergency Response'],
    questions: [
      {
        question: 'What is the correct order for checking an unconscious person?',
        type: 'multiple-choice',
        options: [
          'Pulse, Breathing, Responsiveness',
          'Responsiveness, Breathing, Pulse',
          'Breathing, Pulse, Responsiveness',
          'Check all simultaneously'
        ],
        correctAnswer: 'Responsiveness, Breathing, Pulse',
        explanation: 'Check responsiveness first (tap and shout), then breathing, then pulse. Call for help immediately if unresponsive.',
        points: 25
      },
      {
        question: 'For adult CPR, what is the correct compression-to-ventilation ratio?',
        type: 'multiple-choice',
        options: [
          '15:2',
          '30:2',
          '5:1',
          '10:2'
        ],
        correctAnswer: '30:2',
        explanation: 'For adult CPR, give 30 chest compressions followed by 2 rescue breaths. Compress at least 2 inches deep.',
        points: 25
      },
      {
        question: 'How should you treat a severe bleeding wound?',
        type: 'multiple-choice',
        options: [
          'Apply direct pressure with clean cloth',
          'Pour hydrogen peroxide on the wound',
          'Remove any embedded objects',
          'Apply a tourniquet immediately'
        ],
        correctAnswer: 'Apply direct pressure with clean cloth',
        explanation: 'Apply direct pressure with clean cloth or bandage. Elevate if possible. Don\'t remove embedded objects.',
        points: 25
      },
      {
        question: 'What is the universal sign for choking?',
        type: 'multiple-choice',
        options: [
          'Pointing to throat and coughing loudly',
          'Hands clutched to throat, unable to speak',
          'Waving arms and shouting for help',
          'Bending over and making noise'
        ],
        correctAnswer: 'Hands clutched to throat, unable to speak',
        explanation: 'The universal choking sign is hands clutched to throat. The person cannot speak, cough effectively, or breathe.',
        points: 25
      },
      {
        question: 'How do you perform the Heimlich maneuver on a conscious adult?',
        type: 'multiple-choice',
        options: [
          'Back blows between shoulder blades',
          'Abdominal thrusts upward and inward',
          'Chest compressions like CPR',
          'Turn them upside down'
        ],
        correctAnswer: 'Abdominal thrusts upward and inward',
        explanation: 'Stand behind the person, place hands above navel, and give quick upward and inward thrusts to expel the object.',
        points: 25
      },
      {
        question: 'What should you do for someone in shock?',
        type: 'multiple-choice',
        options: [
          'Give them water to drink',
          'Keep them warm and elevate legs',
          'Make them walk around',
          'Apply ice to their forehead'
        ],
        correctAnswer: 'Keep them warm and elevate legs',
        explanation: 'Keep the person warm, elevate legs (if no spinal injury), monitor breathing, and get immediate medical help.',
        points: 25
      },
      {
        question: 'How long should you flush a chemical burn with water?',
        type: 'multiple-choice',
        options: [
          '2-3 minutes',
          '5-10 minutes',
          '15-20 minutes',
          '30 seconds'
        ],
        correctAnswer: '15-20 minutes',
        explanation: 'Flush chemical burns with cool water for 15-20 minutes to neutralize and remove the chemical. Remove contaminated clothing.',
        points: 25
      },
      {
        question: 'What is the recovery position used for?',
        type: 'multiple-choice',
        options: [
          'Unconscious but breathing person',
          'Person having a heart attack',
          'Someone with broken bones',
          'Person who is choking'
        ],
        correctAnswer: 'Unconscious but breathing person',
        explanation: 'The recovery position keeps an unconscious but breathing person\'s airway open and prevents choking on vomit.',
        points: 25
      },
      {
        question: 'When should you NOT move an injured person?',
        type: 'multiple-choice',
        options: [
          'When they complain of pain',
          'If you suspect spinal injury',
          'If they are unconscious',
          'When they are bleeding'
        ],
        correctAnswer: 'If you suspect spinal injury',
        explanation: 'Never move someone with suspected spinal injury unless they are in immediate danger. Movement can cause permanent paralysis.',
        points: 25
      },
      {
        question: 'What information should you give when calling emergency services?',
        type: 'multiple-choice',
        options: [
          'Only your name and location',
          'Location, nature of emergency, number of people, your name',
          'Just describe what happened',
          'Ask what information they need'
        ],
        correctAnswer: 'Location, nature of emergency, number of people, your name',
        explanation: 'Give: exact location, nature of emergency, number of people involved, their condition, and your name. Don\'t hang up until told.',
        points: 25
      }
    ]
  }
];

async function seedDisasterPreparednessData() {
  try {
    console.log('🌱 Starting to seed disaster preparedness database...');
    
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/alertlearn');
    console.log('✅ Connected to MongoDB');
    
    // Clear existing data
    await Achievement.deleteMany({});
    await Test.deleteMany({});
    console.log('🧹 Cleared existing data');
    
    // Insert new comprehensive data
    const achievements = await Achievement.insertMany(disasterPreparednessAchievements);
    const tests = await Test.insertMany(disasterPreparednessTests);
    
    console.log(`✅ Created ${achievements.length} disaster preparedness achievements`);
    console.log(`✅ Created ${tests.length} comprehensive disaster tests`);
    
    console.log('🎉 Disaster preparedness database seeding completed!');
    console.log('\n📊 Comprehensive Test Summary:');
    console.log(`   🔥 Fire Safety & Emergency Response`);
    console.log(`   🌊 Flood Preparedness & Water Safety`);  
    console.log(`   🏔️ Earthquake Safety & Preparedness`);
    console.log(`   ⛈️ Cyclone & Storm Safety`);
    console.log(`   🌊 Tsunami Awareness & Response`);
    console.log(`   🏥 First Aid & Medical Emergency Response`);
    console.log(`\n🏆 Total Questions: ${disasterPreparednessTests.reduce((sum, test) => sum + test.questions.length, 0)}`);
    console.log(`🎯 Total Achievements: ${achievements.length}`);
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding disaster preparedness database:', error);
    process.exit(1);
  }
}

if (require.main === module) {
  seedDisasterPreparednessData();
}

module.exports = seedDisasterPreparednessData;
