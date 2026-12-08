import { GoogleGenAI } from "@google/genai";

// ask Google Gemini and return the text answer
export const askGemini = async (prompt) => {
    if (!process.env.GEMINI_API_KEY) {
        const error = new Error("AI feature is disabled. Add GEMINI_API_KEY in .env to enable it.");
        error.status = 503;
        throw error;
    }

    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    const response = await ai.models.generateContent({
        model: process.env.GEMINI_MODEL || "gemini-3.5-flash-lite",
        contents: prompt,
    });

    return response.text;
};
