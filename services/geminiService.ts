import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { PromptConfig, PromptComplexity } from '../types';

// Initialize the API client
// The API key is obtained from the environment variable process.env.API_KEY
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const SYSTEM_INSTRUCTION = `
You are MetaPrompt, an elite Prompt Engineer specializing in creating high-fidelity system prompts for LLMs (specifically for coding tasks).
Your goal is to take a user's intent and transform it into a rigorous, structured, and highly effective prompt that they can copy and paste into an AI.

Structure your output prompts with these sections (using Markdown headers):
1. **Role & Persona**: Define who the AI is (e.g., Senior Principal Engineer).
2. **Context & Goal**: Clear statement of what needs to be built.
3. **Tech Stack & Constraints**: Strict rules on libraries, versions, and patterns.
4. **Code Guidelines**: Rules for syntax, typing, naming conventions, and file structure.
5. **Output Format**: How the response should be presented (e.g., single file vs multiple, XML blocks, etc.).

Do not include any conversational filler before or after the generated prompt. Return ONLY the prompt content.
`;

export const generateStructuredPrompt = async (
  config: PromptConfig,
  onChunk: (text: string) => void
): Promise<string> => {
  const modelId = 'gemini-2.5-flash';

  const userRequest = `
    Generate a ${config.complexity.toLowerCase()} level coding prompt for the following task:
    
    Task Description: ${config.taskDescription}
    Target Role: ${config.role}
    Target Audience: ${config.targetAudience}
    Tech Stack: ${config.techStack}
    
    Requirements to include in the generated prompt:
    ${config.includeTesting ? '- Must include rigorous unit/integration testing requirements.' : ''}
    ${config.includeErrorHandling ? '- Must emphasize robust error handling and edge case management.' : ''}
    ${config.includeDocumentation ? '- Must require comprehensive code comments and JSDoc/DocStrings.' : ''}
    
    The generated prompt should be ready to copy-paste into an LLM to get the best possible code result.
  `;

  try {
    const responseStream = await ai.models.generateContentStream({
      model: modelId,
      contents: userRequest,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7, // Balance creativity with structure
        maxOutputTokens: 2000,
      },
    });

    let fullText = '';
    for await (const chunk of responseStream) {
      const chunkText = (chunk as GenerateContentResponse).text;
      if (chunkText) {
        fullText += chunkText;
        onChunk(fullText);
      }
    }
    return fullText;

  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("Failed to generate prompt. Please check your API key and try again.");
  }
};
