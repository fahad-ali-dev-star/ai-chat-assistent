import { GoogleGenAI, Type } from "@google/genai";
import { Message, MessageRole } from "../types";

// Note: The API key is sourced directly from process.env.API_KEY as per guidelines.

export interface GeminiResponse {
  text: string;
  sources?: Array<{ title: string; uri: string }>;
}

export interface PlaygroundConfig {
  systemInstruction: string;
  temperature: number;
  topP: number;
  model: string;
}

export const sendMessageToGemini = async (messages: Message[]): Promise<GeminiResponse> => {
  // Always create a new instance right before making an API call to ensure current credentials.
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const userMessage = messages[messages.length - 1].content;

  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-preview',
    contents: {
      parts: [{ text: userMessage }]
    },
    config: {
      systemInstruction: "You are Nova, the advanced intelligence core. Use search grounding for any queries requiring up-to-date information.",
      tools: [{ googleSearch: {} }]
    }
  });

  const sources = response.candidates?.[0]?.groundingMetadata?.groundingChunks
    ?.filter(chunk => chunk.web)
    .map(chunk => ({
      title: chunk.web?.title || 'Source',
      uri: chunk.web?.uri || '#'
    }));

  return {
    text: response.text || "No response generated.",
    sources
  };
};

export const playgroundInference = async (prompt: string, config: PlaygroundConfig) => {
  // Always create a new instance right before making an API call.
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const response = await ai.models.generateContent({
    model: config.model,
    contents: { parts: [{ text: prompt }] },
    config: {
      systemInstruction: config.systemInstruction,
      temperature: config.temperature,
      topP: config.topP,
    }
  });

  return {
    text: response.text,
    raw: response
  };
};

export const streamMessageFromGemini = async (
  messages: Message[], 
  onChunk: (chunk: string) => void
): Promise<GeminiResponse> => {
  // Always create a new instance right before making an API call.
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const userMessage = messages[messages.length - 1].content;

  const response = await ai.models.generateContentStream({
    model: 'gemini-3-flash-preview',
    contents: {
      parts: [{ text: userMessage }]
    },
    config: {
      systemInstruction: "You are Nova, an advanced AI Assistant Platform core.",
    }
  });

  let fullText = "";
  for await (const chunk of response) {
    const text = chunk.text;
    if (text) {
      fullText += text;
      onChunk(text);
    }
  }
  
  return { text: fullText };
};