import fs from "fs/promises";
import path from "path";
import os from "os";

export type PrivatePortfolio = {
  name?: string;
  title?: string;
  contact?: { phone?: string; email?: string; linkedin?: string; github?: string };
  summary?: string;
  skills?: Array<{ category: string; items: string[] }>;
  experience?: Array<{
    company?: string;
    role?: string;
    period?: string;
    location?: string;
    summary?: string;
    achievements?: string[];
    technologies?: string[];
  }>;
  projects?: Array<{ title?: string; summary?: string; description?: string; tags?: string[]; url?: string }>;
  education?: string[];
  certifications?: string[];
  [k: string]: unknown;
};

const defaultPath = path.join(os.homedir(), ".portfolio_data.json");

export async function loadPrivatePortfolio(): Promise<PrivatePortfolio | null> {
  try {
    const filePath = process.env.NEXT_PRIVATE_PORTFOLIO_PATH || defaultPath;
    const raw = await fs.readFile(/* turbopackIgnore: true */ filePath, { encoding: "utf-8" });
    if (!raw) return null;
    try {
      const parsed = JSON.parse(raw) as PrivatePortfolio;
      return parsed;
    } catch (err) {
      // If the file is not valid JSON, ignore it and return null
      console.error("Failed to parse private portfolio JSON:", err);
      return null;
    }
  } catch {
    // File not found or not accessible
    return null;
  }
}
