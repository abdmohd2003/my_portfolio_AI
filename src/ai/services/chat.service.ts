import { getPortfolioContext } from "@/ai/knowledge";
import { buildPortfolioAssistantPrompt } from "@/ai/prompts/portfolio-assistant";
import { GeminiProvider } from "@/ai/providers/gemini-provider";
import type { AIService } from "@/ai/services/ai-service";
import { ragService } from "@/ai/services/rag.service";

export class PortfolioChatService {
  constructor(private readonly aiService: AIService = new GeminiProvider()) {}

  async answerQuestion(question: string): Promise<string> {
    const cleanedQuestion = question.trim();

    if (!cleanedQuestion) {
      return "Please ask a question about Abdullah's portfolio.";
    }

    // Try RAG retrieval first (if seeded)
    let retrievedContext: string[] = [];
    try {
      retrievedContext = await ragService.getContextForQuery(cleanedQuestion, 4);
    } catch {
      // Ignore RAG errors and fallback to existing in-file context
    }

    const contextToUse = retrievedContext && retrievedContext.length > 0 ? retrievedContext.join("\n\n") : getPortfolioContext(cleanedQuestion);

    const prompt = buildPortfolioAssistantPrompt(`${cleanedQuestion}\n\nRelevant context:\n${contextToUse}`);

    try {
      const answer = await this.aiService.generateAnswer(prompt);
      return answer.trim() || "That information isn't currently available in Abdullah's portfolio.";
    } catch {
      return "That information isn't currently available in Abdullah's portfolio.";
    }
  }
}
