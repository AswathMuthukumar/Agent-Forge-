import React, { useState } from 'react';
import { Header } from './components/Header';
import { TrackSelection } from './components/TrackSelection';
import { IdeaInput } from './components/IdeaInput';
import { GeneratedOutput } from './components/GeneratedOutput';
import { CapstoneTrack, GeneratedCapstoneData } from './types';
import { generateCapstoneProject } from './services/geminiService';

function App() {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [selectedTrack, setSelectedTrack] = useState<CapstoneTrack | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [generatedData, setGeneratedData] = useState<GeneratedCapstoneData | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleTrackSelect = (track: CapstoneTrack) => {
    setSelectedTrack(track);
    setStep(2);
  };

  const handleGenerate = async (idea: string) => {
    if (!selectedTrack) return;
    
    setIsLoading(true);
    setError(null);

    try {
      const data = await generateCapstoneProject(selectedTrack, idea);
      setGeneratedData(data);
      setStep(3);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong');
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setStep(1);
    setSelectedTrack(null);
    setGeneratedData(null);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-[#0f172a] selection:bg-blue-500/30">
      <Header />
      
      <main className="container mx-auto px-6 py-12 flex flex-col items-center justify-center min-h-[calc(100vh-80px)]">
        
        {step === 1 && (
          <div className="w-full max-w-4xl">
             <TrackSelection 
               selectedTrack={selectedTrack} 
               onSelect={handleTrackSelect} 
             />
          </div>
        )}

        {step === 2 && (
          <div className="w-full">
            <button 
              onClick={() => setStep(1)}
              className="mb-8 text-slate-400 hover:text-white transition-colors flex items-center gap-2 text-sm"
            >
              ← Back to Tracks
            </button>
            <IdeaInput onGenerate={handleGenerate} isLoading={isLoading} />
            {error && (
              <div className="mt-6 text-center p-4 bg-red-500/10 border border-red-500/20 rounded-lg text-red-400 max-w-md mx-auto">
                {error}
              </div>
            )}
          </div>
        )}

        {step === 3 && generatedData && (
           <GeneratedOutput 
             data={generatedData} 
             onReset={handleReset} 
           />
        )}
        
      </main>
    </div>
  );
}

export default App;