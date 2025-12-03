import React, { useState } from 'react';
import { PromptConfig, PromptComplexity } from '../types';
import { Loader2, Sparkles, Code2, Users, Layers } from 'lucide-react';

interface PromptFormProps {
  isLoading: boolean;
  onSubmit: (config: PromptConfig) => void;
}

const PromptForm: React.FC<PromptFormProps> = ({ isLoading, onSubmit }) => {
  const [taskDescription, setTaskDescription] = useState('');
  const [role, setRole] = useState('Senior Software Engineer');
  const [targetAudience, setTargetAudience] = useState('Production Environment');
  const [techStack, setTechStack] = useState('');
  const [complexity, setComplexity] = useState<PromptComplexity>(PromptComplexity.INTERMEDIATE);
  const [includeTesting, setIncludeTesting] = useState(true);
  const [includeErrorHandling, setIncludeErrorHandling] = useState(true);
  const [includeDocumentation, setIncludeDocumentation] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!taskDescription.trim()) return;

    onSubmit({
      taskDescription,
      role,
      targetAudience,
      techStack,
      complexity,
      includeTesting,
      includeErrorHandling,
      includeDocumentation
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 p-6 bg-slate-900 rounded-xl border border-slate-800 shadow-xl h-full flex flex-col">
      
      <div className="space-y-2">
        <label className="flex items-center gap-2 text-sm font-medium text-slate-300">
          <Code2 className="w-4 h-4 text-primary-400" />
          Task Description
        </label>
        <textarea
          value={taskDescription}
          onChange={(e) => setTaskDescription(e.target.value)}
          placeholder="e.g. Create a Python script to scrape product prices from an e-commerce site, handling pagination and saving to CSV."
          className="w-full h-32 px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent text-slate-200 placeholder-slate-500 resize-none transition-all"
          required
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <label className="flex items-center gap-2 text-sm font-medium text-slate-300">
            <Users className="w-4 h-4 text-primary-400" />
            Persona / Role
          </label>
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="w-full px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg focus:ring-2 focus:ring-primary-500 text-slate-200"
          >
            <option value="Senior Software Engineer">Senior Software Engineer</option>
            <option value="Staff Engineer">Staff Engineer (Architect)</option>
            <option value="Junior Developer">Junior Developer (Simpler code)</option>
            <option value="Data Scientist">Data Scientist</option>
            <option value="DevOps Engineer">DevOps Engineer</option>
          </select>
        </div>

        <div className="space-y-2">
          <label className="flex items-center gap-2 text-sm font-medium text-slate-300">
            <Layers className="w-4 h-4 text-primary-400" />
            Tech Stack
          </label>
          <input
            type="text"
            value={techStack}
            onChange={(e) => setTechStack(e.target.value)}
            placeholder="e.g. React, Tailwind, Node.js"
            className="w-full px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg focus:ring-2 focus:ring-primary-500 text-slate-200 placeholder-slate-500"
          />
        </div>
      </div>

      <div className="space-y-3">
        <label className="text-sm font-medium text-slate-300">Complexity Level</label>
        <div className="flex p-1 bg-slate-800 rounded-lg border border-slate-700">
          {Object.values(PromptComplexity).map((level) => (
            <button
              key={level}
              type="button"
              onClick={() => setComplexity(level)}
              className={`flex-1 py-1.5 text-xs font-medium rounded-md transition-all ${
                complexity === level
                  ? 'bg-primary-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {level}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        <label className="text-sm font-medium text-slate-300">Inclusions</label>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {[
            { label: 'Unit Tests', state: includeTesting, set: setIncludeTesting },
            { label: 'Error Handling', state: includeErrorHandling, set: setIncludeErrorHandling },
            { label: 'Documentation', state: includeDocumentation, set: setIncludeDocumentation },
          ].map((item, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => item.set(!item.state)}
              className={`px-3 py-2 rounded-lg border text-xs font-medium transition-all ${
                item.state
                  ? 'bg-primary-900/30 border-primary-500/50 text-primary-200'
                  : 'bg-slate-800 border-slate-700 text-slate-400 hover:border-slate-600'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="pt-4 mt-auto">
        <button
          type="submit"
          disabled={isLoading || !taskDescription}
          className="w-full group relative flex items-center justify-center gap-2 py-3 px-6 bg-gradient-to-r from-primary-600 to-primary-500 hover:from-primary-500 hover:to-primary-400 text-white font-semibold rounded-lg shadow-lg shadow-primary-500/20 transition-all disabled:opacity-50 disabled:cursor-not-allowed transform active:scale-[0.98]"
        >
          {isLoading ? (
            <Loader2 className="w-5 h-5 animate-spin" />
          ) : (
            <>
              <Sparkles className="w-5 h-5 transition-transform group-hover:scale-110" />
              Generate Meta-Prompt
            </>
          )}
        </button>
      </div>
    </form>
  );
};

export default PromptForm;
