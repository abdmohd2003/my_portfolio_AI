import { portfolioKnowledge } from "@/ai/knowledge";
import { FallbackEmbeddingsProvider } from "@/ai/embeddings/fallback-embedding.provider";
import { MemoryVectorStore } from "@/ai/vector-store/memory-vector-store";
import { loadPrivatePortfolio } from "@/lib/private-data";

const embeddings = new FallbackEmbeddingsProvider();
const store = new MemoryVectorStore();

export class RAGService {
  private readonly initPromise: Promise<void>;

  constructor(private readonly embeddingsProvider = embeddings, private readonly vectorStore = store) {
    this.initPromise = this.bootstrapFromKnowledge();
  }

  async indexDocuments(docs: Array<{ id: string; text: string; metadata?: Record<string, unknown> }>) {
    const texts = docs.map((d) => d.text);
    const vectors = await this.embeddingsProvider.embedTexts(texts);
    const upserts = docs.map((d, i) => ({ id: d.id, text: d.text, metadata: d.metadata, vector: vectors[i] }));
    this.vectorStore.upsert(upserts);
  }

  async search(query: string, topK = 3) {
    await this.ensureReady();
    const queryVec = (await this.embeddingsProvider.embedTexts([query]))[0];
    return this.vectorStore.search(queryVec, topK);
  }

  async getContextForQuery(query: string, topK = 3) {
    await this.ensureReady();
    const results = await this.search(query, topK);
    if (!results || results.length === 0) return [];
    return results.map((r) => `${r.text} (source: ${String(r.metadata?.source ?? r.id)})`);
  }

  private async ensureReady() {
    await this.initPromise;
  }

  private async bootstrapFromKnowledge() {
    const docs: Array<{ id: string; text: string; metadata?: Record<string, unknown> }> = [];

    // Try to load a private JSON portfolio file from the host (outside of repo).
    try {
      const privateData = await loadPrivatePortfolio();
      if (privateData) {
        // Index private profile first so it has higher relevance in retrieval
        const name = privateData.name ?? portfolioKnowledge.profile.name;
        const title = privateData.title ?? portfolioKnowledge.profile.title;
        const summary = privateData.summary ?? portfolioKnowledge.profile.positioning ?? "";
        const techs = privateData.skills ? privateData.skills.flatMap((s) => s.items) : portfolioKnowledge.profile.technologies;
        docs.push({ id: "private-profile", text: `Profile: ${name}\nTitle: ${title}\nSummary: ${summary}\nTechnologies: ${techs.join(", ")}`, metadata: { source: "private-profile" } });

        if (Array.isArray(privateData.skills)) {
          docs.push({ id: "private-skills", text: `Skills: ${privateData.skills.map((g) => `${g.category}: ${g.items.join(", ")}`).join("; ")}`, metadata: { source: "private-skills" } });
        }

        if (Array.isArray(privateData.experience)) {
          privateData.experience.forEach((item, idx) => {
            const summaryText = item.summary || "";
            docs.push({ id: `private-experience-${idx}`, text: `Role: ${item.role}\nCompany: ${item.company}\nPeriod: ${item.period}\nLocation: ${item.location}\nSummary: ${summaryText}`, metadata: { source: `private-experience-${idx}`, title: item.role } });
          });
        }

        if (Array.isArray(privateData.projects)) {
          privateData.projects.forEach((p, idx) => {
            docs.push({ id: `private-project-${idx}`, text: `Title: ${p.title}\nSummary: ${p.summary ?? p.description}\nDescription: ${p.description}\nTags: ${(p.tags || []).join(", ")}`, metadata: { source: `private-project-${idx}`, title: p.title } });
          });
        }

        if (Array.isArray(privateData.education)) {
          docs.push({ id: "private-education", text: `Education: ${privateData.education.join("; ")}`, metadata: { source: "private-education" } });
        }
      }
    } catch (err) {
      // Non-fatal: if the private file can't be read, continue with bundled knowledge
      console.warn("Could not load private portfolio data:", err);
    }

    // Fall back to repository-bundled portfolio knowledge
    docs.push({ id: "profile", text: `Profile: ${portfolioKnowledge.profile.name}\nTitle: ${portfolioKnowledge.profile.title}\nPositioning: ${portfolioKnowledge.profile.positioning}\nTechnologies: ${portfolioKnowledge.profile.technologies.join(", ")}`, metadata: { source: "profile" } });

    docs.push({ id: "skills", text: `Skills: ${portfolioKnowledge.skills.map((g) => `${g.category}: ${g.items.join(", ")}`).join("; ")}`, metadata: { source: "skills" } });

    portfolioKnowledge.experience.forEach((item, idx) => {
      const summaryText = item.summary || "";
      docs.push({ id: `experience-${idx}`, text: `Role: ${item.role}\nCompany: ${item.company}\nPeriod: ${item.period}\nLocation: ${item.location}\nSummary: ${summaryText}`, metadata: { source: `experience-${idx}`, title: item.role } });
    });

    portfolioKnowledge.projects.forEach((p, idx) => {
      docs.push({ id: `project-${idx}`, text: `Title: ${p.title}\nSummary: ${p.summary}\nDescription: ${p.description}\nTags: ${p.tags.join(", ")}`, metadata: { source: `project-${idx}`, title: p.title } });
    });

    docs.push({ id: "education", text: `Education: ${portfolioKnowledge.education.join("; ")}`, metadata: { source: "education" } });

    docs.push({ id: "career", text: `Career interests: ${portfolioKnowledge.career.interests.join(", ")}`, metadata: { source: "career" } });

    await this.indexDocuments(docs);
  }
}

export const ragService = new RAGService();
