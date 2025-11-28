"use client"

import { useState } from "react"
import { Outlet } from "react-router-dom"
import Sidebar3 from "./Sidebar3"
import { GraduationCap } from "lucide-react"

function Layout3() {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <Sidebar3 sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Topbar */}
        <header className="h-16 bg-white/80 backdrop-blur-sm border-b border-purple-200/50 shadow-sm flex items-center justify-between px-6">
          <div className="flex items-center space-x-2">
            <GraduationCap className="w-6 h-6 text-purple-600" />
            <h1 className="font-bold text-lg text-gray-800">Team AlertLearn</h1>
          </div>

          {/* Mobile menu button */}
          <button
            className="lg:hidden p-2 rounded-md text-purple-600 hover:bg-purple-100"
            onClick={() => setSidebarOpen(true)}
          >
            ☰
          </button>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default Layout3
