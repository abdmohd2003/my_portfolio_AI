"use client";

import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

/** Tiny client island: asks ChatWidget to open via a window event. */
export function OpenChatButton() {
  return (
    <Button
      type="button"
      size="sm"
      onClick={() => window.dispatchEvent(new Event("open-ai-chat"))}
    >
      <span className="md:hidden">Ask AI</span>
      <span className="hidden md:inline">Ask Abdullah AI</span>
      <ArrowRight className="h-4 w-4" aria-hidden="true" />
    </Button>
  );
}
