import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card"
import { Button } from "../components/ui/button"
import { FileText, Send, CheckCircle, AlertCircle } from "lucide-react"

function CurriculumReview() {
  const [suggestion, setSuggestion] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState(null) // 'success', 'error', or null
  const [submittedSuggestions, setSubmittedSuggestions] = useState([])

  const handleSubmit = async () => {
    if (!suggestion.trim()) {
      setSubmitStatus('error')
      setTimeout(() => setSubmitStatus(null), 3000)
      return
    }

    setIsSubmitting(true)
    
    // Simulate API call
    setTimeout(() => {
      const newSuggestion = {
        id: Date.now(),
        text: suggestion,
        timestamp: new Date().toLocaleString(),
        status: 'pending'
      }
      
      // Log to console as requested
      console.log('Curriculum Suggestion Submitted:', newSuggestion)
      
      // Add to submitted suggestions list
      setSubmittedSuggestions(prev => [newSuggestion, ...prev])
      
      // Clear form and show success
      setSuggestion("")
      setSubmitStatus('success')
      setIsSubmitting(false)
      
      // Clear status message after 3 seconds
      setTimeout(() => setSubmitStatus(null), 3000)
    }, 1000)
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
              Curriculum Review
            </h1>
            <p className="text-gray-600 mt-1">Share your suggestions to improve the education curriculum</p>
          </div>
        </div>
      </div>

      {/* Suggestion Form */}
      <Card className="bg-white/80 backdrop-blur-sm border-purple-200/50 shadow-lg">
        <CardHeader>
          <CardTitle className="text-xl font-bold text-gray-800">Submit Your Curriculum Suggestion</CardTitle>
          <CardDescription>
            Your feedback helps us create better educational content for students across India
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label htmlFor="suggestion" className="block text-sm font-medium text-gray-700 mb-2">
              Write your suggestion for curriculum improvement:
            </label>
            <textarea
              id="suggestion"
              rows={8}
              className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none transition-all duration-200"
              placeholder="Please describe your suggestion in detail. For example:
- Which subject or topic needs improvement?
- What specific changes would you recommend?
- How would this benefit students?
- Any additional resources or references?"
              value={suggestion}
              onChange={(e) => setSuggestion(e.target.value)}
              disabled={isSubmitting}
            />
            <div className="text-sm text-gray-500 mt-2">
              {suggestion.length} characters
            </div>
          </div>

          {/* Status Messages */}
          {submitStatus === 'success' && (
            <div className="flex items-center space-x-2 p-3 bg-green-50 border border-green-200 rounded-lg">
              <CheckCircle className="w-5 h-5 text-green-600" />
              <span className="text-green-700">Suggestion submitted successfully!</span>
            </div>
          )}

          {submitStatus === 'error' && (
            <div className="flex items-center space-x-2 p-3 bg-red-50 border border-red-200 rounded-lg">
              <AlertCircle className="w-5 h-5 text-red-600" />
              <span className="text-red-700">Please enter a suggestion before submitting.</span>
            </div>
          )}

          <Button
            onClick={handleSubmit}
            disabled={isSubmitting}
            className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white font-semibold py-3 text-lg transition-all duration-300 hover:scale-105"
          >
            {isSubmitting ? (
              <>
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                Submitting...
              </>
            ) : (
              <>
                <Send className="w-5 h-5 mr-2" />
                Send Suggestion
              </>
            )}
          </Button>
        </CardContent>
      </Card>

      {/* Recent Submissions (Optional - for better UX) */}
      {submittedSuggestions.length > 0 && (
        <Card className="bg-white/80 backdrop-blur-sm border-purple-200/50 shadow-lg">
          <CardHeader>
            <CardTitle className="text-lg font-bold text-gray-800">Your Recent Submissions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3 max-h-64 overflow-y-auto">
              {submittedSuggestions.map((sub) => (
                <div key={sub.id} className="p-3 bg-gray-50 rounded-lg border border-gray-200">
                  <p className="text-sm text-gray-700 line-clamp-2">{sub.text}</p>
                  <div className="flex justify-between items-center mt-2">
                    <span className="text-xs text-gray-500">{sub.timestamp}</span>
                    <span className="px-2 py-1 bg-yellow-100 text-yellow-700 text-xs rounded-full">
                      {sub.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}

export default CurriculumReview