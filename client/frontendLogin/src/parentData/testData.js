// Tests Page Configuration
// Customize all test content, results, and UI text here
export const testsPageConfig = {
  // Page Header Configuration
  header: {
    title: "🎯 Disaster Preparedness Challenge",
    subtitle: "Level up your safety knowledge through engaging quizzes and simulations",
  },
  // Take Test Card Configuration
  takeTestCard: {
    title: "🚀 Start Adventure",
    description: "Begin your journey to become a disaster preparedness expert",
    icon: "FileText",
  },
  // See Results Card Configuration
  seeResultsCard: {
    title: "📊 Track Progress",
    description: "Monitor your improvement and unlock achievements",
    icon: "TrendingUp",
  },
  // Button Text Configuration
  buttons: {
    startTest: "Begin Challenge",
    notAvailable: "Locked",
    viewResults: "View Detailed Analysis",
    retakeTest: "Try Again",
    continueTest: "Continue Journey",
  },
  // Status Labels
  statusLabels: {
    available: "Ready",
    locked: "Locked",
    excellent: "Expert Level",
    good: "Proficient",
    needsImprovement: "Keep Learning",
  },
}

// Game Configuration
export const gameConfig = {
  xpPerQuestion: 10,
  bonusMultipliers: {
    perfect: 2.0,
    quick: 1.5,
    streak: 1.2,
  },
  levelThresholds: [0, 300, 700, 1200, 1800, 2500, 3300, 4200, 5200, 6300],
}

// Streak Configuration
export const streakConfig = {
  dailyBonus: 50,
  weeklyBonus: 200,
  monthlyBonus: 1000,
}

// Achievements System
export const achievements = [
  {
    id: "first-test",
    name: "First Steps",
    description: "Complete your first test",
    icon: "🎯",
    xpReward: 100,
  },
  {
    id: "streak-master",
    name: "Streak Master",
    description: "Maintain a 7-day streak",
    icon: "🔥",
    xpReward: 500,
  },
  {
    id: "quick-responder",
    name: "Quick Responder",
    description: "Answer 10 questions in under 30 seconds each",
    icon: "⚡",
    xpReward: 300,
  },
  {
    id: "preparedness-expert",
    name: "Preparedness Expert",
    description: "Score 90%+ on 5 consecutive tests",
    icon: "🏆",
    xpReward: 1000,
  },
  {
    id: "knowledge-seeker",
    name: "Knowledge Seeker",
    description: "Complete all beginner level tests",
    icon: "📚",
    xpReward: 250,
  },
  {
    id: "disaster-guardian",
    name: "Disaster Guardian",
    description: "Master all test categories",
    icon: "🛡️",
    xpReward: 2000,
  },
  {
    id: "perfect-score",
    name: "Perfect Score",
    description: "Achieve 100% on any test",
    icon: "⭐",
    xpReward: 400,
  },
  {
    id: "time-warrior",
    name: "Time Warrior",
    description: "Complete a test in record time",
    icon: "⏰",
    xpReward: 300,
  },
]

// Enhanced Upcoming Tests Data with Gamification
export const upcomingTests = [
  {
    id: 1,
    category: "preparedness",
    subject: "Preparedness Basics",
    title: "🎒 Emergency Kit Challenge",
    description: "Interactive simulation on building the perfect emergency kit",
    duration: "15 minutes",
    questions: 12,
    difficulty: "Beginner",
    dueDate: "2025-10-05",
    status: "available",
    xpReward: 150,
    maxPoints: 120,
    features: ["Interactive", "Drag & Drop", "Real-time Feedback"],
    estimatedTime: "12-18 minutes",
    attempts: 0,
    maxAttempts: 3,
    progress: 0,
  },
  {
    id: 2,
    category: "natural-disasters",
    subject: "Natural Disasters",
    title: "🌊 Tsunami Response Simulator",
    description: "Scenario-based test with branching storylines",
    duration: "25 minutes",
    questions: 18,
    difficulty: "Intermediate",
    dueDate: "2025-10-12",
    status: "available",
    xpReward: 300,
    maxPoints: 225,
    features: ["Branching Scenarios", "Video Content", "Timed Challenges"],
    estimatedTime: "20-30 minutes",
    attempts: 0,
    maxAttempts: 2,
    progress: 0,
  },
  {
    id: 3,
    category: "man-made",
    subject: "Man-Made Disasters",
    title: "🔥 Fire Evacuation Master",
    description: "Multi-path decision game with consequences",
    duration: "20 minutes",
    questions: 15,
    difficulty: "Intermediate",
    dueDate: "2025-10-19",
    status: "locked",
    xpReward: 250,
    maxPoints: 188,
    features: ["Decision Trees", "3D Simulations", "Group Challenges"],
    estimatedTime: "18-25 minutes",
    attempts: 0,
    maxAttempts: 2,
    progress: 0,
  },
  {
    id: 4,
    category: "recovery",
    subject: "Recovery & Aid",
    title: "🏥 First Aid Hero Quest",
    description: "Hands-on virtual first aid training",
    duration: "30 minutes",
    questions: 20,
    difficulty: "Advanced",
    dueDate: "2025-10-26",
    status: "locked",
    xpReward: 400,
    maxPoints: 300,
    features: ["VR Compatible", "Step-by-step Guide", "Peer Review"],
    estimatedTime: "25-35 minutes",
    attempts: 0,
    maxAttempts: 1,
    progress: 0,
  },
  {
    id: 5,
    category: "preparedness",
    subject: "Advanced Preparedness",
    title: "🏠 Home Safety Inspector",
    description: "Virtual walkthrough of disaster-proofing your home",
    duration: "35 minutes",
    questions: 25,
    difficulty: "Advanced",
    dueDate: "2025-11-02",
    status: "locked",
    xpReward: 500,
    maxPoints: 375,
    features: ["360° Views", "AR Integration", "Customizable Scenarios"],
    estimatedTime: "30-40 minutes",
    attempts: 0,
    maxAttempts: 2,
    progress: 0,
  },
]

// Enhanced Recent Results with Analytics
export const recentResults = [
  {
    id: 1,
    category: "preparedness",
    subject: "Preparedness Basics",
    title: "Emergency Communication Quiz",
    score: 92,
    maxScore: 100,
    percentage: 92,
    completedDate: "2025-09-20",
    duration: "12 minutes",
    status: "excellent",
    xpEarned: 280,
    improvement: 8,
    timeSpent: 720,
    questionsCorrect: 23,
    totalQuestions: 25,
    averageTimePerQuestion: 28.8,
    strongestTopics: ["Communication Plans", "Emergency Contacts"],
    weakestTopics: ["Signal Methods"],
    canRetake: true,
    detailedFeedback: {
      strengths: [
        "Excellent understanding of communication hierarchy",
        "Perfect score on emergency contact management"
      ],
      improvements: [
        "Review signal methods and backup communication",
        "Practice with communication device alternatives"
      ],
      recommendations: [
        "Try the Advanced Communication Challenge",
        "Join the Emergency Communication study group"
      ]
    }
  },
  {
    id: 2,
    category: "natural-disasters",
    subject: "Natural Disasters",
    title: "Flood Response Scenarios",
    score: 78,
    maxScore: 100,
    percentage: 78,
    completedDate: "2025-09-15",
    duration: "22 minutes",
    status: "good",
    xpEarned: 195,
    improvement: 12,
    timeSpent: 1320,
    questionsCorrect: 16,
    totalQuestions: 20,
    averageTimePerQuestion: 66,
    strongestTopics: ["Evacuation Procedures", "Water Safety"],
    weakestTopics: ["Flood Prediction", "Property Protection"],
    canRetake: true,
    detailedFeedback: {
      strengths: [
        "Strong grasp of evacuation timing and routes",
        "Good understanding of water safety principles"
      ],
      improvements: [
        "Study flood prediction warning systems",
        "Learn more about property protection methods"
      ],
      recommendations: [
        "Complete the Weather Patterns module",
        "Practice with the Flood Simulation game"
      ]
    }
  },
  {
    id: 3,
    category: "man-made",
    subject: "Man-Made Disasters",
    title: "Chemical Spill Response",
    score: 95,
    maxScore: 100,
    percentage: 95,
    completedDate: "2025-09-10",
    duration: "18 minutes",
    status: "excellent",
    xpEarned: 380,
    improvement: 5,
    timeSpent: 1080,
    questionsCorrect: 19,
    totalQuestions: 20,
    averageTimePerQuestion: 54,
    strongestTopics: ["Hazmat Identification", "Evacuation Zones", "First Aid"],
    weakestTopics: ["Chemical Classifications"],
    canRetake: false,
    detailedFeedback: {
      strengths: [
        "Exceptional hazmat identification skills",
        "Perfect execution of evacuation procedures",
        "Advanced first aid knowledge"
      ],
      improvements: [
        "Minor gap in chemical classification systems"
      ],
      recommendations: [
        "You're ready for Industrial Safety Advanced!",
        "Consider becoming a peer tutor for this topic"
      ]
    }
  },
]

// Score Color Configuration with Enhanced Gamification
export const scoreConfig = {
  excellent: {
    threshold: 90,
    textColor: "text-green-600",
    bgColor: "bg-green-100",
    progressColor: "bg-gradient-to-r from-green-400 to-green-600",
    rank: "Expert",
    multiplier: 2.0,
  },
  good: {
    threshold: 75,
    textColor: "text-blue-600",
    bgColor: "bg-blue-100",
    progressColor: "bg-gradient-to-r from-blue-400 to-blue-600",
    rank: "Proficient",
    multiplier: 1.5,
  },
  average: {
    threshold: 60,
    textColor: "text-yellow-600",
    bgColor: "bg-yellow-100",
    progressColor: "bg-gradient-to-r from-yellow-400 to-yellow-600",
    rank: "Learning",
    multiplier: 1.2,
  },
  poor: {
    threshold: 0,
    textColor: "text-red-600",
    bgColor: "bg-red-100",
    progressColor: "bg-gradient-to-r from-red-400 to-red-600",
    rank: "Beginner",
    multiplier: 1.0,
  },
}

// Question Types for Interactive Tests
export const questionTypes = {
  multipleChoice: {
    name: "Multiple Choice",
    icon: "☑️",
    xpBase: 10,
  },
  dragDrop: {
    name: "Drag & Drop",
    icon: "🔄",
    xpBase: 15,
  },
  scenario: {
    name: "Scenario-based",
    icon: "🎭",
    xpBase: 25,
  },
  simulation: {
    name: "Interactive Simulation",
    icon: "🎮",
    xpBase: 30,
  },
  media: {
    name: "Video/Audio Response",
    icon: "🎥",
    xpBase: 20,
  },
}

// Leaderboard Sample Data
export const leaderboardData = [
  {
    rank: 1,
    username: "DisasterMaster2024",
    totalXP: 15420,
    level: 28,
    streak: 45,
    badges: 12,
    avatar: "🏆"
  },
  {
    rank: 2,
    username: "SafetyFirst",
    totalXP: 13890,
    level: 26,
    streak: 32,
    badges: 10,
    avatar: "🛡️"
  },
  {
    rank: 3,
    username: "EmergencyExpert",
    totalXP: 12760,
    level: 24,
    streak: 28,
    badges: 9,
    avatar: "🚨"
  }
]
