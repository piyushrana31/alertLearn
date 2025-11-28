// TestSelection.jsx - CORRECTED VERSION - Create this new component
"use client"

import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Progress } from "../components/ui/progress";
import { 
  Rocket, Zap, Clock, Star, Trophy, Target, Brain, 
  Shield, Flame, Sparkles, ArrowRight, ArrowLeft 
} from "lucide-react";
import { useTheme } from "../contexts/ThemeContext";
import apiService from "../services/api";

function TestSelection() {
  const [tests, setTests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedTest, setSelectedTest] = useState(null);
  const { darkMode } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();
  
  const { boostMessage, recommendedTests, xpBoost } = location.state || {};

  useEffect(() => {
    loadTests();
  }, []);

  const loadTests = async () => {
    try {
      const response = await apiService.getAvailableTests();
      if (response.success) {
        setTests(response.data.tests);
        // Auto-select first recommended test
        if (recommendedTests?.length > 0) {
          const firstRecommended = response.data.tests.find(t => 
            recommendedTests.some(rt => rt.id === t.id)
          );
          if (firstRecommended) setSelectedTest(firstRecommended);
        }
      }
    } catch (error) {
      console.error('Failed to load tests:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleStartTest = () => {
    if (selectedTest) {
      navigate(`/test/${selectedTest.id}`, {
        state: {
          xpBoost: xpBoost,
          fromPowerUp: true
        }
      });
    }
  };

  const getDifficultyColor = (difficulty) => {
    switch (difficulty.toLowerCase()) {
      case 'beginner': return 'from-green-500 to-emerald-500';
      case 'intermediate': return 'from-yellow-500 to-orange-500';
      case 'advanced': return 'from-red-500 to-pink-500';
      default: return 'from-blue-500 to-purple-500';
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <Rocket className="h-16 w-16 animate-spin mx-auto mb-4 text-purple-600" />
          <p className="text-xl font-bold text-purple-600">Loading Epic Challenges...</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen ${
      darkMode 
        ? 'bg-gradient-to-br from-gray-900 via-purple-900 to-indigo-900' 
        : 'bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100'
    } p-6`}>
      
      {/* Header */}
      <div className="max-w-6xl mx-auto mb-8">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center space-x-4 mb-4">
            <Rocket className="h-12 w-12 text-purple-600 animate-pulse" />
            <h1 className="text-5xl font-black bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Power Up Challenge!
            </h1>
            <Zap className="h-12 w-12 text-yellow-500 animate-bounce" />
          </div>
          {boostMessage && (
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-4">{boostMessage}</p>
          )}
          {xpBoost && (
            <Badge className="bg-gradient-to-r from-yellow-400 to-orange-500 text-black font-bold text-lg px-6 py-2 animate-pulse">
              🚀 XP BOOST ACTIVE! +50% Bonus XP
            </Badge>
          )}
        </div>
      </div>

      <div className="max-w-6xl mx-auto grid lg:grid-cols-3 gap-8">
        
        {/* Test Selection */}
        <div className="lg:col-span-2">
          <h2 className="text-2xl font-bold mb-6 text-gray-800 dark:text-white">
            Choose Your Challenge
          </h2>
          <div className="grid gap-6">
            {tests.map((test) => {
              const isRecommended = recommendedTests?.some(rt => rt.id === test.id);
              const isSelected = selectedTest?.id === test.id;
              
              return (
                <Card
                  key={test.id}
                  className={`cursor-pointer transition-all duration-300 transform hover:scale-102 ${
                    isSelected 
                      ? 'ring-4 ring-purple-500 shadow-2xl' 
                      : 'hover:shadow-xl'
                  } ${
                    isRecommended 
                      ? 'border-yellow-400 bg-gradient-to-r from-yellow-50 to-orange-50 dark:from-yellow-900/20 dark:to-orange-900/20' 
                      : ''
                  }`}
                  onClick={() => setSelectedTest(test)}
                >
                  <CardHeader className="relative">
                    {isRecommended && (
                      <Badge className="absolute top-0 right-0 bg-gradient-to-r from-yellow-400 to-orange-500 text-black font-bold animate-pulse">
                        ⭐ RECOMMENDED
                      </Badge>
                    )}
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="text-xl font-bold mb-2">
                          {test.title}
                        </CardTitle>
                        <CardDescription className="text-base">
                          {test.description}
                        </CardDescription>
                      </div>
                      <div className={`px-4 py-2 rounded-full bg-gradient-to-r ${getDifficultyColor(test.difficulty)} text-white font-bold text-sm`}>
                        {test.difficulty}
                      </div>
                    </div>
                  </CardHeader>
                  
                  <CardContent>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                      <div className="text-center">
                        <Zap className="h-8 w-8 text-yellow-500 mx-auto mb-2" />
                        <p className="text-2xl font-bold text-purple-600">
                          {xpBoost ? Math.floor(test.xpReward * 1.5) : test.xpReward}
                        </p>
                        <p className="text-xs text-gray-500">XP Reward</p>
                      </div>
                      
                      <div className="text-center">
                        <Clock className="h-8 w-8 text-blue-500 mx-auto mb-2" />
                        <p className="text-2xl font-bold text-blue-600">{test.duration}</p>
                        <p className="text-xs text-gray-500">Minutes</p>
                      </div>
                      
                      <div className="text-center">
                        <Target className="h-8 w-8 text-green-500 mx-auto mb-2" />
                        <p className="text-2xl font-bold text-green-600">{test.questions || 20}</p>
                        <p className="text-xs text-gray-500">Questions</p>
                      </div>
                      
                      <div className="text-center">
                        <Trophy className="h-8 w-8 text-orange-500 mx-auto mb-2" />
                        <p className="text-2xl font-bold text-orange-600">{test.passingScore}%</p>
                        <p className="text-xs text-gray-500">To Pass</p>
                      </div>
                    </div>
                    
                    {/* Features */}
                    <div className="flex flex-wrap gap-2">
                      {test.features?.map((feature, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {feature}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Test Details & Start */}
        <div className="lg:col-span-1">
          <div className="sticky top-6">
            {selectedTest ? (
              <Card className="shadow-2xl">
                <CardHeader className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-t-lg">
                  <CardTitle className="flex items-center">
                    <Shield className="h-6 w-6 mr-2" />
                    Ready to Start?
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="space-y-6">
                    <div>
                      <h3 className="font-bold text-xl mb-2">{selectedTest.title}</h3>
                      <p className="text-gray-600 dark:text-gray-400 text-sm">
                        {selectedTest.description}
                      </p>
                    </div>
                    
                    {/* Rewards Preview */}
                    <div className="bg-gradient-to-r from-yellow-100 to-orange-100 dark:from-yellow-900/30 dark:to-orange-900/30 p-4 rounded-xl">
                      <h4 className="font-bold mb-3 text-yellow-800 dark:text-yellow-200">
                        🎁 Potential Rewards
                      </h4>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span>Base XP:</span>
                          <span className="font-bold">+{selectedTest.xpReward}</span>
                        </div>
                        {xpBoost && (
                          <div className="flex justify-between text-orange-600">
                            <span>Boost Bonus:</span>
                            <span className="font-bold">+{Math.floor(selectedTest.xpReward * 0.5)}</span>
                          </div>
                        )}
                        <div className="flex justify-between text-green-600">
                          <span>Perfect Score:</span>
                          <span className="font-bold">+50% Extra</span>
                        </div>
                        <div className="flex justify-between text-blue-600">
                          <span>Speed Bonus:</span>
                          <span className="font-bold">+20% Extra</span>
                        </div>
                        <hr className="my-2" />
                        <div className="flex justify-between font-bold text-lg">
                          <span>Max Possible:</span>
                          <span className="text-purple-600">
                            +{Math.floor(selectedTest.xpReward * (xpBoost ? 2.55 : 1.7))}
                          </span>
                        </div>
                      </div>
                    </div>
                    
                    {/* Start Button */}
                    <Button 
                      onClick={handleStartTest}
                      className="w-full bg-gradient-to-r from-purple-600 via-pink-600 to-red-600 hover:from-purple-700 hover:via-pink-700 hover:to-red-700 text-white font-bold py-4 rounded-xl shadow-lg transform hover:scale-105 transition-all duration-300"
                    >
                      <div className="flex items-center justify-center">
                        <Rocket className="h-6 w-6 mr-2 animate-pulse" />
                        <div>
                          <div className="text-lg">Start Challenge</div>
                          <div className="text-xs opacity-90">Begin Test Now!</div>
                        </div>
                        <ArrowRight className="h-6 w-6 ml-2" />
                      </div>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ) : (
              <Card className="shadow-2xl">
                <CardContent className="p-8 text-center">
                  <Brain className="h-16 w-16 mx-auto mb-4 text-gray-400" />
                  <h3 className="text-xl font-bold mb-2 text-gray-600 dark:text-gray-400">
                    Select a Challenge
                  </h3>
                  <p className="text-gray-500">
                    Choose a test from the left to see details and start your challenge!
                  </p>
                </CardContent>
              </Card>
            )}
            
            {/* Back Button */}
            <Button
              onClick={() => navigate('/dashboard')}
              variant="outline"
              className="w-full mt-4"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Dashboard
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TestSelection;
