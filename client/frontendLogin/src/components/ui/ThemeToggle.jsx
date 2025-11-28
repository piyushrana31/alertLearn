import { Sun, Moon } from "lucide-react";
import { useTheme } from "../../contexts/ThemeContext";

function ThemeToggle() {
  const { darkMode, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className={`relative w-14 h-14 flex items-center justify-center rounded-full
                 transition-all duration-500
                 shadow-lg hover:scale-110 hover:shadow-2xl overflow-hidden group
                 ${darkMode 
                   ? 'bg-gradient-to-br from-indigo-700 to-purple-900' 
                   : 'bg-gradient-to-br from-yellow-400 to-orange-500'
                 }`}
    >
      {/* Background Glow */}
      <div className={`absolute inset-0 blur-xl opacity-60 group-hover:opacity-90 transition-all
                      ${darkMode
                        ? 'bg-gradient-to-r from-indigo-600 via-purple-700 to-blue-900'
                        : 'bg-gradient-to-r from-yellow-300 via-orange-400 to-pink-400'
                      }`}>
      </div>

      {/* Icon Container with Flip Animation */}
      <div className="relative z-10 transition-transform duration-700 group-hover:rotate-12">
        <div className={`transition-all duration-500 ${
          darkMode ? 'opacity-100 rotate-0' : 'opacity-0 rotate-180'
        } ${!darkMode ? 'absolute inset-0' : ''}`}>
          <Moon className="w-7 h-7 text-white filter drop-shadow-lg" />
        </div>
        
        <div className={`transition-all duration-500 ${
          !darkMode ? 'opacity-100 rotate-0' : 'opacity-0 -rotate-180'
        } ${darkMode ? 'absolute inset-0' : ''}`}>
          <Sun className="w-7 h-7 text-yellow-100 filter drop-shadow-lg animate-spin-slow" />
        </div>
      </div>

      {/* Click Ripple Effect */}
      <div className="absolute inset-0 rounded-full bg-white opacity-0 group-active:opacity-20 
                     transition-all duration-200 transform group-active:scale-95">
      </div>

      <style jsx>{`
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 8s linear infinite;
        }
      `}</style>
    </button>
  );
}

export default ThemeToggle;