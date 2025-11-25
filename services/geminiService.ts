import { GoogleGenAI } from "@google/genai";
import { Product } from '../types';

// Initialize the API client
// Note: In a production app, never expose API keys on the client side.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const generateStylistResponse = async (
  query: string,
  products: Product[],
  chatHistory: { role: string; text: string }[]
): Promise<string> => {
  if (!process.env.API_KEY) {
    return "I'm sorry, my AI brain is currently offline (Missing API Key). Please try browsing the categories manually!";
  }

  const productContext = products.map(p => 
    `- ${p.name} ($${p.price}, ${p.category}): ${p.description}`
  ).join('\n');

  const systemInstruction = `
    You are 'Luxie', an expert AI Fashion Stylist for 'Luxe Threads'.
    
    Your Goal: Help customers find the perfect outfit from our catalog based on their request.
    
    Catalog Context:
    ${productContext}
    
    Rules:
    1. Only recommend products from the provided catalog.
    2. Be chic, enthusiastic, and helpful.
    3. If a user asks for something we don't have, politely suggest a close alternative from the catalog.
    4. Keep responses concise (under 100 words) but friendly.
    5. Format your response with clear product names.
  `;

  try {
    const model = "gemini-2.5-flash";
    const contents = [
      ...chatHistory.map(msg => ({
        role: msg.role === 'user' ? 'user' : 'model',
        parts: [{ text: msg.text }]
      })),
      {
        role: 'user',
        parts: [{ text: query }]
      }
    ];

    const response = await ai.models.generateContent({
      model,
      contents,
      config: {
        systemInstruction,
        temperature: 0.7,
      }
    });

    return response.text || "I'm having a bit of a wardrobe malfunction. Can you ask that again?";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm having trouble connecting to the fashion mainframe right now. Please try again later.";
  }
};