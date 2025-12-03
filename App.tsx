import React, { useState } from 'react';
import { Bot, Github, Zap } from 'lucide-react';
import PromptForm from './components/PromptForm';
import PromptDisplay from './components/PromptDisplay';
import { PromptConfig } from './types';
import { generateStructuredPrompt } from './services/geminiService';

const App: React.FC = () => {
  const [generatedContent, setGeneratedContent] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async (config: PromptConfig) => {
    setIsGenerating(true);
    setGeneratedContent('');
    setError(null);

    try {
      await generateStructuredPrompt(config, (chunk) => {
        setGeneratedContent(chunk);
      });
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('An unexpected error occurred.');
      }
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0f172a] text-slate-100 font-sans selection:bg-primary-500/30">
      {/* Header */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-[#0f172a]/80 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-gradient-to-br from-primary-600 to-indigo-600 rounded-lg shadow-lg shadow-primary-500/20">
              <Bot className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
                MetaPrompt
              </h1>
              <p className="text-[10px] text-slate-400 font-medium tracking-wide uppercase">AI Engineer Assistant</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <a 
              href="#"
              className="hidden sm:flex items-center gap-2 px-3 py-1.5 text-xs font-medium text-slate-400 hover:text-white bg-slate-800/50 hover:bg-slate-800 rounded-full transition-colors border border-slate-700/50"
            >
              <Zap className="w-3.5 h-3.5 text-yellow-400" />
              <span>Powered by Gemini 2.5</span>
            </a>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 h-[calc(100vh-4rem)]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-full pb-8">
          {/* Left Column: Configuration */}
          <div className="h-full flex flex-col min-h-[500px]">
            <div className="mb-4">
              <h2 className="text-lg font-semibold text-white mb-1">Task Configuration</h2>
              <p className="text-sm text-slate-400">Define your objective to generate the perfect prompt.</p>
            </div>
            <div className="flex-1">
              <PromptForm 
                isLoading={isGenerating} 
                onSubmit={handleGenerate} 
              />
            </div>
          </div>

          {/* Right Column: Output */}
          <div className="h-full flex flex-col min-h-[500px]">
            <div className="mb-4">
              <h2 className="text-lg font-semibold text-white mb-1">Live Preview</h2>
              <p className="text-sm text-slate-400">
                {isGenerating ? 'Streaming generated prompt...' : 'Your optimized prompt will appear below.'}
              </p>
            </div>
            <div className="flex-1 relative">
              {error ? (
                <div className="absolute inset-0 flex items-center justify-center p-6 bg-red-900/10 border border-red-900/50 rounded-xl">
                  <div className="text-center text-red-400">
                    <p className="font-medium mb-2">Generation Failed</p>
                    <p className="text-sm opacity-80">{error}</p>
                    <button 
                      onClick={() => setError(null)}
                      className="mt-4 px-4 py-2 bg-red-900/20 hover:bg-red-900/30 rounded-lg text-xs font-medium transition-colors"
                    >
                      Dismiss
                    </button>
                  </div>
                </div>
              ) : (
                <PromptDisplay 
                  content={generatedContent} 
                  isStreaming={isGenerating} 
                />
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
