export enum CapstoneTrack {
  CONCIERGE = 'Concierge Agents',
  GOOD = 'Agents for Good',
  ENTERPRISE = 'Enterprise Agents',
  FREESTYLE = 'Freestyle',
}

export interface GeneratedCapstoneData {
  title: string;
  tagline: string;
  problemStatement: string;
  solutionPitch: string;
  projectReadme: string; // Full Markdown
  videoScript: string;   // Dialogue/Visuals
  suggestedTechStack: string[];
  agentArchitecture: string; // Description of how agents interact
}

export interface SubmissionState {
  track: CapstoneTrack | null;
  userIdea: string;
  isLoading: boolean;
  error: string | null;
  result: GeneratedCapstoneData | null;
}