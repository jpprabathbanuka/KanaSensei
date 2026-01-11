
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getKanaMnemonic = async (char: string, romaji: string, type: 'hiragana' | 'katakana'): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Provide a very brief (max 20 words) mnemonic or visual tip to help remember the Japanese ${type} character "${char}" (pronounced "${romaji}"). Example: "Looks like an Apple for 'a'".`,
      config: {
        temperature: 0.7,
      },
    });
    return response.text?.trim() || "Practice makes perfect!";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Keep practicing this character!";
  }
};
