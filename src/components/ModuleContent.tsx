import { Star, Lightbulb, Code } from 'lucide-react';
import { CodeBlock } from './CodeBlock';

interface Section {
  subtitle: string;
  content: string;
  code?: string;
  tip?: string;
}

interface ModuleData {
  id: number;
  title: string;
  emoji: string;
  description: string;
  sections: Section[];
}

interface ModuleContentProps {
  module: ModuleData;
}

export function ModuleContent({ module }: ModuleContentProps) {
  return (
    <div className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-lg rounded-2xl shadow-xl border border-purple-200 dark:border-purple-700 p-6 md:p-8">
      {/* Module Header */}
      <div className="mb-8 pb-6 border-b border-purple-200 dark:border-purple-700">
        <div className="flex items-center gap-3 mb-3">
          <span className="text-4xl">{module.emoji}</span>
          <h1 className="text-gray-900 dark:text-white">{module.title}</h1>
        </div>
        <p className="text-gray-600 dark:text-gray-300 pl-14">
          {module.description}
        </p>
      </div>

      {/* Sections */}
      <div className="space-y-6">
        {module.sections.map((section, index) => (
          <div key={index} className="space-y-3">
            <h3 className="flex items-center gap-2 text-gray-900 dark:text-white">
              <Star className="w-5 h-5 text-yellow-400" />
              {section.subtitle}
            </h3>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed pl-7">
              {section.content}
            </p>

            {section.code && (
              <div className="pl-7">
                <CodeBlock code={section.code} />
              </div>
            )}

            {section.tip && (
              <div className="pl-7">
                <div className="bg-yellow-50 dark:bg-yellow-900/20 border-l-4 border-yellow-400 p-4 rounded-r-xl">
                  <div className="flex gap-2">
                    <Lightbulb className="w-5 h-5 text-yellow-500 flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-gray-700 dark:text-gray-300">
                      <strong className="text-yellow-700 dark:text-yellow-400">Fun Tip:</strong> {section.tip}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
