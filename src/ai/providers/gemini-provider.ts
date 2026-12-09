import { GoogleGenAI } from "@google/genai";

import type { AIService } from "@/ai/services/ai-service";

const DEFAULT_MODEL = "gemini-3.6-flash";

export class GeminiProvider implements AIService {
  private client: GoogleGenAI;

  constructor(private readonly apiKey = process.env.GEMINI_API_KEY) {
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY is not configured.");
    }

    this.client = new GoogleGenAI({ apiKey });
  }

  async generateAnswer(prompt: string): Promise<string> {
    const response = await this.client.models.generateContent({
      model: process.env.GEMINI_MODEL || DEFAULT_MODEL,
      contents: prompt,
    });

    return response.text ?? "";
  }
}
