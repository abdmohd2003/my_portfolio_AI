import crypto from "crypto";
import type { EmbeddingsProvider } from "./embeddings.provider";

// Simple deterministic fallback embedding: hash the text and produce a fixed-length vector
export class FallbackEmbeddingsProvider implements EmbeddingsProvider {
  private dim = 128;

  async embedTexts(texts: string[]): Promise<number[][]> {
    return texts.map((t) => this.hashToVector(t));
  }

  private hashToVector(text: string): number[] {
    const hash = crypto.createHash("sha256").update(text).digest();
    const vec: number[] = [];
    for (let i = 0; i < this.dim; i++) {
      vec.push(hash[i % hash.length] / 255);
    }
    return vec;
  }
}
