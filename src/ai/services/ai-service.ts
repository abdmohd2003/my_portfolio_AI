export interface AIService {
  generateAnswer(prompt: string): Promise<string>;
}
