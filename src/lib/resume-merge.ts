import type { ExperienceItem, SkillGroup } from "@/content/portfolio";
import type { PrivatePortfolio } from "@/lib/private-data";

/** Content taken from the private resume file. Empty lists mean "use the bundled content". */
export type ResumeContent = {
  summary: string | null;
  skills: SkillGroup[];
  experience: ExperienceItem[];
};

function cleanList(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value.map((item) => String(item).trim()).filter(Boolean);
}

function cleanText(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

export function mapPrivateSkills(data: PrivatePortfolio | null): SkillGroup[] {
  const groups = Array.isArray(data?.skills) ? data.skills : [];

  return groups
    .map((group) => ({
      title: cleanText(group?.category),
      items: cleanList(group?.items),
    }))
    .filter((group) => group.title && group.items.length > 0);
}

export function mapPrivateExperience(data: PrivatePortfolio | null): ExperienceItem[] {
  const items = Array.isArray(data?.experience) ? data.experience : [];

  return items
    .map((item) => ({
      company: cleanText(item?.company),
      role: cleanText(item?.role),
      location: cleanText(item?.location),
      period: cleanText(item?.period),
      description: cleanText(item?.summary),
      achievements: cleanList(item?.achievements),
      technologies: cleanList(item?.technologies),
    }))
    .filter((item) => item.role || item.company);
}

export function mergeResumeContent(data: PrivatePortfolio | null): ResumeContent {
  const summary = cleanText(data?.summary);

  return {
    summary: summary || null,
    skills: mapPrivateSkills(data),
    experience: mapPrivateExperience(data),
  };
}
