# AgentForge | AI Agents Capstone Builder

AgentForge is a specialized React application designed to assist participants of the **Google 5-Day AI Agents Intensive** in architecting and documenting their Capstone Projects.

By leveraging the **Gemini 2.5 Flash** model, AgentForge transforms rough ideas into professional submission packages, complete with technical architecture, formatted READMEs, and video scripts.

![AgentForge Preview](https://via.placeholder.com/1200x600/0f172a/3b82f6?text=AgentForge+Capstone+Builder)

## ✨ Features

- **Interactive Track Selection**: Choose your competition track (Concierge, Agents for Good, Enterprise, or Freestyle) to context-prime the AI.
- **AI Solutions Architect**: Input a simple one-sentence idea, and the agent expands it into a full project proposal.
- **Automated Asset Generation**:
  - 📄 **GitHub README**: Generates a complete, copy-paste ready `README.md` for your project repository.
  - 🎬 **Video Script**: Creates a 60-90 second script with visual cues and narration for your demo video.
  - 🏗️ **Architecture & Tech Stack**: Recommends specific libraries (e.g., LangChain, Pinecone, Gemini API) and explains the agentic workflow.
- **One-Click Download**: Export the entire generated package as a Markdown file.

## 🚀 How It Works

1. **Select Track**: Define the scope (e.g., "Agents for Good").
2. **Input Idea**: "I want an agent that helps elderly people navigate government websites."
3. **Generate**: Gemini 2.5 processes the request using a specialized system prompt and structured JSON schema.
4. **Result**: Review the generated Problem Statement, Solution Pitch, and Technical Docs in a tabbed interface.

## 🛠️ Technologies Used

- **Frontend**: React 19, Tailwind CSS
- **AI Integration**: Google GenAI SDK (`@google/genai`)
- **Model**: `gemini-2.5-flash` (Optimized for speed and structured reasoning)
- **Icons**: Lucide React
- **Typography**: Inter & Space Grotesk

## 📦 Installation & Setup

To run this project locally:

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/agent-forge.git
   cd agent-forge
   ```

2. **Install dependencies**
   *(Assuming a standard Vite/React setup)*
   ```bash
   npm install
   ```

3. **Configure API Key**
   You must have a Google Gemini API Key available.
   
   Create a `.env` file:
   ```env
   API_KEY=your_gemini_api_key_here
   ```

4. **Run the app**
   ```bash
   npm run dev
   ```

## 🤖 Agent Configuration

The core logic resides in `services/geminiService.ts`. It uses the `gemini-2.5-flash` model with a strictly typed JSON schema to ensure the UI never breaks due to malformed AI responses.

```typescript
// Example Schema Structure used in generation
const CAPSTONE_SCHEMA = {
  title: "String",
  solutionPitch: "String",
  suggestedTechStack: ["String"],
  // ...
};
```

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
