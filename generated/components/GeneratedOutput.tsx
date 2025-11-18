import React, { useState } from 'react';
import { GeneratedCapstoneData } from '../types';
import { FileText, Video, Code, Download, Check, Layers, Copy } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

interface GeneratedOutputProps {
  data: GeneratedCapstoneData;
  onReset: () => void;
}

type Tab = 'overview' | 'readme' | 'script';

export const GeneratedOutput: React.FC<GeneratedOutputProps> = ({ data, onReset }) => {
  const [activeTab, setActiveTab] = useState<Tab>('overview');
  const [copied, setCopied] = useState(false);

  const handleDownload = () => {
    const content = `
# ${data.title}
> ${data.tagline}

## Problem
${data.problemStatement}

## Solution
${data.solutionPitch}

## Tech Stack
${data.suggestedTechStack.map(t => `- ${t}`).join('\n')}

---
## README.md Content
${data.projectReadme}

---
## Video Script
${data.videoScript}
    `;
    
    const blob = new Blob([content], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${data.title.replace(/\s+/g, '-').toLowerCase()}-submission.md`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="w-full max-w-6xl mx-auto space-y-8 animate-fade-in pb-12">
      
      {/* Header Section */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <h2 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-400 mb-2">
            {data.title}
          </h2>
          <p className="text-xl text-blue-400 font-light">{data.tagline}</p>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={handleDownload}
            className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-lg transition-colors border border-slate-700"
          >
            <Download size={18} />
            <span className="hidden sm:inline">Download Bundle</span>
          </button>
          <button 
            onClick={onReset}
            className="px-4 py-2 text-slate-400 hover:text-white transition-colors"
          >
            New Project
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 p-1 bg-slate-900/50 rounded-xl border border-slate-800 w-fit mx-auto md:mx-0">
        <button
          onClick={() => setActiveTab('overview')}
          className={`px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 transition-all
            ${activeTab === 'overview' ? 'bg-slate-800 text-white shadow-sm' : 'text-slate-400 hover:text-slate-200'}`}
        >
          <Layers size={16} /> Overview
        </button>
        <button
          onClick={() => setActiveTab('readme')}
          className={`px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 transition-all
            ${activeTab === 'readme' ? 'bg-slate-800 text-white shadow-sm' : 'text-slate-400 hover:text-slate-200'}`}
        >
          <Code size={16} /> README.md
        </button>
        <button
          onClick={() => setActiveTab('script')}
          className={`px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 transition-all
            ${activeTab === 'script' ? 'bg-slate-800 text-white shadow-sm' : 'text-slate-400 hover:text-slate-200'}`}
        >
          <Video size={16} /> Video Script
        </button>
      </div>

      {/* Content Area */}
      <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-8 min-h-[500px] relative">
        <div className="absolute top-4 right-4">
             <button
              onClick={() => {
                  if (activeTab === 'overview') copyToClipboard(data.solutionPitch);
                  if (activeTab === 'readme') copyToClipboard(data.projectReadme);
                  if (activeTab === 'script') copyToClipboard(data.videoScript);
              }}
              className="p-2 text-slate-500 hover:text-white transition-colors bg-slate-950/50 rounded-lg hover:bg-slate-800"
              title="Copy Content"
             >
                 {copied ? <Check size={18} className="text-green-500" /> : <Copy size={18} />}
             </button>
        </div>

        {activeTab === 'overview' && (
          <div className="space-y-10 animate-fade-in">
            <section className="grid md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <span className="w-8 h-1 bg-red-500 rounded-full"></span>
                  The Problem
                </h3>
                <p className="text-slate-300 leading-relaxed text-lg">
                  {data.problemStatement}
                </p>
              </div>
              <div className="space-y-4">
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <span className="w-8 h-1 bg-green-500 rounded-full"></span>
                  The Solution
                </h3>
                <p className="text-slate-300 leading-relaxed text-lg">
                  {data.solutionPitch}
                </p>
              </div>
            </section>

            <section className="bg-slate-950/50 p-6 rounded-xl border border-slate-800/50">
              <h3 className="text-lg font-bold text-white mb-4">Agent Architecture Strategy</h3>
              <p className="text-slate-400 mb-6">{data.agentArchitecture}</p>
              
              <h4 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-3">Recommended Tech Stack</h4>
              <div className="flex flex-wrap gap-2">
                {data.suggestedTechStack.map((tech, idx) => (
                  <span key={idx} className="px-3 py-1 bg-blue-500/10 text-blue-400 border border-blue-500/20 rounded-full text-sm font-medium">
                    {tech}
                  </span>
                ))}
              </div>
            </section>
          </div>
        )}

        {activeTab === 'readme' && (
          <div className="prose prose-invert prose-slate max-w-none animate-fade-in">
             <ReactMarkdown>{data.projectReadme}</ReactMarkdown>
          </div>
        )}

        {activeTab === 'script' && (
          <div className="space-y-4 animate-fade-in">
            <div className="flex items-center gap-2 text-amber-400 bg-amber-950/30 p-3 rounded-lg border border-amber-900/50">
              <Video size={20} />
              <span className="text-sm font-medium">Bonus Points: Record a 60-90 second video based on this script.</span>
            </div>
            <div className="prose prose-invert prose-slate max-w-none whitespace-pre-wrap font-mono text-sm bg-slate-950 p-6 rounded-xl border border-slate-800">
                {data.videoScript}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};