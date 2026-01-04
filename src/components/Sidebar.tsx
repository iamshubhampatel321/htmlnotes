import { BookOpen, CheckCircle } from 'lucide-react';

interface Module {
  id: number;
  title: string;
  emoji: string;
}

interface SidebarProps {
  modules: Module[];
  selectedModule: number;
  onSelectModule: (index: number) => void;
}

export function Sidebar({ modules, selectedModule, onSelectModule }: SidebarProps) {
  return (
    <div className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-lg rounded-2xl shadow-xl border border-purple-200 dark:border-purple-700 p-4 sticky top-24 max-h-[calc(100vh-8rem)] overflow-y-auto">
      <div className="flex items-center gap-2 mb-4 pb-4 border-b border-purple-200 dark:border-purple-700">
        <BookOpen className="w-5 h-5 text-purple-500" />
        <h2 className="text-gray-900 dark:text-white">Modules</h2>
      </div>
      
      <div className="space-y-2">
        {modules.map((module, index) => (
          <button
            key={module.id}
            onClick={() => onSelectModule(index)}
            className={`w-full text-left p-3 rounded-xl transition-all duration-300 ${
              selectedModule === index
                ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg scale-105'
                : 'bg-gray-100 dark:bg-gray-700/50 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
            }`}
          >
            <div className="flex items-center gap-2">
              <span className="text-lg">{module.emoji}</span>
              <span className="text-sm flex-1">{module.title}</span>
              {selectedModule === index && <CheckCircle className="w-4 h-4" />}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
