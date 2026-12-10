/**
 * Reads a resume PDF from OUTSIDE the repository and writes the extracted
 * content into the private portfolio file (also outside the repository).
 *
 * Usage:
 *   bun run resume:sync                 # uses ~/resume.pdf
 *   bun run resume:sync ~/Desktop/cv.pdf
 *
 * The PDF and the private JSON never enter git.
 */
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { GoogleGenAI } from "@google/genai";
import { z } from "zod";

const DEFAULT_MODEL = "gemini-3.6-flash";
const DEFAULT_RESUME_PATH = path.join(os.homedir(), "resume.pdf");
const DEFAULT_DATA_PATH = path.join(os.homedir(), ".portfolio_data.json");

const resumeSchema = z.object({
  name: z.string().optional(),
  title: z.string().optional(),
  summary: z.string().optional(),
  skills: z
    .array(z.object({ category: z.string(), items: z.array(z.string()) }))
    .optional(),
  experience: z
    .array(
      z.object({
        company: z.string().optional(),
        role: z.string().optional(),
        period: z.string().optional(),
        location: z.string().optional(),
        summary: z.string().optional(),
        achievements: z.array(z.string()).optional(),
        technologies: z.array(z.string()).optional(),
      }),
    )
    .optional(),
  education: z.array(z.string()).optional(),
  certifications: z.array(z.string()).optional(),
});

type ResumeData = z.infer<typeof resumeSchema>;

const prompt = `
You read a resume PDF and return its content as JSON.

Rules:
- Use only facts written in the PDF. Never invent or guess.
- Keep the original wording where possible. Shorten long sentences, but keep the meaning.
- Use the exact section order of the resume for "experience".

Return JSON with this shape:
{
  "name": "full name",
  "title": "current job title or headline",
  "summary": "the resume summary or profile paragraph, 2 to 4 sentences",
  "skills": [{ "category": "Frontend", "items": ["React", "Next.js"] }],
  "experience": [
    {
      "company": "company name",
      "role": "job title",
      "period": "Oct 2025 - Jul 2026",
      "location": "city, country",
      "summary": "one or two sentences about the role",
      "achievements": ["one bullet from the resume", "another bullet"],
      "technologies": ["React", "Node.js"]
    }
  ],
  "education": ["degree, school, year"],
  "certifications": ["certificate name, issuer, year"]
}

Use an empty array when a section is missing. Return JSON only.
`.trim();

async function readJsonFile(filePath: string): Promise<Record<string, unknown>> {
  try {
    const raw = await fs.readFile(filePath, "utf-8");
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" ? (parsed as Record<string, unknown>) : {};
  } catch {
    return {};
  }
}

async function main() {
  const resumePath = path.resolve(process.argv[2] || process.env.RESUME_PDF_PATH || DEFAULT_RESUME_PATH);
  const dataPath = path.resolve(process.env.NEXT_PRIVATE_PORTFOLIO_PATH || DEFAULT_DATA_PATH);

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.error("GEMINI_API_KEY is missing. Add it to .env.local, then run again.");
    process.exit(1);
  }

  let pdfBytes: Buffer;
  try {
    pdfBytes = await fs.readFile(resumePath);
  } catch {
    console.error(`No resume PDF found at: ${resumePath}`);
    console.error(`Save your resume there, or pass the path: bun run resume:sync /path/to/resume.pdf`);
    process.exit(1);
  }

  if (pdfBytes.byteLength === 0) {
    console.error(`The file is empty: ${resumePath}`);
    process.exit(1);
  }

  console.log(`Reading resume: ${resumePath}`);
  console.log(`Using model:    ${process.env.GEMINI_MODEL || DEFAULT_MODEL}`);

  const client = new GoogleGenAI({ apiKey });
  const response = await client.models.generateContent({
    model: process.env.GEMINI_MODEL || DEFAULT_MODEL,
    contents: [
      { inlineData: { mimeType: "application/pdf", data: pdfBytes.toString("base64") } },
      { text: prompt },
    ],
    config: { responseMimeType: "application/json" },
  });

  const raw = response.text?.trim();
  if (!raw) {
    console.error("The model returned no text. Try again.");
    process.exit(1);
  }

  let parsed: ResumeData;
  try {
    parsed = resumeSchema.parse(JSON.parse(raw));
  } catch {
    console.error("The model did not return the expected JSON. Try again.");
    console.error(raw.slice(0, 500));
    process.exit(1);
  }

  const existing = await readJsonFile(dataPath);
  const merged: Record<string, unknown> = {
    ...existing,
    ...Object.fromEntries(Object.entries(parsed).filter(([, value]) => value !== undefined)),
    resumeSource: path.basename(resumePath),
    resumeUpdatedAt: new Date().toISOString(),
  };

  await fs.mkdir(path.dirname(dataPath), { recursive: true });
  await fs.writeFile(`${dataPath}.bak`, JSON.stringify(existing, null, 2), { mode: 0o600 }).catch(() => {});
  await fs.writeFile(dataPath, JSON.stringify(merged, null, 2), { mode: 0o600 });

  const count = (value: unknown) => (Array.isArray(value) ? value.length : 0);
  console.log("");
  console.log("Done. Private data updated.");
  console.log(`File:        ${dataPath}`);
  console.log(`Summary:     ${merged.summary ? "yes" : "no"}`);
  console.log(`Skill groups: ${count(merged.skills)}`);
  console.log(`Experience:  ${count(merged.experience)}`);
  console.log(`Education:   ${count(merged.education)}`);
  console.log("");
  console.log("Reload the site to see the new content.");
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
