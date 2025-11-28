"use client"
import { useState, useEffect } from "react"
import { Link, useLocation } from "react-router-dom"
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card"
import { Button } from "../ui/button"
import {
  LayoutDashboard,
  FileText,
  Phone,
  Newspaper,
  ChevronRight,
  Calendar,
  X,
  AlertTriangle,
  Cloud,
  Activity,
  RefreshCw,
  ExternalLink,
  MapPin,
  Clock
} from "lucide-react"

function Sidebar({ sidebarOpen, setSidebarOpen }) {
  const location = useLocation()
  const [newsExpanded, setNewsExpanded] = useState(true)
  const [newsItems, setNewsItems] = useState([])
  const [loading, setLoading] = useState(false)
  const [lastUpdated, setLastUpdated] = useState(null)
  const [error, setError] = useState(null)

  const navigationItems = [
    {
      name: "Dashboard",
      href: "/dashboard3",
      icon: LayoutDashboard,
      description: "View your learning modules",
    },
    {
      name: "Tests",
      href: "/tests3",
      icon: FileText,
      description: "Take tests and view results",
    },
    {
      name: "Contact Us",
      href: "/contact3",
      icon: Phone,
      description: "Get help and support",
    },
  ]

  // Vite environment variables
  const NEWS_API_KEY = import.meta.env.VITE_NEWS_API_KEY
  const NEWSDATA_API_KEY = import.meta.env.VITE_NEWSDATA_API_KEY

  // Debug logs
  console.log('🔑 NewsAPI Key:', NEWS_API_KEY ? `${NEWS_API_KEY.substring(0, 8)}...` : 'MISSING')
  console.log('🔑 NewsData Key:', NEWSDATA_API_KEY ? `${NEWSDATA_API_KEY.substring(0, 8)}...` : 'MISSING')

  // Categorize news based on content
  const categorizeNews = (text) => {
    const lowerText = text.toLowerCase()
    if (lowerText.includes('earthquake') || lowerText.includes('seismic')) return 'Earthquake'
    if (lowerText.includes('flood') || lowerText.includes('heavy rain')) return 'Flood'
    if (lowerText.includes('cyclone') || lowerText.includes('storm')) return 'Cyclone'
    if (lowerText.includes('fire') || lowerText.includes('wildfire')) return 'Fire'
    if (lowerText.includes('preparedness') || lowerText.includes('training')) return 'Preparedness'
    return 'General Alert'
  }

  // Determine priority based on content
  const getPriority = (text) => {
    const lowerText = text.toLowerCase()
    const highPriorityKeywords = ['alert', 'warning', 'emergency', 'urgent', 'severe', 'critical']
    const mediumPriorityKeywords = ['prepare', 'forecast', 'likely', 'possible', 'watch']
    
    if (highPriorityKeywords.some(keyword => lowerText.includes(keyword))) return 'high'
    if (mediumPriorityKeywords.some(keyword => lowerText.includes(keyword))) return 'medium'
    return 'low'
  }

  // Fallback news when APIs fail
  const getFallbackNews = () => [
    {
      id: 'fallback-1',
      title: '🚨 Emergency Preparedness Guidelines Updated',
      summary: 'NDMA releases new guidelines for disaster preparedness in urban areas',
      date: new Date().toLocaleDateString('en-IN'),
      category: 'Preparedness',
      priority: 'high',
      source: 'NDMA',
      url: 'https://ndma.gov.in',
      publishedAt: new Date().toISOString()
    },
    {
      id: 'fallback-2',
      title: '🌊 Monsoon Preparedness Advisory Issued',
      summary: 'Weather department advises coastal states to prepare for heavy rainfall',
      date: new Date().toLocaleDateString('en-IN'),
      category: 'Weather Alert',
      priority: 'medium',
      source: 'IMD',
      url: 'https://mausam.imd.gov.in',
      publishedAt: new Date().toISOString()
    },
    {
      id: 'fallback-3',
      title: '🔥 Fire Safety Awareness Campaign',
      summary: 'Fire department launches awareness campaign for high-rise buildings',
      date: new Date().toLocaleDateString('en-IN'),
      category: 'Fire',
      priority: 'medium',
      source: 'Fire Dept',
      url: 'https://ndma.gov.in',
      publishedAt: new Date().toISOString()
    },
    {
      id: 'fallback-4',
      title: '⚡ Earthquake Drill Scheduled',
      summary: 'Schools and offices to participate in nationwide earthquake preparedness drill',
      date: new Date().toLocaleDateString('en-IN'),
      category: 'Earthquake',
      priority: 'low',
      source: 'NDMA',
      url: 'https://ndma.gov.in',
      publishedAt: new Date().toISOString()
    }
  ]

  // Fetch disaster news
  const fetchDisasterNews = async () => {
    setLoading(true)
    setError(null)

    try {
      console.log('🔄 Fetching disaster news...')
      let articles = []
      
      // Try RSS2JSON (no API key needed)
      try {
        console.log('📡 Trying RSS feeds...')
        const response = await fetch(
          'https://api.rss2json.com/v1/api.json?rss_url=https://feeds.feedburner.com/ndtv/india-news&count=10'
        )
        
        if (response.ok) {
          const data = await response.json()
          console.log('📰 RSS Data received:', data.items?.length || 0, 'items')
          
          if (data.items && data.items.length > 0) {
            // Filter for disaster-related news
            articles = data.items
              .filter(item => {
                const content = (item.title + ' ' + (item.description || '')).toLowerCase()
                return content.includes('disaster') || content.includes('flood') || 
                       content.includes('earthquake') || content.includes('cyclone') || 
                       content.includes('emergency') || content.includes('weather') ||
                       content.includes('rain') || content.includes('storm') ||
                       content.includes('fire') || content.includes('alert')
              })
              .slice(0, 6)
              .map((item, index) => ({
                id: `rss-${index}`,
                title: item.title,
                summary: item.description ? item.description.substring(0, 120) + '...' : 'Click to read more',
                date: new Date(item.pubDate).toLocaleDateString('en-IN'),
                category: categorizeNews(item.title + ' ' + (item.description || '')),
                priority: getPriority(item.title + ' ' + (item.description || '')),
                source: 'NDTV',
                url: item.link,
                publishedAt: item.pubDate
              }))
          }
        }
      } catch (rssError) {
        console.log('📡 RSS failed:', rssError.message)
      }

      // If no disaster news found, use fallback
      if (articles.length === 0) {
        console.log('📋 Using fallback news...')
        articles = getFallbackNews()
      }

      console.log('✅ Final articles:', articles.length)
      setNewsItems(articles)
      setLastUpdated(new Date())
      
    } catch (error) {
      console.error('❌ All news sources failed:', error)
      setError('Unable to fetch latest news. Showing cached content.')
      setNewsItems(getFallbackNews())
    } finally {
      setLoading(false)
    }
  }

  // Load news on component mount
  useEffect(() => {
    fetchDisasterNews()
    // Auto-refresh every 30 minutes
    const interval = setInterval(fetchDisasterNews, 30 * 60 * 1000)
    return () => clearInterval(interval)
  }, [])

  const getPriorityColor = (priority) => {
    switch (priority) {
      case "high":
        return "border-l-red-400 bg-red-50/50"
      case "medium":
        return "border-l-yellow-400 bg-yellow-50/50"
      default:
        return "border-l-blue-400 bg-blue-50/50"
    }
  }

  const getCategoryIcon = (category) => {
    switch (category) {
      case "Earthquake":
        return <Activity className="w-4 h-4 text-red-600" />
      case "Flood":
        return <Cloud className="w-4 h-4 text-blue-600" />
      case "Fire":
        return <AlertTriangle className="w-4 h-4 text-orange-600" />
      case "Preparedness":
        return <FileText className="w-4 h-4 text-green-600" />
      default:
        return <Newspaper className="w-4 h-4 text-gray-600" />
    }
  }

  const handleNewsItemClick = (newsItem) => {
    if (newsItem.url) {
      window.open(newsItem.url, '_blank', 'noopener,noreferrer')
    }
  }

  const handleRefreshNews = () => {
    fetchDisasterNews()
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
              const isActive = location.pathname === item.href
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  onClick={() => setSidebarOpen(false)}
                  className={`
                    flex items-center space-x-3 px-3 py-3 rounded-lg transition-all duration-200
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
          
          {/* Live Disaster News Section */}
          <div className="px-4 pb-6">
            <Card className="bg-white/80 backdrop-blur-sm border-purple-200/50 shadow-sm">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center justify-between text-sm">
                  <div className="flex items-center space-x-2 cursor-pointer" onClick={() => setNewsExpanded(!newsExpanded)}>
                    <div className="flex items-center space-x-2">
                      <Newspaper className="w-4 h-4 text-purple-600" />
                      <span>🚨 Live Disaster Alerts</span>
                    </div>
                    <ChevronRight className={`w-4 h-4 transition-transform ${newsExpanded ? "rotate-90" : ""}`} />
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="p-1 h-6 w-6"
                    onClick={handleRefreshNews}
                    disabled={loading}
                  >
                    <RefreshCw className={`w-3 h-3 ${loading ? 'animate-spin' : ''}`} />
                  </Button>
                </CardTitle>
                {lastUpdated && (
                  <div className="flex items-center space-x-1 text-xs text-gray-500">
                    <Clock className="w-3 h-3" />
                    <span>Updated: {lastUpdated.toLocaleTimeString('en-IN', { hour12: true })}</span>
                  </div>
                )}
              </CardHeader>
              
              {newsExpanded && (
                <CardContent className="pt-0 space-y-3 max-h-80 overflow-y-auto">
                  {loading ? (
                    <div className="flex items-center justify-center py-4">
                      <RefreshCw className="w-6 h-6 animate-spin text-purple-600" />
                      <span className="ml-2 text-sm text-gray-600">Loading latest alerts...</span>
                    </div>
                  ) : error ? (
                    <div className="p-3 rounded-lg bg-yellow-50 border border-yellow-200">
                      <div className="flex items-center space-x-2">
                        <AlertTriangle className="w-4 h-4 text-yellow-600" />
                        <span className="text-sm text-yellow-800">{error}</span>
                      </div>
                    </div>
                  ) : (
                    newsItems.map((news) => (
                      <div
                        key={news.id}
                        className={`p-3 rounded-lg border-l-4 hover:shadow-sm transition-all duration-200 cursor-pointer ${getPriorityColor(news.priority)}`}
                        onClick={() => handleNewsItemClick(news)}
                      >
                        <div className="flex items-start space-x-2 mb-2">
                          {getCategoryIcon(news.category)}
                          <div className="flex-1 min-w-0">
                            <h4 className="font-medium text-gray-800 text-sm leading-tight line-clamp-2">
                              {news.title}
                            </h4>
                            <p className="text-xs text-gray-600 mt-1 line-clamp-2">{news.summary}</p>
                          </div>
                          {news.url && (
                            <ExternalLink className="w-3 h-3 text-gray-400 flex-shrink-0" />
                          )}
                        </div>
                        <div className="flex items-center justify-between text-xs text-gray-500">
                          <span className="bg-white/70 px-2 py-1 rounded-full">{news.category}</span>
                          <div className="flex items-center space-x-2">
                            <div className="flex items-center space-x-1">
                              <MapPin className="w-3 h-3" />
                              <span>{news.source}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <Calendar className="w-3 h-3" />
                              <span>{news.date}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                  
                  <div className="flex space-x-2">
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1 hover:bg-purple-50 hover:border-purple-300 bg-transparent"
                      onClick={() => window.open('https://sachet.ndma.gov.in', '_blank')}
                    >
                      <AlertTriangle className="w-3 h-3 mr-1" />
                      NDMA Portal
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1 hover:bg-blue-50 hover:border-blue-300 bg-transparent"
                      onClick={() => window.open('https://mausam.imd.gov.in', '_blank')}
                    >
                      <Cloud className="w-3 h-3 mr-1" />
                      Weather
                    </Button>
                  </div>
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
