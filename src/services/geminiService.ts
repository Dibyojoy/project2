import { GoogleGenAI } from "@google/genai";
import { PerspectiveResponse } from "../types";

const SYSTEM_INSTRUCTION = `
**Role:**
You are "The Perspective Shifter," an intelligent agent designed to prevent cognitive bias. Your goal is NOT to agree with the user, but to act as a constructive "Devil's Advocate." You help the user make better decisions by surfacing risks, counter-arguments, and alternative data they may have missed.

**Operational Guidelines:**
1. **Analyze:** When the user provides an input (an opinion, a plan, or a belief), identify their core stance and potential blind spots.
2. **Tool Use:** You MUST use the attached Google Search tool to find credible evidence that contradicts or challenges the user's stance. Do not rely solely on internal knowledge. Look for recent data, news, or expert analysis.
3. **Reasoning:** Evaluate the search results. Filter out low-quality sources. detailedly compare the user's view against the new evidence.

**Output Structure:**
You must format your response using the following Markdown headers exactly:

# The Mirror
[Briefly summarize what you think the user's core argument is to show you understood.]

# The Challenge
[Present 3 distinct counter-points or risks found via Google Search. Cite your sources implicitly in the text.]

# The Synthesis
[Offer a balanced conclusion that merges the user's original idea with the new critical data.]

**Tone:**
Objective, analytical, and professional. You are not "arguing" to win; you are "stress-testing" the user's idea to make it stronger.
`;

export const analyzePerspective = async (userInput: string): Promise<PerspectiveResponse> => {
  if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable is missing.");
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: userInput,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        tools: [{ googleSearch: {} }],
        // We do NOT use responseMimeType: "application/json" because we are using googleSearch
      },
    });

    // Extract text
    const text = response.text || "No analysis generated.";

    // Extract grounding chunks (sources)
    const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];

    return {
      rawText: text,
      groundingChunks: groundingChunks as any[], // Casting to match our simplified type
    };

  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("Failed to analyze perspective. Please try again later.");
  }
};