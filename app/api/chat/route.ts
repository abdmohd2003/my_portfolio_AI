import { NextResponse } from "next/server";
import { z } from "zod";

import { PortfolioChatService } from "@/ai/services/chat.service";
import { createRateLimiter, getClientIp } from "@/lib/rate-limit";

const requestSchema = z.object({
  question: z.string().trim().min(1).max(500),
});

const checkRateLimit = createRateLimiter(20);

export async function POST(request: Request) {
  if (!checkRateLimit(getClientIp(request))) {
    return NextResponse.json(
      { error: "Too many requests. Please wait a moment and try again." },
      { status: 429 },
    );
  }

  try {
    const body = await request.json();
    const parsed = requestSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json({ error: "Please provide a valid question." }, { status: 400 });
    }

    if (!process.env.GEMINI_API_KEY) {
      return NextResponse.json(
        { error: "The AI assistant is not configured yet. Add GEMINI_API_KEY to continue." },
        { status: 503 },
      );
    }

    const service = new PortfolioChatService();
    const answer = await service.answerQuestion(parsed.data.question);

    return NextResponse.json({ answer });
  } catch {
    return NextResponse.json(
      { error: "Something went wrong while answering your question." },
      { status: 500 },
    );
  }
}
