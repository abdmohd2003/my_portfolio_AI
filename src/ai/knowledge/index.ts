import { careerKnowledge } from "@/ai/knowledge/career";
import { educationKnowledge } from "@/ai/knowledge/education";
import { experienceKnowledge } from "@/ai/knowledge/experience";
import { profileKnowledge } from "@/ai/knowledge/profile";
import { projectsKnowledge } from "@/ai/knowledge/projects";
import { skillsKnowledge } from "@/ai/knowledge/skills";

export const portfolioKnowledge = {
  profile: profileKnowledge,
  skills: skillsKnowledge,
  experience: experienceKnowledge,
  projects: projectsKnowledge,
  education: educationKnowledge,
  career: careerKnowledge,
  contact: {
    email: profileKnowledge.email,
    availability: profileKnowledge.availability,
    github: "https://github.com/abdmohd2003",
    linkedin: "https://www.linkedin.com/in/abdullah-mohd2003/",
    resume: "#",
  },
};

export function getPortfolioContext(question: string) {
  const normalized = question.toLowerCase();
  const relevantSections: string[] = [];

  if (/(react|next|javascript|typescript|tailwind|node|express|api|mongodb|postgres|prisma|mongoose)/.test(normalized)) {
    relevantSections.push(`Technologies: ${portfolioKnowledge.profile.technologies.join(", ")}`);
  }

  if (/(ai|llm|prompt|rag|chatbot|build|application)/.test(normalized)) {
    relevantSections.push(`AI focus: ${portfolioKnowledge.profile.focus.join(", ")}`);
  }

  if (/(skill|skills|frontend|backend|database|tool)/.test(normalized)) {
    relevantSections.push(`Skills: ${portfolioKnowledge.skills.map((group) => `${group.category}: ${group.items.join(", ")}`).join("; ")}`);
  }

  if (/(project|projects|crm|paytm|ecommerce|task|synapse|folio|admin|istore|role|incident)/.test(normalized)) {
    relevantSections.push(`Projects: ${portfolioKnowledge.projects.map((project) => `${project.title} - ${project.summary}`).join("; ")}`);
  }

  if (/(experience|work|role|company|career|job|opportunity)/.test(normalized)) {
    relevantSections.push(`Experience: ${portfolioKnowledge.experience.map((item) => `${item.role} at ${item.company} (${item.period}) - ${item.summary}`).join("; ")}`);
  }

  if (/(education|school|degree|university)/.test(normalized)) {
    relevantSections.push(`Education: ${portfolioKnowledge.education.join("; ")}`);
  }

  if (/(contact|email|linkedin|github|resume|available|availability)/.test(normalized)) {
    relevantSections.push(`Contact and availability: ${JSON.stringify(portfolioKnowledge.contact)}`);
  }

  if (/(careers?|interests?|focus)/.test(normalized)) {
    relevantSections.push(`Career interests: ${portfolioKnowledge.career.interests.join(", ")}`);
  }

  if (relevantSections.length === 0) {
    relevantSections.push(
      `Profile: ${portfolioKnowledge.profile.name}, ${portfolioKnowledge.profile.title}, ${portfolioKnowledge.profile.positioning}`,
    );
  }

  return relevantSections.join("\n\n");
}
