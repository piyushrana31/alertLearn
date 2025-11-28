import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card"
import { Button } from "../components/ui/button"
import { FileText, CheckCircle, AlertCircle, MessageCircle, Eye, Clock, Building } from "lucide-react"

function CurriculumReview() {
  const [acknowledgement, setAcknowledgement] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState(null) // 'success', 'error', or null
  const [acknowledgedSuggestions, setAcknowledgedSuggestions] = useState([])
  const [selectedSuggestion, setSelectedSuggestion] = useState(null)

  // Mock data for government suggestions - in real app, this would come from API
  const [governmentSuggestions] = useState([
    {
      id: 1,
      message: "We recommend adding more practical workshops in the Mathematics curriculum to help students understand real-world applications of algebraic concepts. This should include hands-on problem-solving sessions and industry-relevant case studies.",
      timestamp: "2025-01-20 14:30",
      department: "Department of Education",
      priority: "high",
      status: "pending",
      category: "Curriculum Enhancement",
      estimatedImplementation: "3 months"
    },
    {
      id: 2,
      message: "Consider integrating digital literacy modules across all subjects to prepare students for the modern workforce. This includes basic coding, data analysis, and digital communication skills.",
      timestamp: "2025-01-18 10:15",
      department: "Ministry of Skill Development",
      priority: "medium",
      status: "pending",
      category: "Technology Integration",
      estimatedImplementation: "6 months"
    },
    {
      id: 3,
      message: "Environmental science concepts should be incorporated into the Science curriculum following the new National Education Policy guidelines. Focus on climate change, sustainability, and green technology.",
      timestamp: "2025-01-15 16:45",
      department: "Department of Environment",
      priority: "high",
      status: "acknowledged",
      category: "Policy Compliance",
      estimatedImplementation: "4 months",
      acknowledgedDate: "2025-01-16",
      acknowledgedBy: "Academic Council"
    },
    {
      id: 4,
      message: "Introduce mental health and wellness programs as part of the student development curriculum. This includes stress management, emotional intelligence, and counseling awareness.",
      timestamp: "2025-01-12 09:20",
      department: "Ministry of Health & Family Welfare",
      priority: "medium",
      status: "pending",
      category: "Student Wellbeing",
      estimatedImplementation: "2 months"
    }
  ])

  const handleAcknowledgement = async (suggestionId) => {
    if (!acknowledgement.trim()) {
      setSubmitStatus('error')
      setTimeout(() => setSubmitStatus(null), 3000)
      return
    }

    setIsSubmitting(true)
    
    // Simulate API call
    setTimeout(() => {
      const suggestion = governmentSuggestions.find(s => s.id === suggestionId)
      const newAcknowledgement = {
        id: Date.now(),
        suggestionId: suggestionId,
        suggestion: suggestion,
        response: acknowledgement,
        timestamp: new Date().toLocaleString(),
        status: 'acknowledged',
        acknowledgedBy: 'Educational Institution Admin'
      }
      
      // Log to console as requested
      console.log('Curriculum Suggestion Acknowledged:', {
        suggestionId: suggestion.id,
        department: suggestion.department,
        category: suggestion.category,
        originalMessage: suggestion.message,
        institutionResponse: acknowledgement,
        acknowledgedAt: newAcknowledgement.timestamp,
        acknowledgedBy: newAcknowledgement.acknowledgedBy,
        estimatedImplementation: suggestion.estimatedImplementation
      })
      
      // Add to acknowledged suggestions list
      setAcknowledgedSuggestions(prev => [newAcknowledgement, ...prev])
      
      // Clear form and show success
      setAcknowledgement("")
      setSubmitStatus('success')
      setIsSubmitting(false)
      setSelectedSuggestion(null)
      
      // Clear status message after 3 seconds
      setTimeout(() => setSubmitStatus(null), 3000)
    }, 1000)
  }

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high':
        return 'border-red-400 bg-red-50'
      case 'medium':
        return 'border-yellow-400 bg-yellow-50'
      default:
        return 'border-blue-400 bg-blue-50'
    }
  }

  const getPriorityText = (priority) => {
    switch (priority) {
      case 'high':
        return 'High Priority'
      case 'medium':
        return 'Medium Priority'
      default:
        return 'Low Priority'
    }
  }

  const getCategoryColor = (category) => {
    switch (category) {
      case 'Curriculum Enhancement':
        return 'bg-purple-100 text-purple-700'
      case 'Technology Integration':
        return 'bg-blue-100 text-blue-700'
      case 'Policy Compliance':
        return 'bg-green-100 text-green-700'
      case 'Student Wellbeing':
        return 'bg-pink-100 text-pink-700'
      default:
        return 'bg-gray-100 text-gray-700'
    }
  }

  return (
    <div className="space-y-6 animate-slide-in-up">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 border border-purple-200/50 shadow-lg">
        <div className="flex items-center space-x-4">
          <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-indigo-600 rounded-lg flex items-center justify-center">
            <FileText className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">
              Curriculum Review Requests
            </h1>
            <p className="text-gray-600 mt-1">Review and acknowledge curriculum suggestions from government authorities</p>
          </div>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid md:grid-cols-4 gap-4">
        <Card className="bg-red-50 border-red-200">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-red-600">High Priority</p>
                <p className="text-2xl font-bold text-red-700">
                  {governmentSuggestions.filter(s => s.priority === 'high' && s.status === 'pending').length}
                </p>
              </div>
              <AlertCircle className="w-8 h-8 text-red-500" />
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-yellow-50 border-yellow-200">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-yellow-600">Pending Review</p>
                <p className="text-2xl font-bold text-yellow-700">
                  {governmentSuggestions.filter(s => s.status === 'pending').length}
                </p>
              </div>
              <Clock className="w-8 h-8 text-yellow-500" />
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-green-50 border-green-200">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-green-600">Acknowledged</p>
                <p className="text-2xl font-bold text-green-700">
                  {governmentSuggestions.filter(s => s.status === 'acknowledged').length}
                </p>
              </div>
              <CheckCircle className="w-8 h-8 text-green-500" />
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-blue-50 border-blue-200">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-blue-600">Total Requests</p>
                <p className="text-2xl font-bold text-blue-700">{governmentSuggestions.length}</p>
              </div>
              <Building className="w-8 h-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Government Suggestions */}
      <div className="space-y-4">
        {governmentSuggestions.map((suggestion) => (
          <Card key={suggestion.id} className={`bg-white/80 backdrop-blur-sm shadow-lg border-l-4 ${getPriorityColor(suggestion.priority)}`}>
            <CardHeader>
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <CardTitle className="text-lg font-bold text-gray-800 flex items-center space-x-2">
                    <MessageCircle className="w-5 h-5 text-purple-600" />
                    <span>Government Curriculum Suggestion</span>
                  </CardTitle>
                  <CardDescription className="flex items-center space-x-4 mt-2">
                    <span>From: {suggestion.department}</span>
                    <span>•</span>
                    <span>{suggestion.timestamp}</span>
                  </CardDescription>
                </div>
                <div className="flex items-center space-x-2">
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${getCategoryColor(suggestion.category)}`}>
                    {suggestion.category}
                  </span>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                    suggestion.priority === 'high' ? 'bg-red-100 text-red-700' :
                    suggestion.priority === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                    'bg-blue-100 text-blue-700'
                  }`}>
                    {getPriorityText(suggestion.priority)}
                  </span>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                    suggestion.status === 'acknowledged' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'
                  }`}>
                    {suggestion.status === 'acknowledged' ? 'Acknowledged' : 'Pending'}
                  </span>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Message Display */}
              <div className="p-4 bg-gray-50 rounded-lg border">
                <div className="flex items-start space-x-3">
                  <Eye className="w-5 h-5 text-purple-600 mt-1" />
                  <div className="flex-1">
                    <h4 className="font-medium text-gray-800 mb-2">Suggestion Details:</h4>
                    <p className="text-gray-700 leading-relaxed">{suggestion.message}</p>
                    <div className="mt-3 flex items-center space-x-4 text-sm text-gray-600">
                      <div className="flex items-center space-x-1">
                        <Clock className="w-3 h-3" />
                        <span>Est. Implementation: {suggestion.estimatedImplementation}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Acknowledgement Section */}
              {suggestion.status === 'pending' && (
                <div className="space-y-3">
                  <div>
                    <label htmlFor={`acknowledgement-${suggestion.id}`} className="block text-sm font-medium text-gray-700 mb-2">
                      Your Acknowledgement Response:
                    </label>
                    <textarea
                      id={`acknowledgement-${suggestion.id}`}
                      rows={4}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none transition-all duration-200"
                      placeholder="Please provide your response or acknowledgement to this curriculum suggestion..."
                      value={selectedSuggestion === suggestion.id ? acknowledgement : ""}
                      onChange={(e) => {
                        setAcknowledgement(e.target.value)
                        setSelectedSuggestion(suggestion.id)
                      }}
                      disabled={isSubmitting}
                    />
                  </div>

                  {/* Status Messages */}
                  {submitStatus === 'success' && selectedSuggestion === suggestion.id && (
                    <div className="flex items-center space-x-2 p-3 bg-green-50 border border-green-200 rounded-lg">
                      <CheckCircle className="w-5 h-5 text-green-600" />
                      <span className="text-green-700">Acknowledgement submitted successfully!</span>
                    </div>
                  )}

                  {submitStatus === 'error' && selectedSuggestion === suggestion.id && (
                    <div className="flex items-center space-x-2 p-3 bg-red-50 border border-red-200 rounded-lg">
                      <AlertCircle className="w-5 h-5 text-red-600" />
                      <span className="text-red-700">Please enter an acknowledgement response.</span>
                    </div>
                  )}

                  <Button
                    onClick={() => handleAcknowledgement(suggestion.id)}
                    disabled={isSubmitting || selectedSuggestion !== suggestion.id || !acknowledgement.trim()}
                    className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white font-semibold py-3 text-lg transition-all duration-300 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting && selectedSuggestion === suggestion.id ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                        Submitting...
                      </>
                    ) : (
                      <>
                        <CheckCircle className="w-5 h-5 mr-2" />
                        Send Acknowledgement
                      </>
                    )}
                  </Button>
                </div>
              )}

              {/* Already Acknowledged */}
              {suggestion.status === 'acknowledged' && (
                <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                  <div className="flex items-start space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
                    <div>
                      <span className="text-green-700 font-medium">This suggestion has been acknowledged</span>
                      {suggestion.acknowledgedDate && (
                        <p className="text-sm text-green-600 mt-1">
                          Acknowledged on {suggestion.acknowledgedDate} by {suggestion.acknowledgedBy}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Recent Acknowledgements */}
      {acknowledgedSuggestions.length > 0 && (
        <Card className="bg-white/80 backdrop-blur-sm border-purple-200/50 shadow-lg">
          <CardHeader>
            <CardTitle className="text-lg font-bold text-gray-800 flex items-center space-x-2">
              <CheckCircle className="w-5 h-5 text-green-600" />
              <span>Recent Acknowledgements</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3 max-h-64 overflow-y-auto">
              {acknowledgedSuggestions.map((ack) => (
                <div key={ack.id} className="p-3 bg-gray-50 rounded-lg border border-gray-200">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-medium text-gray-800">{ack.suggestion.category}</h4>
                    <span className="text-xs text-gray-500">{ack.timestamp}</span>
                  </div>
                  <p className="text-sm text-gray-700 line-clamp-2">{ack.response}</p>
                  <div className="flex justify-between items-center mt-2">
                    <span className="text-xs text-gray-500">From: {ack.suggestion.department}</span>
                    <span className="px-2 py-1 bg-green-100 text-green-700 text-xs rounded-full">
                      Acknowledged
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Empty State */}
      {governmentSuggestions.filter(s => s.status === 'pending').length === 0 && (
        <Card className="bg-gradient-to-br from-purple-50 to-indigo-50 border-purple-200/50 shadow-lg">
          <CardContent className="p-8 text-center">
            <CheckCircle className="w-16 h-16 mx-auto text-purple-400 mb-4" />
            <h3 className="text-xl font-semibold text-gray-800 mb-2">All Caught Up!</h3>
            <p className="text-gray-600 max-w-md mx-auto">
              You have reviewed and acknowledged all pending curriculum suggestions from government authorities.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}

export default CurriculumReview