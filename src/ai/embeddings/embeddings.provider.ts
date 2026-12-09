export interface EmbeddingsProvider {
  embedTexts(texts: string[]): Promise<number[][]>;
}
