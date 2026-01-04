import { useState } from 'react';
import { Moon, Sun, Code, BookOpen, Sparkles } from 'lucide-react';
import { Sidebar } from './components/Sidebar';
import { ModuleContent } from './components/ModuleContent';
import { modules } from './data/modules';

export default function App() {
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [selectedModule, setSelectedModule] = useState(0);

  return (
    <div className={isDarkMode ? 'dark' : ''}>
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 dark:from-gray-900 dark:via-purple-900 dark:to-indigo-900 transition-colors duration-300">
        {/* Header */}
        <header className="sticky top-0 z-50 bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg border-b border-purple-200 dark:border-purple-700 shadow-lg">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="bg-gradient-to-br from-purple-500 to-pink-500 p-3 rounded-xl shadow-lg">
                  <Code className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="flex items-center gap-2 text-gray-900 dark:text-white">
                    <Sparkles className="w-5 h-5 text-yellow-400" />
                    HTML Learning for Kids
                  </h1>
                  <p className="text-xs text-gray-600 dark:text-gray-300">Learn HTML the fun way! 🚀</p>
                </div>
              </div>
              
              <button
                onClick={() => setIsDarkMode(!isDarkMode)}
                className="p-3 rounded-xl bg-gradient-to-br from-yellow-400 to-orange-500 hover:from-yellow-500 hover:to-orange-600 text-white shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
              >
                {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <div className="container mx-auto px-4 py-6">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Sidebar */}
            <div className="lg:col-span-1">
              <Sidebar
                modules={modules}
                selectedModule={selectedModule}
                onSelectModule={setSelectedModule}
              />
            </div>

            {/* Content Area */}
            <div className="lg:col-span-3">
              <ModuleContent module={modules[selectedModule]} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
