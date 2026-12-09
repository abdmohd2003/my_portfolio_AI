type Doc = {
  id: string;
  text: string;
  metadata?: Record<string, unknown>;
  vector: number[];
};

export class MemoryVectorStore {
  private docs: Doc[] = [];

  upsert(docs: Array<{ id: string; text: string; metadata?: Record<string, unknown>; vector: number[] }>) {
    for (const d of docs) {
      const existing = this.docs.find((x) => x.id === d.id);
      if (existing) {
        existing.text = d.text;
        existing.metadata = d.metadata;
        existing.vector = d.vector;
      } else {
        this.docs.push({ id: d.id, text: d.text, metadata: d.metadata, vector: d.vector });
      }
    }
  }

  search(queryVector: number[], topK = 3): Array<{ id: string; text: string; metadata?: Record<string, unknown>; score: number }> {
    const scores = this.docs.map((d) => ({ doc: d, score: this.cosineSimilarity(queryVector, d.vector) }));
    scores.sort((a, b) => b.score - a.score);
    return scores.slice(0, topK).map((s) => ({ id: s.doc.id, text: s.doc.text, metadata: s.doc.metadata, score: s.score }));
  }

  private dot(a: number[], b: number[]) {
    let s = 0;
    const n = Math.min(a.length, b.length);
    for (let i = 0; i < n; i++) s += a[i] * b[i];
    return s;
  }

  private norm(a: number[]) {
    return Math.sqrt(a.reduce((sum, v) => sum + v * v, 0));
  }

  private cosineSimilarity(a: number[], b: number[]) {
    const denom = this.norm(a) * this.norm(b);
    if (denom === 0) return 0;
    return this.dot(a, b) / denom;
  }
}
