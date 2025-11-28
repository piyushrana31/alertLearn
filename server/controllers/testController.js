const { Test, TestResult } = require('../models/Test');
const Question = require('../models/Question');
const Student = require('../models/Student');
const Achievement = require('../models/Achievement');

// Get Available Tests
exports.getAvailableTests = async (req, res) => {
  try {
    const userId = req.user.id;
    const student = await Student.findOne({ userId });
    
    if (!student) {
      return res.status(404).json({
        success: false,
        message: 'Student profile not found'
      });
    }
    
    // Get all available tests
    const tests = await Test.find({ status: 'available' })
      .sort({ createdAt: -1 });
    
    // Get student's test attempts
    const testAttempts = await TestResult.find({ studentId: student._id });
    const attemptMap = testAttempts.reduce((acc, attempt) => {
      const testId = attempt.testId.toString();
      if (!acc[testId]) acc[testId] = [];
      acc[testId].push(attempt);
      return acc;
    }, {});
    
    // Format tests with attempt data
    const formattedTests = tests.map(test => {
      const attempts = attemptMap[test._id.toString()] || [];
      const bestAttempt = attempts.length > 0 ? 
        attempts.reduce((best, current) => current.percentage > best.percentage ? current : best) : null;
      
      return {
        id: test._id,
        title: test.title,
        description: test.description,
        subject: test.subject,
        category: test.category,
        difficulty: test.difficulty,
        duration: test.duration,
        questions: test.questions.length,
        xpReward: test.xpReward,
        maxPoints: test.maxPoints,
        features: test.features,
        
        // Attempt data
        attempts: attempts.length,
        maxAttempts: test.maxAttempts,
        canAttempt: attempts.length < test.maxAttempts,
        bestScore: bestAttempt?.percentage || 0,
        lastAttempted: attempts.length > 0 ? attempts[attempts.length - 1].completedAt : null,
        status: bestAttempt?.status || 'not-attempted',
        
        // XP and achievements earned from this test
        totalXPEarned: attempts.reduce((sum, attempt) => sum + attempt.xpEarned, 0)
      };
    });
    
    res.status(200).json({
      success: true,
      data: {
        tests: formattedTests,
        studentLevel: student.level,
        recommendedDifficulty: student.learningProfile.preferredDifficulty
      }
    });
    
  } catch (error) {
    console.error('Get tests error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error getting tests'
    });
  }
};

// Start New Test
exports.startTest = async (req, res) => {
  try {
    const { testId } = req.params;
    const userId = req.user.id;
    
    const student = await Student.findOne({ userId });
    if (!student) {
      return res.status(404).json({
        success: false,
        message: 'Student profile not found'
      });
    }
    
    // Get test
    const test = await Test.findById(testId);
    if (!test) {
      return res.status(404).json({
        success: false,
        message: 'Test not found'
      });
    }
    
    // Check if student can attempt this test
    const previousAttempts = await TestResult.countDocuments({ 
      studentId: student._id, 
      testId: test._id 
    });
    
    if (previousAttempts >= test.maxAttempts) {
      return res.status(400).json({
        success: false,
        message: `Maximum attempts (${test.maxAttempts}) reached for this test`
      });
    }
    
    // Return test questions (without correct answers)
    const questionsForTest = test.questions.map((question, index) => ({
      questionIndex: index,
      question: question.question,
      type: question.type,
      options: question.options,
      points: question.points,
      // Don't send correctAnswer or explanation yet
    }));
    
    res.status(200).json({
      success: true,
      data: {
        test: {
          id: test._id,
          title: test.title,
          description: test.description,
          duration: test.duration,
          maxPoints: test.maxPoints,
          xpReward: test.xpReward,
          difficulty: test.difficulty,
          category: test.category,
          attemptNumber: previousAttempts + 1,
          maxAttempts: test.maxAttempts
        },
        questions: questionsForTest,
        startTime: new Date().toISOString()
      }
    });
    
  } catch (error) {
    console.error('Start test error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error starting test'
    });
  }
};

// Submit Test
// Submit Test - FIXED VERSION
// Submit Test - COMPLETE NaN-SAFE VERSION
exports.submitTest = async (req, res) => {
  try {
    const { testId } = req.params;
    const { answers, startTime, timeSpent } = req.body;
    const userId = req.user.id;
    
    console.log('📝 Submitting test:', { testId, userId, answersLength: answers?.length });
    
    const student = await Student.findOne({ userId });
    const test = await Test.findById(testId);
    
    if (!student) {
      return res.status(404).json({
        success: false,
        message: 'Student profile not found'
      });
    }
    
    if (!test) {
      return res.status(404).json({
        success: false,
        message: 'Test not found'
      });
    }
    
    // Validate inputs
    if (!answers || !Array.isArray(answers)) {
      return res.status(400).json({
        success: false,
        message: 'Answers must be provided as an array'
      });
    }
    
    if (answers.length !== test.questions.length) {
      return res.status(400).json({
        success: false,
        message: `Expected ${test.questions.length} answers, got ${answers.length}`
      });
    }
    
    const timeSpentSafe = parseInt(timeSpent) || 0;
    
    // Calculate score
    let correctAnswers = 0;
    let totalPoints = 0;
    const detailedAnswers = [];
    
    test.questions.forEach((question, index) => {
      const studentAnswer = answers[index];
      const isCorrect = studentAnswer === question.correctAnswer;
      const points = isCorrect ? (question.points || 0) : 0;
      
      if (isCorrect) correctAnswers++;
      totalPoints += points;
      
      detailedAnswers.push({
        questionIndex: index,
        question: question.question,
        selectedAnswer: studentAnswer,
        correctAnswer: question.correctAnswer,
        isCorrect,
        points,
        explanation: question.explanation || 'No explanation provided',
        timeSpent: test.questions.length > 0 ? Math.round(timeSpentSafe / test.questions.length) : 0
      });
    });
    
    const percentage = test.maxPoints > 0 ? Math.round((totalPoints / test.maxPoints) * 100) : 0;
    
    // Determine performance status
    let status = 'needs-improvement';
    if (percentage >= 90) status = 'excellent';
    else if (percentage >= 75) status = 'good';
    else if (percentage >= 60) status = 'average';
    
    // Calculate XP with bonuses
    let baseXP = test.xpReward || 100;
    let bonusMultiplier = 1;
    let bonusType = null;
    
    if (percentage === 100) {
      bonusType = 'perfect';
      bonusMultiplier = 2.0;
    } else if (timeSpentSafe > 0 && timeSpentSafe < (test.duration * 60 * 0.5)) {
      bonusType = 'quick';
      bonusMultiplier = 1.5;
    } else if (student.streakData && student.streakData.current >= 3) {
      bonusType = 'streak';
      bonusMultiplier = 1.2;
    }
    
    const xpEarned = Math.round(baseXP * bonusMultiplier);
    
    // Initialize testStats if not exists
    if (!student.testStats) {
      student.testStats = {
        totalTestsCompleted: 0,
        averageScore: 0,
        totalTestTime: 0,
        perfectScores: 0,
        categoryPerformance: {}
      };
    }
    
    // Update student statistics - NaN SAFE
    const currentCompleted = Number(student.testStats.totalTestsCompleted) || 0;
    const currentAvgScore = Number(student.testStats.averageScore) || 0;
    const currentTotalTime = Number(student.testStats.totalTestTime) || 0;
    const currentPerfectScores = Number(student.testStats.perfectScores) || 0;
    
    student.testStats.totalTestsCompleted = currentCompleted + 1;
    
    // Update average score safely
    const newTestCount = student.testStats.totalTestsCompleted;
    student.testStats.averageScore = newTestCount === 1 ? percentage : ((currentAvgScore * (newTestCount - 1)) + percentage) / newTestCount;
    
    student.testStats.totalTestTime = currentTotalTime + timeSpentSafe;
    
    if (percentage === 100) {
      student.testStats.perfectScores = currentPerfectScores + 1;
    }
    
    // Update category performance - COMPLETELY NaN SAFE
    if (!student.testStats.categoryPerformance) {
      student.testStats.categoryPerformance = {};
    }
    
    const categoryKey = test.category;
    if (!student.testStats.categoryPerformance[categoryKey]) {
      student.testStats.categoryPerformance[categoryKey] = {
        score: 0,
        tests: 0,
        totalTime: 0
      };
    }
    
    const categoryStats = student.testStats.categoryPerformance[categoryKey];
    
    // Get current values safely
    const catCurrentScore = Number(categoryStats.score) || 0;
    const catCurrentTests = Number(categoryStats.tests) || 0;
    const catCurrentTime = Number(categoryStats.totalTime) || 0;
    
    // Update category stats safely
    if (catCurrentTests === 0) {
      // First test in this category
      categoryStats.score = percentage;
      categoryStats.tests = 1;
      categoryStats.totalTime = timeSpentSafe;
    } else {
      // Calculate new average
      const newCatTestCount = catCurrentTests + 1;
      categoryStats.score = ((catCurrentScore * catCurrentTests) + percentage) / newCatTestCount;
      categoryStats.tests = newCatTestCount;
      categoryStats.totalTime = catCurrentTime + timeSpentSafe;
    }
    
    // Final safety check - ensure no NaN values
    categoryStats.score = Number(categoryStats.score) || 0;
    categoryStats.tests = Number(categoryStats.tests) || 0;
    categoryStats.totalTime = Number(categoryStats.totalTime) || 0;
    
    // Award XP and update level
    student.totalXP = (Number(student.totalXP) || 0) + xpEarned;
    
    // Calculate level
    const levelThresholds = [0, 300, 700, 1200, 1800, 2500, 3300, 4200, 5200, 6300];
    let newLevel = 1;
    for (let i = levelThresholds.length - 1; i >= 0; i--) {
      if (student.totalXP >= levelThresholds[i]) {
        newLevel = i + 1;
        break;
      }
    }
    student.level = newLevel;
    
    // Update rank
    if (student.level >= 8) student.rank = 'Expert';
    else if (student.level >= 6) student.rank = 'Proficient';  
    else if (student.level >= 4) student.rank = 'Learning';
    else student.rank = 'Beginner';
    
    // Update streak safely
    if (!student.streakData) {
      student.streakData = { current: 1, longest: 1, lastActivity: new Date() };
      student.currentStreak = 1;
      student.longestStreak = 1;
    }
    
    // Save student progress
    await student.save();
    
    // Get attempt number
    const attemptNumber = await TestResult.countDocuments({ 
      studentId: student._id, 
      testId: test._id 
    }) + 1;
    
    // Create test result record
    const testResult = await TestResult.create({
      studentId: student._id,
      testId: test._id,
      score: totalPoints,
      maxScore: test.maxPoints,
      percentage,
      timeSpent: timeSpentSafe,
      answers: detailedAnswers,
      xpEarned,
      status,
      attemptNumber
    });
    
    console.log('✅ Test submitted successfully:', { 
      percentage, 
      xpEarned, 
      newLevel: student.level,
      totalXP: student.totalXP 
    });
    
    res.status(200).json({
      success: true,
      data: {
        result: {
          id: testResult._id,
          score: totalPoints,
          maxScore: test.maxPoints,
          percentage,
          status,
          timeSpent: timeSpentSafe,
          xpEarned,
          bonusType,
          correctAnswers,
          totalQuestions: test.questions.length,
          averageTimePerQuestion: test.questions.length > 0 ? Math.round(timeSpentSafe / test.questions.length) : 0,
          newLevel: student.level,
          totalXP: student.totalXP,
          currentStreak: student.streakData?.current || 0,
          newAchievements: [], // Simplified to avoid errors
          answers: detailedAnswers
        }
      }
    });
    
  } catch (error) {
    console.error('❌ Submit test error:', error);
    console.error('Error stack:', error.stack);
    res.status(500).json({
      success: false,
      message: 'Server error submitting test',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};


// Get Test Results
exports.getTestResults = async (req, res) => {
  try {
    const userId = req.user.id;
    const { limit = 10, category, status } = req.query;
    
    const student = await Student.findOne({ userId });
    if (!student) {
      return res.status(404).json({
        success: false,
        message: 'Student profile not found'
      });
    }
    
    // Build filter
    let filter = { studentId: student._id };
    if (status) filter.status = status;
    
    // Get test results
    const results = await TestResult.find(filter)
      .populate({
        path: 'testId',
        select: 'title category difficulty subject',
        match: category ? { category } : {}
      })
      .sort({ completedAt: -1 })
      .limit(parseInt(limit));
    
    // Filter out results where test was not found (due to category filter)
    const filteredResults = results.filter(result => result.testId);
    
    const formattedResults = filteredResults.map(result => ({
      id: result._id,
      test: {
        id: result.testId._id,
        title: result.testId.title,
        category: result.testId.category,
        difficulty: result.testId.difficulty,
        subject: result.testId.subject
      },
      score: result.score,
      maxScore: result.maxScore,
      percentage: result.percentage,
      status: result.status,
      xpEarned: result.xpEarned,
      timeSpent: result.timeSpent,
      attemptNumber: result.attemptNumber,
      completedAt: result.completedAt
    }));
    
    res.status(200).json({
      success: true,
      data: {
        results: formattedResults,
        totalResults: filteredResults.length
      }
    });
    
  } catch (error) {
    console.error('Get results error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error getting test results'
    });
  }
};

// Helper function to check and unlock achievements
async function checkAndUnlockAchievements(student) {
  const allAchievements = await Achievement.find({ isActive: true });
  const unlockedIds = student.unlockedAchievements.map(a => a.achievementId);
  const newAchievements = [];
  
  for (const achievement of allAchievements) {
    if (unlockedIds.includes(achievement.achievementId)) continue;
    
    let shouldUnlock = false;
    const req = achievement.requirements;
    
    // Check different achievement types
    if (req.testsCompleted && student.testStats.totalTestsCompleted >= req.testsCompleted) {
      shouldUnlock = true;
    } else if (req.streakDays && student.streakData.longest >= req.streakDays) {
      shouldUnlock = true;
    } else if (req.minimumScore && student.testStats.averageScore >= req.minimumScore) {
      shouldUnlock = true;
    } else if (req.consecutiveTests) {
      // Check if student has X consecutive tests with good scores
      const recentResults = await TestResult.find({ studentId: student._id })
        .sort({ completedAt: -1 })
        .limit(req.consecutiveTests);
      
      if (recentResults.length === req.consecutiveTests && 
          recentResults.every(result => result.percentage >= 75)) {
        shouldUnlock = true;
      }
    }
    
    if (shouldUnlock) {
      // Unlock achievement
      student.unlockedAchievements.push({
        achievementId: achievement.achievementId,
        unlockedAt: new Date(),
        xpEarned: achievement.xpReward
      });
      
      // Award XP
      student.awardXP(achievement.xpReward);
      
      newAchievements.push({
        id: achievement.achievementId,
        name: achievement.name,
        description: achievement.description,
        icon: achievement.icon,
        xpReward: achievement.xpReward
      });
    }
  }
  
  if (newAchievements.length > 0) {
    await student.save();
  }
  
  return newAchievements;
}

module.exports = exports;
