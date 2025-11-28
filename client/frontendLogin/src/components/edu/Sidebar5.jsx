import { useState } from "react"
import { Link, useLocation } from "react-router-dom"
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card"
import { Button } from "../ui/button"
import {
  LayoutDashboard,
  FileEdit,
  Phone,
  Radio,
  ChevronRight,
  Send,
  X,
  AlertCircle,
  CheckCircle,
} from "lucide-react"

function Sidebar({ sidebarOpen, setSidebarOpen }) {
  const location = useLocation()
  const [broadcastExpanded, setBroadcastExpanded] = useState(false)
  const [alertMessage, setAlertMessage] = useState("")
  const [isSending, setIsSending] = useState(false)
  const [sendStatus, setSendStatus] = useState(null) // 'success', 'error', or null

  const navigationItems = [
    {
      name: "Dashboard",
      href: "/dashboard5",
      icon: LayoutDashboard,
      description: "View disaster management",
    },
    {
      name: "Curriculum Review Request",
      href: "/curriculum5",
      icon: FileEdit,
      description: "Review government suggestions",
    },
    {
      name: "Contact Us",
      href: "/contact5",
      icon: Phone,
      description: "Get help and support",
    },
  ]

  const handleSendAlert = () => {
    if (!alertMessage.trim()) {
      setSendStatus('error')
      setTimeout(() => setSendStatus(null), 3000)
      return
    }

    setIsSending(true)
    
    // Simulate sending broadcast alert
    setTimeout(() => {
      console.log('Educational Institution Alert Broadcast Sent:', {
        message: alertMessage,
        timestamp: new Date().toISOString(),
        type: 'educational_broadcast',
        institution: 'Educational Institution Dashboard'
      })
      
      setAlertMessage("")
      setSendStatus('success')
      setIsSending(false)
      
      // Clear status after 3 seconds
      setTimeout(() => setSendStatus(null), 3000)
    }, 1000)
  }

  return (
    <>
      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Sidebar */}
      <aside
        className={`
        fixed top-0 left-0 z-50 h-full w-64 bg-white/90 backdrop-blur-sm border-r border-purple-200/50 shadow-xl
        transform transition-transform duration-300 ease-in-out
        lg:translate-x-0 lg:static lg:z-10
        ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
      `}
      >
        <div className="flex flex-col h-full">
          {/* Mobile Close Button */}
          <div className="lg:hidden flex justify-end p-4">
            <Button variant="ghost" size="sm" onClick={() => setSidebarOpen(false)}>
              <X className="w-5 h-5" />
            </Button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-4 py-6 space-y-2">
            <h2 className="text-lg font-semibold text-gray-800 mb-4 px-2">Navigation</h2>

            {navigationItems.map((item) => {
              const isActive =
                location.pathname === item.href || 
                (item.href === "/dashboard5" && location.pathname === "/")

              return (
                <Link
                  key={item.name}
                  to={item.href}
                  onClick={() => setSidebarOpen(false)}
                  className={`
                    flex items-center space-x-3 px-3 py-3 rounded-lg transition-all duration-200 group
                    ${
                      isActive
                        ? "bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-lg"
                        : "text-gray-700 hover:bg-purple-50 hover:text-purple-700"
                    }
                  `}
                >
                  <item.icon className={`w-5 h-5 ${isActive ? "text-white" : "text-purple-600"}`} />
                  <div className="flex-1">
                    <div className="font-medium">{item.name}</div>
                    <div className={`text-xs ${isActive ? "text-purple-100" : "text-gray-500"}`}>
                      {item.description}
                    </div>
                  </div>
                  {isActive && <ChevronRight className="w-4 h-4" />}
                </Link>
              )
            })}
          </nav>

          {/* Alert Broadcasting Section */}
          <div className="px-4 pb-6">
            <Card className="bg-white/80 backdrop-blur-sm border-blue-200/50 shadow-sm">
              <CardHeader 
                className="pb-3 cursor-pointer bg-blue-50/30" 
                onClick={() => setBroadcastExpanded(!broadcastExpanded)}
              >
                <CardTitle className="flex items-center justify-between text-sm">
                  <div className="flex items-center space-x-2">
                    <Radio className="w-4 h-4 text-blue-600 animate-pulse" />
                    <span className="text-blue-700 font-semibold">Alert Broadcasting</span>
                  </div>
                  <ChevronRight 
                    className={`w-4 h-4 transition-transform ${broadcastExpanded ? "rotate-90" : ""}`} 
                  />
                </CardTitle>
              </CardHeader>

              {broadcastExpanded && (
                <CardContent className="pt-0 space-y-3">
                  <div className="space-y-2">
                    <label className="text-xs font-medium text-gray-700">
                      Educational Alert Message
                    </label>
                    <textarea
                      value={alertMessage}
                      onChange={(e) => setAlertMessage(e.target.value)}
                      placeholder="Type your educational alert message here..."
                      className="w-full p-2 text-sm border border-gray-300 rounded-lg resize-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      rows={3}
                      disabled={isSending}
                    />
                  </div>

                  {/* Status Messages */}
                  {sendStatus === 'success' && (
                    <div className="flex items-center space-x-1 p-2 bg-green-50 border border-green-200 rounded text-xs">
                      <CheckCircle className="w-3 h-3 text-green-600" />
                      <span className="text-green-700">Alert broadcast successfully!</span>
                    </div>
                  )}

                  {sendStatus === 'error' && (
                    <div className="flex items-center space-x-1 p-2 bg-red-50 border border-red-200 rounded text-xs">
                      <AlertCircle className="w-3 h-3 text-red-600" />
                      <span className="text-red-700">Please enter a message</span>
                    </div>
                  )}

                  <Button
                    onClick={handleSendAlert}
                    disabled={isSending}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                    size="sm"
                  >
                    {isSending ? (
                      <>
                        <div className="w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="w-3 h-3 mr-2" />
                        Send Alert
                      </>
                    )}
                  </Button>

                  <p className="text-xs text-gray-500 text-center">
                    This will broadcast an educational alert to all registered users
                  </p>
                </CardContent>
              )}
            </Card>
          </div>
        </div>
      </aside>
    </>
  )
}

export default Sidebar