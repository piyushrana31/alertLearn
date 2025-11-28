"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card"
import { Button } from "../components/ui/button"
import { 
  MapPin, AlertTriangle, Cloud, Users, Calendar, ChevronDown, 
  GraduationCap, Shield, Activity, Eye, ExternalLink 
} from "lucide-react"
import { indianStates, disasterNewsData, getDisasterStats } from "../eduData/disasterData"

function Dashboard() {
  const [selectedState, setSelectedState] = useState("")
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)
  const [newsLoading, setNewsLoading] = useState(false)

  const handleStateSelect = (state) => {
    setSelectedState(state)
    setIsDropdownOpen(false)
    setNewsLoading(true)
    
    // Simulate API call
    setTimeout(() => {
      console.log(`Fetching disaster news for ${state} from Educational Institution Dashboard`)
      setNewsLoading(false)
    }, 1000)
  }

  const getDisasterIcon = (type) => {
    switch (type) {
      case "flood":
        return <Cloud className="w-5 h-5 text-blue-600" />
      case "earthquake":
        return <AlertTriangle className="w-5 h-5 text-red-600" />
      case "cyclone":
        return <Cloud className="w-5 h-5 text-purple-600" />
      case "drought":
        return <AlertTriangle className="w-5 h-5 text-yellow-600" />
      case "landslide":
        return <AlertTriangle className="w-5 h-5 text-orange-600" />
      default:
        return <AlertTriangle className="w-5 h-5 text-gray-600" />
    }
  }

  const getSeverityColor = (severity) => {
    switch (severity) {
      case "high":
        return "border-red-400 bg-red-50"
      case "medium":
        return "border-yellow-400 bg-yellow-50"
      case "low":
        return "border-green-400 bg-green-50"
      default:
        return "border-gray-400 bg-gray-50"
    }
  }

  const getStatsForSelectedState = () => {
    if (!selectedState) return null
    const stats = getDisasterStats(selectedState)
    return stats
  }

  const stats = getStatsForSelectedState()

  return (
    <div className="space-y-6 animate-slide-in-up">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 border border-purple-200/50 shadow-lg">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">
              Educational Institution Dashboard
            </h1>
            <p className="text-gray-600 mt-2">Monitor natural disasters and ensure student safety across India</p>
          </div>
          <div className="flex items-center space-x-2">
            <GraduationCap className="w-8 h-8 text-purple-600" />
          </div>
        </div>
      </div>

      {/* State Selector */}
      <Card className="bg-white/80 backdrop-blur-sm border-purple-200/50 shadow-lg relative z-50">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <MapPin className="w-5 h-5 text-purple-600" />
            <span>Select Your State</span>
          </CardTitle>
          <CardDescription>Choose a state to view natural disaster-related news and safety alerts</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="relative">
            <button
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="w-full p-3 border border-gray-300 rounded-lg bg-white flex justify-between items-center hover:border-purple-400 transition-colors"
            >
              <span className={selectedState ? "text-gray-900" : "text-gray-500"}>
                {selectedState || "Select a state..."}
              </span>
              <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform ${isDropdownOpen ? "rotate-180" : ""}`} />
            </button>

            {isDropdownOpen && (
              <div className="absolute z-10 w-full mt-2 bg-white border border-gray-200 rounded-lg shadow-xl max-h-64 overflow-y-auto">
                {indianStates.map((state) => (
                  <button
                    key={state}
                    onClick={() => handleStateSelect(state)}
                    className="w-full px-4 py-2 text-left hover:bg-purple-50 hover:text-purple-700 transition-colors"
                  >
                    {state}
                  </button>
                ))}
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Quick Stats for Educational Institutions */}
      {selectedState && stats && (
        <div className="grid md:grid-cols-3 gap-4 animate-slide-in-up">
          <Card className="bg-red-50 border-red-200">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-red-600">High Severity Alerts</p>
                  <p className="text-2xl font-bold text-red-700">{stats.high}</p>
                </div>
                <AlertTriangle className="w-8 h-8 text-red-500" />
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-blue-50 border-blue-200">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-blue-600">People Affected</p>
                  <p className="text-2xl font-bold text-blue-700">{stats.totalAffected.toLocaleString()}</p>
                </div>
                <Users className="w-8 h-8 text-blue-500" />
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-purple-50 border-purple-200">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-purple-600">Active Disasters</p>
                  <p className="text-2xl font-bold text-purple-700">{stats.total}</p>
                </div>
                <Activity className="w-8 h-8 text-purple-500" />
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Disaster News Section */}
      {selectedState && (
        <Card className="bg-white/80 backdrop-blur-sm border-purple-200/50 shadow-lg animate-slide-in-up">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <AlertTriangle className="w-5 h-5 text-red-600" />
              <span>Natural Disaster News - {selectedState}</span>
            </CardTitle>
            <CardDescription>Latest updates for student safety and institutional preparedness</CardDescription>
          </CardHeader>
          <CardContent>
            {newsLoading ? (
              <div className="flex items-center justify-center py-8">
                <div className="w-8 h-8 border-4 border-purple-600 border-t-transparent rounded-full animate-spin"></div>
                <span className="ml-3 text-gray-600">Loading disaster news...</span>
              </div>
            ) : (
              <div className="space-y-4">
                {disasterNewsData[selectedState]?.map((news) => (
                  <div
                    key={news.id}
                    className={`p-4 rounded-lg border-l-4 ${getSeverityColor(news.severity)} hover:shadow-md transition-all duration-200`}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-start space-x-3">
                        {getDisasterIcon(news.type)}
                        <div className="flex-1">
                          <h3 className="font-semibold text-gray-800 text-lg">{news.title}</h3>
                          <p className="text-sm text-gray-600 mt-1">{news.description}</p>
                        </div>
                      </div>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        news.severity === "high" ? "bg-red-100 text-red-700" :
                        news.severity === "medium" ? "bg-yellow-100 text-yellow-700" :
                        "bg-green-100 text-green-700"
                      }`}>
                        {news.severity} severity
                      </span>
                    </div>
                    
                    <div className="flex items-center space-x-6 text-sm text-gray-500 mt-3">
                      <div className="flex items-center space-x-1">
                        <Calendar className="w-3 h-3" />
                        <span>{news.date}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Users className="w-3 h-3" />
                        <span>{news.affectedPeople} affected</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <MapPin className="w-3 h-3" />
                        <span>{news.location}</span>
                      </div>
                    </div>

                    {news.actionRequired && (
                      <div className="mt-3 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                        <div className="flex items-start space-x-2">
                          <Shield className="w-4 h-4 text-yellow-600 mt-0.5" />
                          <div>
                            <h4 className="text-sm font-medium text-yellow-800">Recommended Action for Educational Institutions:</h4>
                            <p className="text-sm text-yellow-700 mt-1">{news.actionRequired}</p>
                          </div>
                        </div>
                      </div>
                    )}

                    <div className="flex justify-end mt-3">
                      <Button variant="outline" size="sm">
                        <ExternalLink className="w-3 h-3 mr-1" />
                        View Details
                      </Button>
                    </div>
                  </div>
                ))}

                {disasterNewsData[selectedState]?.length === 0 && (
                  <div className="text-center py-8 text-gray-500">
                    <Shield className="w-12 h-12 mx-auto mb-2 text-green-400" />
                    <p className="text-lg font-medium text-green-600">All Clear!</p>
                    <p>No active disaster alerts for {selectedState} at this time.</p>
                  </div>
                )}
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Default State - No Selection */}
      {!selectedState && (
        <Card className="bg-white/80 backdrop-blur-sm border-purple-200/50 shadow-lg">
          <CardContent className="text-center py-12">
            <Eye className="w-16 h-16 mx-auto text-purple-400 mb-4" />
            <h3 className="text-xl font-semibold text-gray-800 mb-2">Select a State to Begin</h3>
            <p className="text-gray-600 max-w-md mx-auto">
              Choose your state from the dropdown above to view real-time natural disaster alerts and safety information 
              relevant to your educational institution.
            </p>
            
            <div className="grid md:grid-cols-2 gap-4 mt-6 max-w-md mx-auto text-sm text-gray-600">
              <div className="flex items-center space-x-2">
                <Shield className="w-4 h-4 text-green-600" />
                <span>Safety Protocols</span>
              </div>
              <div className="flex items-center space-x-2">
                <AlertTriangle className="w-4 h-4 text-red-600" />
                <span>Emergency Alerts</span>
              </div>
              <div className="flex items-center space-x-2">
                <Users className="w-4 h-4 text-blue-600" />
                <span>Student Safety</span>
              </div>
              <div className="flex items-center space-x-2">
                <Activity className="w-4 h-4 text-purple-600" />
                <span>Live Updates</span>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}

export default Dashboard
