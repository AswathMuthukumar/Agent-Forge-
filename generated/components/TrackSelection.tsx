import React from 'react';
import { CapstoneTrack } from '../types';
import { Briefcase, Heart, Building2, Code2 } from 'lucide-react';

interface TrackSelectionProps {
  selectedTrack: CapstoneTrack | null;
  onSelect: (track: CapstoneTrack) => void;
}

const tracks = [
  {
    id: CapstoneTrack.CONCIERGE,
    title: "Concierge Agents",
    desc: "Personal assistants that handle bookings, scheduling, and day-to-day tasks.",
    icon: Briefcase,
    color: "text-blue-400",
    border: "hover:border-blue-500/50"
  },
  {
    id: CapstoneTrack.GOOD,
    title: "Agents for Good",
    desc: "Solve social, environmental, or humanitarian challenges with AI.",
    icon: Heart,
    color: "text-red-400",
    border: "hover:border-red-500/50"
  },
  {
    id: CapstoneTrack.ENTERPRISE,
    title: "Enterprise Agents",
    desc: "Business process automation, data analysis, and corporate workflows.",
    icon: Building2,
    color: "text-amber-400",
    border: "hover:border-amber-500/50"
  },
  {
    id: CapstoneTrack.FREESTYLE,
    title: "Freestyle",
    desc: "Build anything you can imagine. No limits, pure creativity.",
    icon: Code2,
    color: "text-emerald-400",
    border: "hover:border-emerald-500/50"
  }
];

export const TrackSelection: React.FC<TrackSelectionProps> = ({ selectedTrack, onSelect }) => {
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold text-white">Choose Your Track</h2>
        <p className="text-slate-400 max-w-lg mx-auto">Select the competition track that fits your idea. This sets the context for the AI agent generation.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {tracks.map((track) => {
          const isSelected = selectedTrack === track.id;
          const Icon = track.icon;
          return (
            <button
              key={track.id}
              onClick={() => onSelect(track.id)}
              className={`relative p-6 rounded-xl border transition-all duration-300 text-left group
                ${isSelected 
                  ? 'bg-slate-800 border-blue-500 shadow-lg shadow-blue-900/20 ring-1 ring-blue-500' 
                  : 'bg-slate-900/50 border-slate-800 hover:bg-slate-800/80 ' + track.border
                }`}
            >
              <div className="flex items-start justify-between mb-3">
                <div className={`p-3 rounded-lg bg-slate-950 ${track.color}`}>
                  <Icon size={24} />
                </div>
                {isSelected && (
                  <div className="w-3 h-3 rounded-full bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.8)]" />
                )}
              </div>
              <h3 className={`text-lg font-semibold mb-1 ${isSelected ? 'text-white' : 'text-slate-200 group-hover:text-white'}`}>
                {track.title}
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                {track.desc}
              </p>
            </button>
          );
        })}
      </div>
    </div>
  );
};