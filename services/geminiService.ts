import { GoogleGenAI } from "@google/genai";
import { AI_SYSTEM_INSTRUCTION } from "../constants";

let aiClient: GoogleGenAI | null = null;

const getAiClient = () => {
  if (!aiClient) {
    const apiKey = process.env.API_KEY;
    if (!apiKey) {
      console.error("API_KEY is missing from environment variables.");
      throw new Error("API Key not found.");
    }
    aiClient = new GoogleGenAI({ apiKey });
  }
  return aiClient;
};

export const generatePMAdvice = async (userQuery: string, history: {role: string, parts: {text: string}[]}[] = []) => {
  const client = getAiClient();
  
  try {
    const model = client.models;
    const response = await model.generateContent({
      model: 'gemini-3-flash-preview',
      contents: [
        ...history,
        { role: 'user', parts: [{ text: userQuery }] }
      ],
      config: {
        systemInstruction: AI_SYSTEM_INSTRUCTION,
        temperature: 0.7,
      }
    });

    return response.text || "I apologize, I couldn't generate a specific response. Please try rephrasing your question regarding Product Management or Project Functions.";
  } catch (error) {
    console.error("Error generating advice:", error);
    throw error;
  }
};
