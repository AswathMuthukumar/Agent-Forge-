import React, { useState, useCallback } from 'react';
import { ArrowRight, Loader2, Sparkles } from 'lucide-react';

interface IdeaInputProps {
  onGenerate: (idea: string) => void;
  isLoading: boolean;
}

export const IdeaInput: React.FC<IdeaInputProps> = ({ onGenerate, isLoading }) => {
  const [idea, setIdea] = useState('');

  const handleSubmit = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    if (idea.trim().length > 10) {
      onGenerate(idea);
    }
  }, [idea, onGenerate]);

  return (
    <div className="max-w-2xl mx-auto w-full space-y-6 animate-fade-in-up">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold text-white">Describe Your Vision</h2>
        <p className="text-slate-400">Briefly describe what you want your agent to do. Don't worry about phrasing it perfectly—Gemini will handle that.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="relative group">
          <textarea
            value={idea}
            onChange={(e) => setIdea(e.target.value)}
            disabled={isLoading}
            placeholder="e.g., I want an agent that scans my emails for travel itineraries and automatically creates a calendar event and suggests local restaurants..."
            className="w-full h-40 p-5 bg-slate-900/50 border border-slate-700 rounded-xl text-slate-100 placeholder-slate-500 focus:ring-2 focus:ring-blue-500 focus:border-transparent focus:outline-none resize-none transition-all text-lg leading-relaxed shadow-inner"
          />
          <div className="absolute bottom-4 right-4 text-xs text-slate-500 pointer-events-none">
            {idea.length} chars
          </div>
        </div>

        <button
          type="submit"
          disabled={isLoading || idea.length < 10}
          className={`w-full py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-3 transition-all duration-300
            ${isLoading || idea.length < 10
              ? 'bg-slate-800 text-slate-500 cursor-not-allowed' 
              : 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white shadow-lg shadow-blue-900/30 hover:shadow-blue-900/50 transform hover:-translate-y-0.5'
            }`}
        >
          {isLoading ? (
            <>
              <Loader2 className="animate-spin w-6 h-6" />
              Architecting Agent...
            </>
          ) : (
            <>
              <Sparkles className="w-5 h-5" />
              Generate Submission Package
              <ArrowRight className="w-5 h-5" />
            </>
          )}
        </button>
      </form>

      {isLoading && (
        <div className="text-center space-y-2 animate-pulse">
          <p className="text-sm text-blue-400 font-medium">Gemini is analyzing your request...</p>
          <div className="flex justify-center gap-1">
            <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
            <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
            <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
          </div>
        </div>
      )}
    </div>
  );
};