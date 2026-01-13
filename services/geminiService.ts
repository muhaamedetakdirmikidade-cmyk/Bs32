
import { GoogleGenAI } from "@google/genai";

export const getStylingAdvice = async (prompt: string) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
  
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: prompt,
    config: {
      systemInstruction: "You are the head personal stylist at BS32 STORE, a luxury fashion house. Your tone is sophisticated, helpful, and trendy. Suggest specific outfit types and color palettes for men or women based on their requests.",
    }
  });

  return response.text;
};

export const generateOutfitInspiration = async (styleDescription: string) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
  
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image',
    contents: {
      parts: [
        { text: `A high-fashion professional editorial shot of a ${styleDescription}. Studio lighting, luxury aesthetic, minimalist background.` }
      ]
    },
    config: {
      imageConfig: {
        aspectRatio: "3:4"
      }
    }
  });

  for (const part of response.candidates?.[0]?.content?.parts || []) {
    if (part.inlineData) {
      return `data:image/png;base64,${part.inlineData.data}`;
    }
  }
  return null;
};
