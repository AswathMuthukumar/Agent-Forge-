import { GoogleGenAI, Type, Schema } from "@google/genai";
import { CapstoneTrack, GeneratedCapstoneData } from "../types";

const apiKey = process.env.API_KEY;

if (!apiKey) {
  console.error("API_KEY is missing. Please set it in the environment variables.");
}

const ai = new GoogleGenAI({ apiKey: apiKey || '' });

const CAPSTONE_SCHEMA: Schema = {
  type: Type.OBJECT,
  properties: {
    title: { type: Type.STRING, description: "A catchy, professional title for the project" },
    tagline: { type: Type.STRING, description: "A one-sentence elevator pitch" },
    problemStatement: { type: Type.STRING, description: "A clear articulation of the problem (approx 100 words)" },
    solutionPitch: { type: Type.STRING, description: "How the agent solves the problem (approx 150 words)" },
    projectReadme: { type: Type.STRING, description: "A complete Markdown content for a GitHub README.md, including installation, usage, and features." },
    videoScript: { type: Type.STRING, description: "A 60-90 second video script for the demo video submission." },
    suggestedTechStack: { 
      type: Type.ARRAY, 
      items: { type: Type.STRING },
      description: "List of 4-6 technologies/libraries to use (e.g., LangChain, Gemini API, React)"
    },
    agentArchitecture: { type: Type.STRING, description: "A brief technical description of the agent's reasoning loop or tool use." }
  },
  required: ["title", "tagline", "problemStatement", "solutionPitch", "projectReadme", "videoScript", "suggestedTechStack", "agentArchitecture"]
};

export const generateCapstoneProject = async (
  track: CapstoneTrack, 
  rawIdea: string
): Promise<GeneratedCapstoneData> => {
  
  const model = "gemini-2.5-flash";
  
  const prompt = `
    You are an expert AI Solutions Architect helping a student submit a winning project for the Google "5-Day AI Agents Intensive" Capstone Project.
    
    The student has chosen the track: "${track}".
    The student's rough idea is: "${rawIdea}".
    
    Your goal is to professionalize this idea, flesh out the technical details, and generate all the necessary documentation for a submission.
    
    Requirements:
    1. The 'projectReadme' must be detailed, using Markdown headers, code blocks for example usage, and clear sections.
    2. The 'videoScript' should include [Visual] cues and (Audio) narration.
    3. The 'solutionPitch' should focus on value and impact.
    4. The 'agentArchitecture' should explain what tools the agent uses and how it makes decisions.
    
    Generate a comprehensive, submission-ready package.
  `;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: CAPSTONE_SCHEMA,
        temperature: 0.4, // Low temperature for structured, professional output
      },
    });

    const text = response.text;
    if (!text) {
      throw new Error("No response from Gemini");
    }

    const data = JSON.parse(text) as GeneratedCapstoneData;
    return data;

  } catch (error) {
    console.error("Error generating capstone project:", error);
    throw new Error("Failed to generate project materials. Please try again.");
  }
};