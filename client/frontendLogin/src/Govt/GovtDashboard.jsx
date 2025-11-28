import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card"
import { Button } from "../components/ui/button"
import { MapPin, AlertTriangle, Cloud, Users, Calendar, ChevronDown } from "lucide-react"
import { indianStates, disasterNewsData } from "../govtData/disasterData"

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
      console.log(`Fetching disaster news for ${state}`)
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

  return (
    <div className="space-y-6 animate-slide-in-up">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 border border-purple-200/50 shadow-lg">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">
              Government Disaster Management Dashboard
            </h1>
            <p className="text-gray-600 mt-2">Monitor and respond to natural disasters across India</p>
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
          <CardDescription>Choose a state to view natural disaster-related news and alerts</CardDescription>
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
              <div className="absolute z-50 w-full mt-2 bg-white border border-gray-200 rounded-lg shadow-xl max-h-64 overflow-y-auto">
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

      {/* Disaster News Section */}
      {selectedState && (
        <Card className="bg-white/80 backdrop-blur-sm border-purple-200/50 shadow-lg animate-slide-in-up ">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <AlertTriangle className="w-5 h-5 text-red-600" />
              <span>Natural Disaster News - {selectedState}</span>
            </CardTitle>
            <CardDescription>Latest updates on natural disasters and emergency situations</CardDescription>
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
                      <div className="mt-3 p-2 bg-white/70 rounded flex items-center space-x-2">
                        <AlertTriangle className="w-4 h-4 text-orange-600" />
                        <span className="text-sm font-medium text-orange-700">Action Required: {news.actionRequired}</span>
                      </div>
                    )}
                  </div>
                ))}

                {!disasterNewsData[selectedState] && (
                  <div className="text-center py-8 text-gray-500">
                    <AlertTriangle className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                    <p>No active disaster alerts for {selectedState}</p>
                    <p className="text-sm mt-2">Continue monitoring for updates</p>
                  </div>
                )}
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Quick Stats */}
      {selectedState && disasterNewsData[selectedState] && (
        <div className="grid md:grid-cols-3 gap-4">
          <Card className="bg-red-50 border-red-200">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-red-600 text-sm font-medium">High Severity Alerts</p>
                  <p className="text-2xl font-bold text-red-700">
                    {disasterNewsData[selectedState]?.filter(n => n.severity === "high").length || 0}
                  </p>
                </div>
                <AlertTriangle className="w-8 h-8 text-red-400" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-yellow-50 border-yellow-200">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-yellow-600 text-sm font-medium">Active Warnings</p>
                  <p className="text-2xl font-bold text-yellow-700">
                    {disasterNewsData[selectedState]?.filter(n => n.severity === "medium").length || 0}
                  </p>
                </div>
                <Cloud className="w-8 h-8 text-yellow-400" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-blue-50 border-blue-200">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-blue-600 text-sm font-medium">Total Affected</p>
                  <p className="text-2xl font-bold text-blue-700">
                    {disasterNewsData[selectedState]?.reduce((acc, n) => {
                      const num = parseInt(n.affectedPeople.replace(/[^0-9]/g, '')) || 0
                      return acc + num
                    }, 0).toLocaleString() || 0}
                  </p>
                </div>
                <Users className="w-8 h-8 text-blue-400" />
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}

export default Dashboard