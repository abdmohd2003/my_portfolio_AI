import { portfolioKnowledge } from "@/ai/knowledge";

export function buildPortfolioAssistantPrompt(question: string) {
  const context = [
    `Profile: ${portfolioKnowledge.profile.name}, ${portfolioKnowledge.profile.title}, ${portfolioKnowledge.profile.positioning}`,
    `Technologies: ${portfolioKnowledge.profile.technologies.join(", ")}`,
    `Skills: ${portfolioKnowledge.skills.map((group) => `${group.category}: ${group.items.join(", ")}`).join("; ")}`,
    `Projects: ${portfolioKnowledge.projects.map((project) => `${project.title} - ${project.summary}`).join("; ")}`,
    `Career interests: ${portfolioKnowledge.career.interests.join(", ")}`,
    `Availability: ${portfolioKnowledge.profile.availability}`,
  ].join("\n");

  return `
You are Abdullah Muhammed's portfolio assistant.

Only answer using the portfolio knowledge below.
Do not invent facts, companies, technologies, achievements, education, or personal details.
If the information is unavailable, respond exactly:
"That information isn't currently available in Abdullah's portfolio."

Knowledge base:
${context}

User question:
${question}

Reply briefly, clearly, and professionally.
  `.trim();
}
