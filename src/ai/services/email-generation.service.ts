import { buildEmailPrompt } from "@/ai/prompts/email-generator";
import { GeminiProvider } from "@/ai/providers/gemini-provider";
import type { AIService } from "@/ai/services/ai-service";

export class EmailGenerationService {
  constructor(private readonly aiService: AIService = new GeminiProvider()) {}

  async generateEmail(data: {
    name: string;
    senderEmail: string;
    company?: string;
    role?: string;
    reason: string;
    additional?: string;
  }): Promise<{ subject: string; body: string } | null> {
    const prompt = buildEmailPrompt(data);

    try {
      const raw = await this.aiService.generateAnswer(prompt);
      // Expecting JSON output
      try {
        const parsed = JSON.parse(raw);
        if (parsed && parsed.subject && parsed.body) {
          return { subject: String(parsed.subject), body: String(parsed.body) };
        }
      } catch {
        // Fallback: attempt to extract JSON substring
        const jsonMatch = raw.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
          try {
            const parsed = JSON.parse(jsonMatch[0]);
            if (parsed && parsed.subject && parsed.body) {
              return { subject: String(parsed.subject), body: String(parsed.body) };
            }
          } catch {
            return null;
          }
        }
        return null;
      }
    } catch {
      return null;
    }

    return null;
  }
}
