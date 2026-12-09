import { portfolioKnowledge } from "@/ai/knowledge";
import { ragService } from "@/ai/services/rag.service";

async function buildDocsFromKnowledge() {
  const docs: Array<{ id: string; text: string; metadata?: Record<string, unknown> }> = [];

  // Profile
  docs.push({ id: "profile", text: `Profile: ${portfolioKnowledge.profile.name}\nTitle: ${portfolioKnowledge.profile.title}\nPositioning: ${portfolioKnowledge.profile.positioning}\nTechnologies: ${portfolioKnowledge.profile.technologies.join(", ")}`, metadata: { source: "profile" } });

  // Skills
  docs.push({ id: "skills", text: `Skills: ${portfolioKnowledge.skills.map((g) => `${g.category}: ${g.items.join(", ")}`).join("; ")}`, metadata: { source: "skills" } });

  // Experience
  portfolioKnowledge.experience.forEach((item, idx) => {
    docs.push({ id: `experience-${idx}`, text: `Role: ${item.role}\nCompany: ${item.company}\nPeriod: ${item.period}\nLocation: ${item.location}\nSummary: ${item.summary}`, metadata: { source: `experience-${idx}`, title: item.role } });
  });

  // Projects
  portfolioKnowledge.projects.forEach((p, idx) => {
    docs.push({ id: `project-${idx}`, text: `Title: ${p.title}\nSummary: ${p.summary}\nDescription: ${p.description}\nTags: ${p.tags.join(", ")}`, metadata: { source: `project-${idx}`, title: p.title } });
  });

  // Education
  docs.push({ id: "education", text: `Education: ${portfolioKnowledge.education.join("; ")}`, metadata: { source: "education" } });

  // Career
  docs.push({ id: "career", text: `Career interests: ${portfolioKnowledge.career.interests.join(", ")}`, metadata: { source: "career" } });

  return docs;
}

async function main() {
  const docs = await buildDocsFromKnowledge();
  await ragService.indexDocuments(docs);
  console.log(`Indexed ${docs.length} documents into the in-memory vector store.`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
