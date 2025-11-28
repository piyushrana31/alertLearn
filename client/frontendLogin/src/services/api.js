// AlertLearn Network - Complete API Service with Teacher Support
const API_BASE_URL = 'http://localhost:5000/api';

class ApiService {
  getAuthToken() {
    return localStorage.getItem('authToken');
  }

  getAuthHeaders() {
    const token = this.getAuthToken();
    return {
      'Content-Type': 'application/json',
      ...(token && { 'Authorization': `Bearer ${token}` })
    };
  }
  async getStudentModules() {
  try {
    return await this.apiCall('/student/modules');
  } catch (error) {
    return {
      success: true,
      data: {
        modules: moduleData, // Using the rich module data from above
        totalModules: 4,
        completedModules: 1,
        totalProgress: 60,
        certificates: [],
        achievements: []
      }
    };
  }
}

  async apiCall(endpoint, options = {}) {
    try {
      const url = `${API_BASE_URL}${endpoint}`;
      const config = {
        headers: this.getAuthHeaders(),
        ...options
      };

      const response = await fetch(url, config);
      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.message || `HTTP error! status: ${response.status}`);
      }
      
      return data;
    } catch (error) {
      console.warn('Backend not available, using comprehensive simulated data:', error.message);
      return this.getSimulatedData(endpoint, options);
    }
  }

  // ===============================
  // COMPREHENSIVE QUESTION BANK (Same as before)
  // ===============================
  getTestQuestionBank() {
    return {
      1: { // 🎒 Ultimate Emergency Kit Challenge
        title: "Ultimate Emergency Kit Challenge",
        duration: 40,
        questions: [
          {
            id: 1,
            question: "What are the three basic elements every emergency kit should contain?",
            options: [
              "Water, food, and first aid supplies",
              "Flashlight, radio, and batteries only",
              "Important documents and cash only",
              "Blankets, tools, and medications only"
            ],
            correctAnswer: 0,
            explanation: "Every emergency kit needs water (1 gallon per person per day), non-perishable food (3-day supply), and first aid supplies as the foundation for survival."
          },
          {
            id: 2,
            question: "How much water should you store per person per day for emergency preparedness?",
            options: [
              "1/2 gallon per person per day",
              "1 gallon per person per day",
              "2 gallons per person per day",
              "3 gallons per person per day"
            ],
            correctAnswer: 1,
            explanation: "The standard recommendation is 1 gallon of water per person per day for drinking, cooking, and basic hygiene needs during emergencies."
          },
          {
            id: 3,
            question: "Which type of food items are BEST for emergency kits?",
            options: [
              "Fresh fruits and vegetables only",
              "Frozen meals and dairy products",
              "Non-perishable canned goods, dried fruits, and energy bars",
              "Restaurant takeout and fast food"
            ],
            correctAnswer: 2,
            explanation: "Non-perishable foods don't require refrigeration, have long shelf lives, and provide necessary nutrition when fresh food isn't available during emergencies."
          },
          {
            id: 4,
            question: "What communication tools should be included in your emergency kit?",
            options: [
              "Only your smartphone with apps",
              "Battery-powered radio, whistle, and fully charged power bank",
              "Just social media messaging apps",
              "Only landline telephone service"
            ],
            correctAnswer: 1,
            explanation: "Battery-powered radios provide emergency broadcasts when cell towers are down, whistles signal for help over distances, and power banks keep devices charged."
          },
          {
            id: 5,
            question: "How often should you check and update your emergency kit supplies?",
            options: [
              "Once every 5 years is sufficient",
              "Only when disaster warnings are issued",
              "Every 6 months to check expiration dates and update supplies",
              "Never, once packed it remains good indefinitely"
            ],
            correctAnswer: 2,
            explanation: "Check emergency kits every 6 months to ensure food/water haven't expired, batteries are functional, and all supplies remain in good working condition."
          },
          {
            id: 6,
            question: "Which documents should be included in your emergency kit?",
            options: [
              "Only driver's license and credit cards",
              "Copies of insurance policies, identification, bank records, and important family documents",
              "Just birth certificates and passports",
              "Only medical prescriptions and allergy information"
            ],
            correctAnswer: 1,
            explanation: "Important documents help with insurance claims, identification verification, and accessing essential services after emergencies. Store copies in waterproof containers."
          },
          {
            id: 7,
            question: "What personal hygiene items are essential for emergency kits?",
            options: [
              "Toothbrush, toothpaste, soap, and feminine hygiene products",
              "Only hand sanitizer and wet wipes",
              "Just basic soap and water",
              "Perfume, makeup, and styling products"
            ],
            correctAnswer: 0,
            explanation: "Personal hygiene items prevent illness and maintain health during emergencies when normal sanitation facilities may not be available for extended periods."
          },
          {
            id: 8,
            question: "Which tools are most useful in an emergency kit?",
            options: [
              "Swiss Army knife or multi-tool, duct tape, and plastic sheeting",
              "Professional construction tools and heavy machinery",
              "Only a basic hammer and screwdriver",
              "Kitchen utensils and cooking equipment only"
            ],
            correctAnswer: 0,
            explanation: "Multi-tools provide versatility, duct tape enables quick repairs, and plastic sheeting can create temporary shelter or waterproof barriers in various emergency situations."
          },
          {
            id: 9,
            question: "How should medications be handled in emergency kits?",
            options: [
              "Don't include any medications in kits",
              "Include a 7-day supply of prescription medications and basic over-the-counter medicines",
              "Only include prescription medications, no OTC drugs",
              "Include expired medications from previous years"
            ],
            correctAnswer: 1,
            explanation: "Include a 7-day supply of essential prescription medications and basic over-the-counter medicines like pain relievers and anti-diarrheals. Check expiration dates regularly."
          },
          {
            id: 10,
            question: "Where is the best place to store your emergency kit?",
            options: [
              "In the basement where temperatures are coolest",
              "In an easily accessible location known to all family members, away from extreme temperatures",
              "In the garage where there's maximum storage space",
              "In a safety deposit box at the local bank"
            ],
            correctAnswer: 1,
            explanation: "Store emergency kits in easily accessible locations that all family members know about, avoiding extreme temperatures that could damage food, water, and battery supplies."
          }
        ]
      },
      // ... (Include all 4 test question banks - same as student version)
      2: { // 🌊 Advanced Tsunami & Earthquake Simulator (10 questions)
        title: "Advanced Tsunami & Earthquake Simulator",
        duration: 40,
        questions: [
          {
            id: 1,
            question: "What is the correct 'Drop, Cover, and Hold On' procedure during an earthquake?",
            options: [
              "Drop to hands and knees, take cover under a sturdy desk, hold on to your shelter",
              "Drop everything and run outside immediately during shaking",
              "Drop to the ground and cover your head with hands only",
              "Drop down and crawl to the nearest doorway frame"
            ],
            correctAnswer: 0,
            explanation: "Drop to hands and knees, take Cover under sturdy furniture like a desk, and Hold On to your shelter while protecting your head and neck from falling debris."
          },
          {
            id: 2,
            question: "If you're outdoors during an earthquake, what should you do?",
            options: [
              "Run to the nearest building for immediate shelter",
              "Move away from buildings, trees, and power lines, then drop, cover, and hold on",
              "Lie completely flat on the ground immediately",
              "Get in your car and drive away from the area quickly"
            ],
            correctAnswer: 1,
            explanation: "Move to open areas away from hazards like buildings, trees, and power lines, then drop, cover, and hold on. Most earthquake injuries occur from falling objects near structures."
          },
          {
            id: 3,
            question: "What are the natural warning signs of a tsunami?",
            options: [
              "Only official warnings broadcast on TV and radio",
              "Strong earthquake shaking near coast, ocean water receding unusually far, or unusual ocean behavior",
              "Only when you can visually see the wave approaching",
              "Birds and animals fleeing away from the ocean area"
            ],
            correctAnswer: 1,
            explanation: "Natural tsunami warnings include strong coastal earthquakes, ocean receding far (exposing sea floor), or unusual rapid rise/fall of ocean water levels."
          },
          {
            id: 4,
            question: "If you receive a tsunami warning, what should you do immediately?",
            options: [
              "Go to the beach to observe and photograph the wave",
              "Move to higher ground or inland immediately, at least 2 miles from shore or 100 feet above sea level",
              "Get in your car and drive parallel along the coastline",
              "Wait for additional information and confirmation before acting"
            ],
            correctAnswer: 1,
            explanation: "Immediately move to higher ground (100+ feet elevation) or at least 2 miles inland. Don't wait for visual confirmation - tsunamis move faster than people can run."
          },
          {
            id: 5,
            question: "How should you respond if you're in bed during an earthquake?",
            options: [
              "Immediately get up and run outside to safety",
              "Stay in bed, cover your head with a pillow, and hold on",
              "Roll out of bed onto the floor immediately",
              "Stand up in the bed and brace against the wall"
            ],
            correctAnswer: 1,
            explanation: "Stay in bed and cover your head/neck with a pillow while holding on. Most injuries occur when people try to move during shaking and encounter falling objects."
          },
          {
            id: 6,
            question: "What should you NOT do during an earthquake?",
            options: [
              "Stand in a doorway, run outside during shaking, or get under an overpass for shelter",
              "Drop, cover, and hold on in your current location",
              "Protect your head and neck from falling debris",
              "Stay calm and remain where you are until shaking stops"
            ],
            correctAnswer: 0,
            explanation: "Don't stand in doorways (not safer than other locations), run outside during shaking (falling debris risk), or shelter under overpasses (structural collapse risk)."
          },
          {
            id: 7,
            question: "After an earthquake stops, what should be your first priority?",
            options: [
              "Immediately call everyone on your contact list",
              "Check for injuries, hazards, and structural damage before moving around carefully",
              "Turn on all lights and electrical appliances to assess damage",
              "Run outside as quickly as possible to avoid aftershocks"
            ],
            correctAnswer: 1,
            explanation: "Check for injuries and immediate hazards like gas leaks, electrical damage, or structural damage before moving around. Address life-threatening issues first."
          },
          {
            id: 8,
            question: "How far inland can tsunamis travel in flat coastal areas?",
            options: [
              "Only to the immediate beach area (less than 100 feet)",
              "Up to 10 miles inland in flat coastal areas",
              "Just 1,000 feet maximum from the shoreline",
              "Tsunamis only affect the ocean and immediate waterfront"
            ],
            correctAnswer: 1,
            explanation: "Tsunamis can travel up to 10 miles inland in flat coastal areas. The distance depends on wave size, speed, and coastal topography characteristics."
          },
          {
            id: 9,
            question: "What magnitude earthquake typically generates the most dangerous tsunamis?",
            options: [
              "Magnitude 5.0 or higher earthquakes",
              "Magnitude 7.0 or higher, especially underwater or near coastlines",
              "Any earthquake that occurs near large bodies of water",
              "Only magnitude 10+ earthquakes can generate tsunamis"
            ],
            correctAnswer: 1,
            explanation: "Earthquakes of magnitude 7.0+ are most likely to generate dangerous tsunamis, especially those occurring underwater or near ocean coastlines with significant displacement."
          },
          {
            id: 10,
            question: "If you're driving during an earthquake, what should you do?",
            options: [
              "Speed up to quickly reach a safer destination",
              "Pull over safely, stop, stay inside with seatbelt on, avoid bridges and overpasses",
              "Get out of the car immediately and seek building shelter",
              "Drive to the nearest building or structure for protection"
            ],
            correctAnswer: 1,
            explanation: "Pull over safely, stop the vehicle, stay inside with seatbelt fastened. Avoid stopping under/on bridges, overpasses, or near buildings that could collapse."
          }
        ]
      },
      3: { // 🔥 Fire Response Master Training (10 questions)
        title: "Fire Response Master Training",
        duration: 40,
        questions: [
          {
            id: 1,
            question: "What does the acronym PASS stand for when using a fire extinguisher?",
            options: [
              "Pull, Aim, Squeeze, Sweep",
              "Push, Activate, Spray, Stop",
              "Prepare, Assess, Spray, Secure",
              "Pull, Assess, Squeeze, Step back"
            ],
            correctAnswer: 0,
            explanation: "PASS stands for: Pull the pin, Aim at the base of the fire, Squeeze the handle, Sweep from side to side. This is the proper technique for effective fire extinguisher use."
          },
          {
            id: 2,
            question: "What are the three elements needed for fire to exist (the fire triangle)?",
            options: [
              "Heat, Water, and Air circulation",
              "Heat, Fuel, and Oxygen",
              "Spark, Wood, and Wind currents",
              "Temperature, Material, and Space"
            ],
            correctAnswer: 1,
            explanation: "The fire triangle consists of Heat (ignition source), Fuel (combustible material), and Oxygen. Remove any one element and the fire cannot continue burning."
          },
          {
            id: 3,
            question: "If your clothes catch fire, what should you do immediately?",
            options: [
              "Run quickly to find water or help",
              "Stop, Drop, and Roll to smother the flames",
              "Wave your arms vigorously to put out the fire",
              "Jump up and down to shake off the flames"
            ],
            correctAnswer: 1,
            explanation: "Stop immediately, drop to the ground, cover your face with hands, and roll back and forth to smother flames. Running adds oxygen and makes the fire worse."
          },
          {
            id: 4,
            question: "How often should you test smoke detectors in your home?",
            options: [
              "Once a year during daylight saving time changes",
              "Every month by pressing the test button",
              "Only when the low battery chirp begins",
              "Every 5 years when you replace the entire unit"
            ],
            correctAnswer: 1,
            explanation: "Test smoke detectors monthly by pressing the test button. Replace batteries at least annually, or immediately when the low-battery chirp sounds."
          },
          {
            id: 5,
            question: "What should you do immediately if you discover a fire in your home?",
            options: [
              "Try to fight the fire first, then call for help if unsuccessful",
              "Alert others, get everyone out safely, stay out, and call 911",
              "Investigate to find the source and cause of the fire",
              "Open windows and doors to let the smoke out"
            ],
            correctAnswer: 1,
            explanation: "Alert others immediately, get everyone out safely, stay out of the building, and call 911. Don't attempt to fight large fires - leave that to fire professionals."
          },
          {
            id: 6,
            question: "When evacuating a building during a fire, you should:",
            options: [
              "Use elevators to exit as quickly as possible",
              "Stay low to avoid smoke, use stairs, and feel doors before opening them",
              "Gather important belongings and valuables first",
              "Open all windows you pass to help ventilate the building"
            ],
            correctAnswer: 1,
            explanation: "Stay low under smoke (cleaner air is near the floor), use stairs (never elevators), and feel doors before opening (hot doors indicate fire on the other side)."
          },
          {
            id: 7,
            question: "What type of fire extinguisher should be used for electrical fires?",
            options: [
              "Water-based extinguisher for cooling effect",
              "Class C (carbon dioxide or dry chemical) extinguisher",
              "Foam-based extinguisher for smothering action",
              "Any type of extinguisher will work effectively"
            ],
            correctAnswer: 1,
            explanation: "Use Class C extinguishers for electrical fires. Water conducts electricity and can cause electrocution if used on live electrical equipment fires."
          },
          {
            id: 8,
            question: "How should you plan fire escape routes in your home?",
            options: [
              "Plan one primary route from each room",
              "Plan two ways out of every room and practice regularly with all family members",
              "Just ensure everyone knows where the front door is located",
              "Fire escape routes aren't necessary in single-story homes"
            ],
            correctAnswer: 1,
            explanation: "Plan and practice two escape routes from every room because fires can block primary exits. Regular family practice ensures everyone knows what to do during an emergency."
          },
          {
            id: 9,
            question: "If you're trapped in a room during a fire, what should you do?",
            options: [
              "Break the window immediately and jump to safety",
              "Seal cracks around doors with cloth, signal for help at windows, and stay low",
              "Hide under the bed and wait for firefighters to find you",
              "Try to run through the fire to reach an exit"
            ],
            correctAnswer: 1,
            explanation: "Seal door cracks with towels to keep smoke out, signal for help at windows, call 911 to report your location, and stay low where the air is cleaner."
          },
          {
            id: 10,
            question: "What is the leading cause of home fires in the United States?",
            options: [
              "Electrical problems and faulty wiring systems",
              "Cooking accidents and unattended cooking",
              "Heating equipment and portable space heaters",
              "Candles and other open flame sources"
            ],
            correctAnswer: 1,
            explanation: "Cooking is the leading cause of home fires. Never leave cooking unattended, keep flammable items away from heat sources, and maintain a kitchen fire extinguisher."
          }
        ]
      },
      4: { // 🏥 Advanced First Aid Hero Quest (10 questions)
        title: "Advanced First Aid Hero Quest",
        duration: 40,
        questions: [
          {
            id: 1,
            question: "What is the correct compression-to-ventilation ratio for adult CPR?",
            options: [
              "15 compressions to 2 rescue breaths",
              "30 compressions to 2 rescue breaths",
              "20 compressions to 2 rescue breaths",
              "25 compressions to 1 rescue breath"
            ],
            correctAnswer: 1,
            explanation: "For adult CPR, perform 30 chest compressions followed by 2 rescue breaths. Continue this 30:2 cycle until emergency services arrive or the person starts breathing normally."
          },
          {
            id: 2,
            question: "How deep should chest compressions be for an adult during CPR?",
            options: [
              "1 inch (2.5 cm) deep for safety",
              "At least 2 inches (5 cm) but no more than 2.4 inches (6 cm) deep",
              "3 inches (7.5 cm) deep for maximum effect",
              "As deep as physically possible to ensure circulation"
            ],
            correctAnswer: 1,
            explanation: "Adult chest compressions should be at least 2 inches (5 cm) deep but not exceed 2.4 inches (6 cm) to ensure effective blood circulation without causing injury."
          },
          {
            id: 3,
            question: "What is the first step in treating severe bleeding?",
            options: [
              "Apply a tourniquet immediately above the wound site",
              "Apply direct pressure to the wound with a clean cloth or bandage",
              "Elevate the injured area above heart level first",
              "Clean the wound thoroughly with antiseptic solution"
            ],
            correctAnswer: 1,
            explanation: "Apply direct pressure to the wound with a clean cloth or bandage. This is the most effective first step to control bleeding before considering other interventions."
          },
          {
            id: 4,
            question: "How should you treat a conscious person who is choking and cannot speak or cough?",
            options: [
              "Give them water to help wash the obstruction down",
              "Perform 5 back blows between shoulder blades, then 5 abdominal thrusts (Heimlich maneuver)",
              "Tell them to lie down flat and try to relax",
              "Wait and observe to see if they can cough up the obstruction"
            ],
            correctAnswer: 1,
            explanation: "For conscious choking adults: perform 5 back blows between shoulder blades, then 5 abdominal thrusts. Continue alternating until the object is expelled or person becomes unconscious."
          },
          {
            id: 5,
            question: "What does FAST stand for when recognizing stroke symptoms?",
            options: [
              "Fever, Aches, Sore throat, Tiredness indicating illness",
              "Face drooping, Arm weakness, Speech difficulty, Time to call 911",
              "Fatigue, Anxiety, Stress, Tension from mental health issues",
              "Fast heartbeat, Abnormal breathing, Sweating, Trembling from panic"
            ],
            correctAnswer: 1,
            explanation: "FAST stands for: Face drooping (uneven smile), Arm weakness (one arm drifts down when raised), Speech difficulty (slurred or strange speech), Time to call 911 immediately."
          },
          {
            id: 6,
            question: "How should you treat a burn from hot liquid or steam?",
            options: [
              "Apply ice directly to the burn area immediately",
              "Cool the burn with cool (not cold) running water for 10-20 minutes",
              "Apply butter, oil, or petroleum jelly to soothe the burn",
              "Pop any blisters that form to release built-up pressure"
            ],
            correctAnswer: 1,
            explanation: "Cool burns with cool (not cold) running water for 10-20 minutes to reduce pain and tissue damage. Never use ice, butter, oil, or pop blisters as these can worsen the injury."
          },
          {
            id: 7,
            question: "What should you do if someone is having a seizure?",
            options: [
              "Hold them down firmly to stop the seizure movements",
              "Put something in their mouth to prevent tongue swallowing",
              "Move dangerous objects away, cushion their head, time the seizure, and stay with them",
              "Give them water to drink to help stop the seizure"
            ],
            correctAnswer: 2,
            explanation: "During seizures: move dangerous objects away from the person, cushion their head with something soft, time the seizure duration, and stay with them. Never restrain them or put anything in their mouth."
          },
          {
            id: 8,
            question: "How should you check if someone is conscious and responsive?",
            options: [
              "Shake them vigorously by the shoulders to wake them up",
              "Tap their shoulders firmly and shout 'Are you okay?'",
              "Pour cold water on their face to stimulate consciousness",
              "Check their pulse at the wrist before assessing consciousness"
            ],
            correctAnswer: 1,
            explanation: "Tap the person's shoulders firmly and shout 'Are you okay?' This checks responsiveness without causing potential harm. If no response, check breathing and call 911 immediately."
          },
          {
            id: 9,
            question: "What is the recovery position used for?",
            options: [
              "Someone who is unconscious but breathing normally on their own",
              "Someone who is having an active heart attack",
              "Someone who is actively choking on food or objects",
              "Someone with a suspected broken bone or fracture"
            ],
            correctAnswer: 0,
            explanation: "The recovery position is used for unconscious people who are breathing normally. It keeps their airway open and prevents choking on vomit or other fluids while unconscious."
          },
          {
            id: 10,
            question: "When should you NOT move an injured person?",
            options: [
              "When they have a minor cut, scrape, or small bruise",
              "When you suspect spinal injury, unless they're in immediate life-threatening danger",
              "When they are conscious, alert, and talking normally",
              "When they have a small bruise or minor swelling"
            ],
            correctAnswer: 1,
            explanation: "Don't move someone with suspected spinal injury unless they're in immediate danger (fire, traffic, building collapse). Unnecessary movement could cause permanent paralysis or death."
          }
        ]
      }
    };
  }

  // ===============================
  // TEACHER-SPECIFIC API METHODS
  // ===============================
  async getTeacherDashboard() {
    return this.getSimulatedTeacherDashboard();
  }

  async getTeacherAvailableTests() {
    return this.getSimulatedTeacherTests();
  }

  async getTeacherStudents() {
    return this.getSimulatedTeacherStudents();
  }

  async assignTestToStudents(testId, studentIds, dueDate, message) {
    return this.getSimulatedTestAssignment(testId, studentIds, dueDate, message);
  }

  async addStudentToClass(studentEmail, className) {
    return this.getSimulatedAddStudent(studentEmail, className);
  }

  async previewTest(testId) {
    return this.getSimulatedTestStart(testId);
  }

  // ===============================
  // TEACHER SIMULATION METHODS
  // ===============================
  getSimulatedTeacherDashboard() {
    console.log('🎯 Loading teacher dashboard data...');
    
    return {
      success: true,
      data: {
        teacher: {
          id: 'teacher_001',
          name: 'Sarah Johnson',
          email: 'sarah.teacher@test.com',
          school: 'Lincoln High School',
          subject: 'Emergency Preparedness',
          department: 'Safety Education',
          joinedDate: new Date('2024-08-01'),
          totalStudents: 28,
          activeClasses: 3
        },
        classStats: {
          totalStudents: 28,
          averageScore: 78,
          completedTests: 142,
          totalBadges: 89,
          activeThisWeek: 22,
          completionRate: 86
        },
        weeklyProgress: [
          { day: 'Mon', completed: 8, active: 15 },
          { day: 'Tue', completed: 12, active: 18 },
          { day: 'Wed', completed: 6, active: 14 },
          { day: 'Thu', completed: 10, active: 20 },
          { day: 'Fri', completed: 15, active: 22 },
          { day: 'Sat', completed: 4, active: 8 },
          { day: 'Sun', completed: 3, active: 6 }
        ],
        topPerformers: [
          {
            studentId: 'STU001',
            name: 'Emily Rodriguez',
            averageScore: 95,
            testsCompleted: 8,
            totalXP: 2400,
            level: 5,
            streak: 12
          },
          {
            studentId: 'STU002', 
            name: 'Marcus Chen',
            averageScore: 92,
            testsCompleted: 7,
            totalXP: 2150,
            level: 4,
            streak: 8
          },
          {
            studentId: 'STU003',
            name: 'Zoe Williams',
            averageScore: 89,
            testsCompleted: 6,
            totalXP: 1980,
            level: 4,
            streak: 6
          }
        ],
        recentActivity: [
          {
            id: 1,
            type: 'test_completed',
            studentName: 'Emily Rodriguez',
            testTitle: 'Advanced First Aid Hero Quest',
            score: 98,
            completedAt: new Date(Date.now() - 3600000),
            xpEarned: 650
          },
          {
            id: 2,
            type: 'test_completed',
            studentName: 'Marcus Chen',
            testTitle: 'Fire Response Master Training',
            score: 87,
            completedAt: new Date(Date.now() - 7200000),
            xpEarned: 420
          }
        ]
      }
    };
  }

  getSimulatedTeacherTests() {
    console.log('🎯 Loading teacher test library...');
    
    return {
      success: true,
      data: {
        tests: [
          {
            id: 1,
            category: "preparedness",
            subject: "Emergency Preparedness",
            title: "🎒 Ultimate Emergency Kit Challenge",
            description: "Master the art of emergency preparedness with interactive simulations",
            duration: 40,
            difficulty: "Beginner",
            isActive: true,
            xpReward: 350,
            maxPoints: 200,
            questions: 10,
            maxAttempts: 3,
            passingScore: 75,
            totalAssignments: 28,
            completedByStudents: 22,
            averageScore: 82,
            topScore: 98,
            lastAssigned: new Date(Date.now() - 86400000 * 3),
            assignmentStatus: 'active'
          },
          {
            id: 2,
            category: "natural-disasters", 
            subject: "Natural Disaster Response",
            title: "🌊 Advanced Tsunami & Earthquake Simulator",
            description: "Experience realistic disaster scenarios with branching storylines",
            duration: 40,
            difficulty: "Intermediate",
            isActive: true,
            xpReward: 500,
            maxPoints: 300,
            questions: 10,
            maxAttempts: 3,
            passingScore: 80,
            totalAssignments: 25,
            completedByStudents: 18,
            averageScore: 79,
            topScore: 96,
            lastAssigned: new Date(Date.now() - 86400000 * 5),
            assignmentStatus: 'active'
          },
          {
            id: 3,
            category: "fire-safety",
            subject: "Fire Safety & Evacuation",
            title: "🔥 Fire Response Master Training", 
            description: "Comprehensive fire safety training with building evacuation simulations",
            duration: 40,
            difficulty: "Intermediate",
            isActive: true,
            xpReward: 450,
            maxPoints: 250,
            questions: 10,
            maxAttempts: 3,
            passingScore: 75,
            totalAssignments: 28,
            completedByStudents: 24,
            averageScore: 84,
            topScore: 100,
            lastAssigned: new Date(Date.now() - 86400000 * 2),
            assignmentStatus: 'active'
          },
          {
            id: 4,
            category: "medical-emergency",
            subject: "First Aid & Medical Response",
            title: "🏥 Advanced First Aid Hero Quest",
            description: "Hands-on virtual medical emergency training with assessments",
            duration: 40,
            difficulty: "Advanced", 
            isActive: true,
            xpReward: 600,
            maxPoints: 350,
            questions: 10,
            maxAttempts: 3,
            passingScore: 85,
            totalAssignments: 20,
            completedByStudents: 15,
            averageScore: 88,
            topScore: 98,
            lastAssigned: new Date(Date.now() - 86400000 * 1),
            assignmentStatus: 'active'
          }
        ],
        totalTests: 4,
        availableCount: 4,
        categories: ["preparedness", "natural-disasters", "fire-safety", "medical-emergency"],
        assignmentStats: {
          totalAssignments: 101,
          completedAssignments: 79,
          averageCompletionRate: 78,
          averageClassScore: 83
        }
      }
    };
  }

  getSimulatedTeacherStudents() {
    console.log('🎯 Loading teacher students data...');
    
    const students = [
      {
        studentId: 'STU001',
        name: 'Emily Rodriguez',
        email: 'emily.rodriguez@student.edu',
        level: 5,
        totalXP: 2400,
        averageScore: 95,
        testsCompleted: 8,
        currentStreak: 12,
        bestStreak: 15,
        joinedClass: new Date('2024-09-01'),
        lastActive: new Date(Date.now() - 3600000),
        status: 'active',
        recentTests: [
          {
            testId: 4,
            testTitle: 'Advanced First Aid Hero Quest',
            score: 98,
            completedAt: new Date(Date.now() - 3600000),
            xpEarned: 650,
            status: 'excellent'
          },
          {
            testId: 3,
            testTitle: 'Fire Response Master Training',
            score: 94,
            completedAt: new Date(Date.now() - 86400000 * 2),
            xpEarned: 470,
            status: 'excellent'
          }
        ],
        achievements: ['Perfect Score', 'Speed Demon', 'Medical Expert'],
        currentAssignments: [
          {
            testId: 1,
            testTitle: 'Ultimate Emergency Kit Challenge',
            assignedDate: new Date(Date.now() - 86400000),
            dueDate: new Date(Date.now() + 86400000 * 6),
            status: 'pending'
          }
        ]
      },
      {
        studentId: 'STU002',
        name: 'Marcus Chen',
        email: 'marcus.chen@student.edu',
        level: 4,
        totalXP: 2150,
        averageScore: 92,
        testsCompleted: 7,
        currentStreak: 8,
        bestStreak: 10,
        joinedClass: new Date('2024-09-01'),
        lastActive: new Date(Date.now() - 7200000),
        status: 'active',
        recentTests: [
          {
            testId: 3,
            testTitle: 'Fire Response Master Training',
            score: 87,
            completedAt: new Date(Date.now() - 7200000),
            xpEarned: 420,
            status: 'good'
          }
        ],
        achievements: ['Fire Safety Expert', 'Consistent Learner'],
        currentAssignments: []
      },
      {
        studentId: 'STU003',
        name: 'Zoe Williams',
        email: 'zoe.williams@student.edu',
        level: 4,
        totalXP: 1980,
        averageScore: 89,
        testsCompleted: 6,
        currentStreak: 6,
        bestStreak: 9,
        joinedClass: new Date('2024-09-02'),
        lastActive: new Date(Date.now() - 10800000),
        status: 'active',
        recentTests: [
          {
            testId: 2,
            testTitle: 'Advanced Tsunami & Earthquake Simulator',
            score: 91,
            completedAt: new Date(Date.now() - 10800000),
            xpEarned: 520,
            status: 'excellent'
          }
        ],
        achievements: ['Disaster Response Master'],
        currentAssignments: []
      },
      {
        studentId: 'STU004',
        name: 'Alex Johnson',
        email: 'alex.johnson@student.edu',
        level: 3,
        totalXP: 1450,
        averageScore: 76,
        testsCompleted: 5,
        currentStreak: 3,
        bestStreak: 5,
        joinedClass: new Date('2024-09-03'),
        lastActive: new Date(Date.now() - 86400000),
        status: 'active',
        recentTests: [
          {
            testId: 1,
            testTitle: 'Ultimate Emergency Kit Challenge',
            score: 82,
            completedAt: new Date(Date.now() - 86400000),
            xpEarned: 320,
            status: 'good'
          }
        ],
        achievements: ['Getting Started'],
        currentAssignments: [
          {
            testId: 2,
            testTitle: 'Advanced Tsunami & Earthquake Simulator',
            assignedDate: new Date(Date.now() - 86400000 * 2),
            dueDate: new Date(Date.now() + 86400000 * 5),
            status: 'pending'
          }
        ]
      },
      {
        studentId: 'STU005',
        name: 'Sophie Martinez',
        email: 'sophie.martinez@student.edu',
        level: 3,
        totalXP: 1380,
        averageScore: 81,
        testsCompleted: 4,
        currentStreak: 2,
        bestStreak: 4,
        joinedClass: new Date('2024-09-04'),
        lastActive: new Date(Date.now() - 172800000),
        status: 'inactive',
        recentTests: [
          {
            testId: 1,
            testTitle: 'Ultimate Emergency Kit Challenge',
            score: 79,
            completedAt: new Date(Date.now() - 172800000),
            xpEarned: 290,
            status: 'good'
          }
        ],
        achievements: ['First Steps'],
        currentAssignments: []
      }
    ];

    return {
      success: true,
      data: {
        students: students,
        totalStudents: students.length,
        activeStudents: students.filter(s => s.status === 'active').length,
        classStats: {
          averageLevel: Math.round(students.reduce((acc, s) => acc + s.level, 0) / students.length),
          averageScore: Math.round(students.reduce((acc, s) => acc + s.averageScore, 0) / students.length),
          totalTestsCompleted: students.reduce((acc, s) => acc + s.testsCompleted, 0),
          totalXP: students.reduce((acc, s) => acc + s.totalXP, 0)
        }
      }
    };
  }

  getSimulatedTestAssignment(testId, studentIds, dueDate, message) {
    console.log(`🎯 Assigning test ${testId} to ${studentIds.length} students...`);
    
    const testBank = this.getTestQuestionBank();
    const testData = testBank[testId];
    
    if (!testData) {
      return {
        success: false,
        error: 'Test not found'
      };
    }

    // Simulate assignment creation
    const assignmentId = `assign_${testId}_${Date.now()}`;
    
    return {
      success: true,
      data: {
        assignmentId: assignmentId,
        testId: testId,
        testTitle: testData.title,
        studentsAssigned: studentIds.length,
        dueDate: dueDate,
        message: message,
        assignedAt: new Date().toISOString(),
        students: studentIds.map(id => ({
          studentId: id,
          assignmentStatus: 'assigned',
          notificationSent: true
        }))
      }
    };
  }

  getSimulatedAddStudent(studentEmail, className) {
    console.log(`🎯 Adding student ${studentEmail} to ${className}...`);
    
    // Simulate student lookup and addition
    const newStudent = {
      studentId: `STU${String(Date.now()).slice(-3)}`,
      name: studentEmail.split('@')[0].replace('.', ' '),
      email: studentEmail,
      level: 1,
      totalXP: 0,
      averageScore: 0,
      testsCompleted: 0,
      currentStreak: 0,
      bestStreak: 0,
      joinedClass: new Date(),
      status: 'active',
      className: className
    };

    return {
      success: true,
      data: {
        studentId: newStudent.studentId,
        studentName: newStudent.name,
        studentEmail: newStudent.email,
        className: className,
        addedAt: new Date().toISOString(),
        message: `Student ${newStudent.name} has been added to your class successfully!`
      }
    };
  }

  // ===============================
  // ENHANCED SIMULATION ROUTING
  // ===============================
  getSimulatedData(endpoint, options) {
    console.log('🎯 Simulating comprehensive API call for:', endpoint);

    // Student endpoints
    if (endpoint === '/student/dashboard') {
      return this.getSimulatedDashboard();
    }
    if (endpoint === '/student/tests') {
      return this.getSimulatedTests();
    }
    if (endpoint === '/student/results') {
      return this.getSimulatedResults();
    }
    if (endpoint === '/student/modules') {
      return this.getSimulatedModules();
    }
    if (endpoint.includes('/student/tests/') && endpoint.includes('/start')) {
      const testId = endpoint.split('/')[3];
      return this.getSimulatedTestStart(testId);
    }
    if (endpoint.includes('/student/tests/') && endpoint.includes('/submit')) {
      return this.getSimulatedTestSubmit(options);
    }

    // Teacher endpoints
    if (endpoint === '/teacher/dashboard') {
      return this.getSimulatedTeacherDashboard();
    }
    if (endpoint === '/teacher/tests') {
      return this.getSimulatedTeacherTests();
    }
    if (endpoint === '/teacher/students') {
      return this.getSimulatedTeacherStudents();
    }
    if (endpoint.includes('/teacher/assign-test')) {
      const data = JSON.parse(options.body);
      return this.getSimulatedTestAssignment(data.testId, data.studentIds, data.dueDate, data.message);
    }
    if (endpoint.includes('/teacher/add-student')) {
      const data = JSON.parse(options.body);
      return this.getSimulatedAddStudent(data.email, data.className);
    }

    return {
      success: true,
      data: { message: 'Simulated response' }
    };
  }

  // Keep all existing student methods...
  getSimulatedTestStart(testId) {
    const testBank = this.getTestQuestionBank();
    const testData = testBank[testId];
    
    if (!testData) {
      console.error(`❌ Test ${testId} not found in question bank`);
      return {
        success: false,
        error: 'Test not found'
      };
    }

    const tests = this.getSimulatedTests().data.tests;
    const test = tests.find(t => t.id == testId);

    const questionsToReturn = testData.questions;

    console.log(`🚀 Loading test ${testId}: ${testData.title}`);
    console.log(`📚 Questions loaded: ${questionsToReturn.length}`);

    return {
      success: true,
      data: {
        test: {
          ...test,
          timeLimit: testData.duration * 60
        },
        questions: questionsToReturn,
        startTime: new Date().toISOString(),
        sessionId: `session_${testId}_${Date.now()}`,
        totalQuestions: questionsToReturn.length,
        timeLimit: testData.duration * 60
      }
    };
  }

  getSimulatedTestSubmit(options) {
    const submissionData = JSON.parse(options.body);
    const { answers, testId, startTime, timeSpent } = submissionData;
    
    const testBank = this.getTestQuestionBank();
    const testData = testBank[testId];
    
    if (!testData) {
      return {
        success: false,
        error: 'Test not found for submission'
      };
    }

    let correctAnswers = 0;
    const detailedResults = [];

    answers.forEach((answer, index) => {
      if (index < testData.questions.length) {
        const question = testData.questions[index];
        const isCorrect = answer === question.correctAnswer;
        
        if (isCorrect) {
          correctAnswers++;
        }
        
        detailedResults.push({
          questionId: question.id,
          question: question.question,
          userAnswer: answer,
          correctAnswer: question.correctAnswer,
          options: question.options,
          isCorrect: isCorrect,
          explanation: question.explanation
        });
      }
    });

    const totalQuestions = testData.questions.length;
    const percentage = Math.round((correctAnswers / totalQuestions) * 100);
    const score = percentage;
    
    let baseXP = 100;
    switch(testId) {
      case 1: baseXP = 150; break;
      case 2: baseXP = 200; break;
      case 3: baseXP = 200; break;
      case 4: baseXP = 250; break;
    }
    
    const xpEarned = Math.round((percentage / 100) * baseXP);
    
    let status = 'needs-improvement';
    if (percentage >= 90) status = 'excellent';
    else if (percentage >= 75) status = 'good';
    else if (percentage >= 60) status = 'average';
    
    let bonusXP = 0;
    let bonusType = null;
    
    if (percentage === 100) {
      bonusXP = 100;
      bonusType = 'perfect';
    } else if (percentage >= 90) {
      bonusXP = 50;
      bonusType = 'excellent';
    } else if (timeSpent < testData.duration * 60 * 0.75) {
      bonusXP = 25;
      bonusType = 'speed';
    }

    const totalXPEarned = xpEarned + bonusXP;
    
    const userData = this.getStoredUserData();
    userData.totalXP = (userData.totalXP || 0) + totalXPEarned;
    userData.testsCompleted = (userData.testsCompleted || 0) + 1;
    
    const previousAverage = userData.averageScore || 0;
    const testCount = userData.testsCompleted;
    userData.averageScore = Math.round(((previousAverage * (testCount - 1)) + percentage) / testCount);
    
    const testKey = `test_${testId}_best`;
    if (!userData[testKey] || percentage > userData[testKey]) {
      userData[testKey] = percentage;
    }
    
    this.saveUserData(userData);

    const newAchievements = [];
    
    if (percentage === 100) {
      newAchievements.push({
        id: `perfect_${testId}_${Date.now()}`,
        name: "Perfect Score!",
        icon: "🏆",
        description: `Scored 100% on ${testData.title}`,
        xpReward: 50
      });
    }

    return {
      success: true,
      data: {
        result: {
          id: Date.now(),
          testId: testId,
          percentage: percentage,
          score: score,
          maxScore: 100,
          correctAnswers: correctAnswers,
          totalQuestions: totalQuestions,
          xpEarned: xpEarned,
          bonusXP: bonusXP,
          totalXPEarned: totalXPEarned,
          status: status,
          completedAt: new Date().toISOString(),
          timeSpent: timeSpent,
          bonusType: bonusType,
          newLevel: Math.floor((userData.totalXP || 0) / 500) + 1,
          totalXP: userData.totalXP,
          detailedResults: detailedResults,
          newAchievements: newAchievements
        }
      }
    };
  }

  // Keep existing student simulation methods
  getStoredUserData() {
    const email = localStorage.getItem('userEmail');
    if (!email) return { totalXP: 0, testsCompleted: 0, currentStreak: 0 };
    
    const userData = localStorage.getItem(`userData_${email}`);
    return userData ? JSON.parse(userData) : { 
      email, 
      totalXP: 1250, 
      testsCompleted: 5, 
      currentStreak: 3,
      bestStreak: 7,
      averageScore: 82,
      totalTimeSpent: 350,
      studyTimeToday: 25
    };
  }

  saveUserData(data) {
    const email = localStorage.getItem('userEmail');
    if (!email) return;
    
    localStorage.setItem(`userData_${email}`, JSON.stringify({
      ...data,
      lastUpdated: new Date().toISOString()
    }));
    
    console.log('💾 User data saved:', data);
  }

  getSimulatedDashboard() {
    const userData = this.getStoredUserData();
    return {
      success: true,
      data: {
        user: {
          firstName: 'Hero',
          lastName: 'Learner',
          email: userData?.email || 'student@test.com'
        },
        profile: {
          totalXP: userData?.totalXP || 1250,
          level: Math.floor((userData?.totalXP || 1250) / 500) + 1,
          currentStreak: userData?.currentStreak || 5,
          bestStreak: userData?.bestStreak || 12,
          testsCompleted: userData?.testsCompleted || 8,
          averageScore: userData?.averageScore || 85,
          lastActive: new Date(),
          joinedDate: new Date('2024-08-15'),
          achievements: 12,
          badges: ['🚀 Beginner', '📚 Scholar', '🏆 Top Performer'],
          totalTimeSpent: userData?.totalTimeSpent || 420,
          studyTimeToday: userData?.studyTimeToday || 45,
          rank: 'Emergency Expert'
        }
      }
    };
  }

  getSimulatedTests() {
    return {
      success: true,
      data: {
        tests: [
          {
            id: 1,
            category: "preparedness",
            subject: "Emergency Preparedness",
            title: "🎒 Ultimate Emergency Kit Challenge",
            description: "Master the art of emergency preparedness with interactive simulations",
            duration: 40,
            difficulty: "Beginner",
            isActive: true,
            xpReward: 350,
            maxPoints: 200,
            questions: 10,
            maxAttempts: 3,
            attempts: 0,
            bestScore: 0,
            canAttempt: true,
            passingScore: 75,
            status: 'not-attempted'
          },
          {
            id: 2,
            category: "natural-disasters",
            subject: "Natural Disaster Response",
            title: "🌊 Advanced Tsunami & Earthquake Simulator",
            description: "Experience realistic disaster scenarios with branching storylines",
            duration: 40,
            difficulty: "Intermediate",
            isActive: true,
            xpReward: 500,
            maxPoints: 300,
            questions: 10,
            maxAttempts: 3,
            attempts: 1,
            bestScore: 85,
            canAttempt: true,
            passingScore: 80,
            status: 'good'
          },
          {
            id: 3,
            category: "fire-safety",
            subject: "Fire Safety & Evacuation",
            title: "🔥 Fire Response Master Training",
            description: "Comprehensive fire safety training with building evacuation simulations",
            duration: 40,
            difficulty: "Intermediate",
            isActive: true,
            xpReward: 450,
            maxPoints: 250,
            questions: 10,
            maxAttempts: 3,
            attempts: 0,
            bestScore: 0,
            canAttempt: true,
            passingScore: 75,
            status: 'not-attempted'
          },
          {
            id: 4,
            category: "medical-emergency",
            subject: "First Aid & Medical Response",
            title: "🏥 Advanced First Aid Hero Quest",
            description: "Hands-on virtual medical emergency training with assessments",
            duration: 40,
            difficulty: "Advanced",
            isActive: true,
            xpReward: 600,
            maxPoints: 350,
            questions: 10,
            maxAttempts: 3,
            attempts: 2,
            bestScore: 92,
            canAttempt: true,
            passingScore: 85,
            status: 'excellent'
          }
        ],
        totalTests: 4,
        availableCount: 4,
        categories: ["preparedness", "natural-disasters", "fire-safety", "medical-emergency"]
      }
    };
  }

  getSimulatedResults() {
    return {
      success: true,
      data: {
        results: [
          {
            id: 1,
            test: {
              id: 4,
              title: "Advanced First Aid Hero Quest"
            },
            percentage: 92,
            score: 92,
            maxScore: 100,
            xpEarned: 600,
            status: 'excellent',
            completedAt: new Date(Date.now() - 86400000),
            timeSpent: 2400,
            bonusType: 'excellent'
          },
          {
            id: 2,
            test: {
              id: 2,
              title: "Advanced Tsunami & Earthquake Simulator"
            },
            percentage: 85,
            score: 85,
            maxScore: 100,
            xpEarned: 500,
            status: 'good',
            completedAt: new Date(Date.now() - 172800000),
            timeSpent: 2280,
            bonusType: null
          },
          {
            id: 3,
            test: {
              id: 1,
              title: "Ultimate Emergency Kit Challenge"
            },
            percentage: 78,
            score: 78,
            maxScore: 100,
            xpEarned: 350,
            status: 'good',
            completedAt: new Date(Date.now() - 259200000),
            timeSpent: 2100,
            bonusType: null
          }
        ],
        totalResults: 3,
        averageScore: 85,
        totalXPEarned: 1450
      }
    };
  }

  // ===============================
  // STUDENT API METHODS
  // ===============================

  async getStudentDashboard() {
    return this.getSimulatedDashboard();
  }

  async getAvailableTests() {
    return this.getSimulatedTests();
  }

  async startTest(testId) {
    return this.getSimulatedTestStart(testId);
  }

  async submitTest(testId, answers, startTime, timeSpent) {
    return this.getSimulatedTestSubmit({
      body: JSON.stringify({ testId, answers, startTime, timeSpent })
    });
  }

  async getTestResults() {
    return this.getSimulatedResults();
  }

  // Authentication methods
  async login(email, password) {
    const validUsers = {
      'john.student@test.com': { role: 'student', password: 'student123', name: 'John Student' },
      'sarah.teacher@test.com': { role: 'teacher', password: 'teacher123', name: 'Sarah Teacher' },
      'admin@test.com': { role: 'government', password: 'admin123', name: 'Admin User' },
      'parent@test.com': { role: 'parent', password: 'parent123', name: 'Parent User' },
    };

    await new Promise(resolve => setTimeout(resolve, 800));
    const user = validUsers[email.toLowerCase()];
    
    if (!user || user.password !== password) {
      throw new Error('Invalid email or password');
    }

    const token = `token-${Date.now()}`;
    localStorage.setItem('authToken', token);
    localStorage.setItem('userRole', user.role);
    localStorage.setItem('userName', user.name);
    localStorage.setItem('userEmail', email);

    return {
      success: true,
      message: 'Login successful!',
      token,
      data: {
        user: {
          name: user.name,
          email,
          role: user.role
        }
      }
    };
  }

  // Add this to your existing api.js after the existing methods

// Enhanced API methods for gamification
async getStudentModules() {
  try {
    // Try to get real data first
    return await this.apiCall('/student/modules');
  } catch (error) {
    // Return enhanced simulated data
    return {
      success: true,
      data: {
        modules: [
          {
            id: 1,
            title: "🎒 Emergency Preparedness Fundamentals",
            description: "Master the basics of disaster preparedness and emergency planning",
            progress: 75,
            totalLessons: 12,
            completedLessons: 9,
            duration: "2.5 hours",
            difficulty: "Beginner",
            category: "fundamentals",
            isUnlocked: true,
            xpReward: 250,
            lessons: [
              {
                id: 1,
                title: "Building Your Emergency Kit",
                duration: "15 min",
                completed: true,
                type: "video",
                xpReward: 25,
                link: "https://www.youtube.com/embed/DTqIula_ReU"
              },
              {
                id: 2,
                title: "Family Communication Plans",
                duration: "20 min",
                completed: true,
                type: "interactive",
                xpReward: 30
              },
              {
                id: 3,
                title: "Emergency Kit Quiz",
                duration: "10 min",
                completed: false,
                type: "quiz",
                xpReward: 50
              }
            ]
          },
          {
            id: 2,
            title: "🌊 Natural Disaster Response",
            description: "Learn how to respond to earthquakes, floods, hurricanes, and more",
            progress: 45,
            totalLessons: 15,
            completedLessons: 7,
            duration: "3.2 hours",
            difficulty: "Intermediate",
            category: "natural-disasters",
            isUnlocked: true,
            xpReward: 350,
            lessons: [
              {
                id: 1,
                title: "Earthquake Safety Procedures",
                duration: "18 min",
                completed: true,
                type: "simulation",
                xpReward: 40
              }
            ]
          }
        ],
        totalModules: 4,
        completedModules: 1,
        totalProgress: 60,
        certificates: [],
        achievements: []
      }
    };
  }
}

// Save progress method
async saveProgress(data) {
  try {
    return await this.apiCall('/student/progress', {
      method: 'POST',
      body: JSON.stringify(data)
    });
  } catch (error) {
    // Save to localStorage as fallback
    const progressKey = 'ALN_PROGRESS_' + (localStorage.getItem('userEmail') || 'default');
    localStorage.setItem(progressKey, JSON.stringify(data));
    return { success: true, message: 'Progress saved locally' };
  }
}


  logout() {
    localStorage.removeItem('authToken');
    localStorage.removeItem('userRole'); 
    localStorage.removeItem('userName');
    localStorage.removeItem('userEmail');
    window.location.href = '/';
  }

  isLoggedIn() {
    return !!this.getAuthToken();
  }

  getCurrentUser() {
    return {
      name: localStorage.getItem('userName'),
      email: localStorage.getItem('userEmail'),
      role: localStorage.getItem('userRole')
    };
  }
}

const apiService = new ApiService();
export default apiService;
