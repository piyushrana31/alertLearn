"use client"

import { Sparkles, Menu, X } from "lucide-react"
import { Button } from "../ui/button" 

function TopBar({ sidebarOpen, setSidebarOpen }) {
  return (
    <header className="relative z-20 bg-white/80 backdrop-blur-sm border-b border-purple-200/50 shadow-sm">
      <div className="flex justify-between items-center p-4">
        {/* Left side - Logo and Menu */}
        <div className="flex items-center space-x-4">
          {/* Mobile menu button */}
          <Button variant="ghost" size="sm" className="lg:hidden" onClick={() => setSidebarOpen(!sidebarOpen)}>
            {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </Button>

          {/* Logo */}
          <div className="flex items-center space-x-3 animate-slide-in-left">
            <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-indigo-600 rounded-lg flex items-center justify-center animate-pulse-glow">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">
              AltLearn-Network
            </h1>
          </div>
        </div>

        {/* Right side - User actions */}
        <div className="animate-slide-in-right">
          <Button
            variant="outline"
            className="hover:bg-purple-600 hover:text-white transition-all duration-300 hover:scale-105 bg-transparent border-purple-300"
          >
            Profile
          </Button>
        </div>
      </div>
    </header>
  )
}

export default TopBar
