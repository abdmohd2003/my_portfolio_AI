import { NextResponse } from "next/server";
import { z } from "zod";

import { EmailGenerationService } from "@/ai/services/email-generation.service";
import { createRateLimiter, getClientIp } from "@/lib/rate-limit";

const requestSchema = z.object({
  name: z.string().trim().min(1).max(80),
  senderEmail: z.string().email(),
  company: z.string().trim().max(120).optional(),
  role: z.string().trim().max(120).optional(),
  reason: z.string().trim().min(10).max(1000),
  additional: z.string().trim().max(200).optional(),
});

const checkRateLimit = createRateLimiter(10);

export async function POST(request: Request) {
  if (!checkRateLimit(getClientIp(request))) {
    return NextResponse.json({ error: "Too many requests. Please wait and try again." }, { status: 429 });
  }

  try {
    const body = await request.json();
    const parsed = requestSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid input" }, { status: 400 });
    }

    if (!process.env.GEMINI_API_KEY) {
      return NextResponse.json({ error: "AI provider not configured" }, { status: 503 });
    }

    const service = new EmailGenerationService();
    const result = await service.generateEmail(parsed.data);

    if (!result) {
      return NextResponse.json({ error: "Failed to generate email" }, { status: 500 });
    }

    return NextResponse.json({ email: result });
  } catch (error: unknown) {
    console.error("/api/email handler error:", error);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
