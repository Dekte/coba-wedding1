import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateCosmicBlessing = async (guestName: string, message: string): Promise<string> => {
  try {
    const model = 'gemini-2.5-flash';
    
    const prompt = `
      You are a cosmic oracle for a retro-futuristic wedding themed "Journey Beyond the Horizon".
      A guest named "${guestName}" has sent this wish: "${message}".
      
      Rewrite this wish into a short, poetic, 1-2 sentence "Galactic Blessing" using space, star, and universe metaphors.
      Make it sound epic but heartwarming. Do not use quotation marks.
    `;

    const response = await ai.models.generateContent({
      model,
      contents: prompt,
    });

    return response.text || "May the stars align for your eternal happiness.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return `May the universe amplify your wish: ${message}`;
  }
};