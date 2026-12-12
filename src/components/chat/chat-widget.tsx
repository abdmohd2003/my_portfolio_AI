"use client";

import { useEffect, useRef, useState } from "react";
import { MessageCircle, SendHorizontal, X } from "lucide-react";
import { ChatOrb } from "@/components/three/chat-orb";

type Message = {
  id: number;
  role: "assistant" | "user";
  text: string;
};

export function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      role: "assistant",
      text: "Hi! Ask me about Abdullah's skills, projects, experience, or availability.",
    },
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const logRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // The bottom dock dispatches this event to open the chat.
  useEffect(() => {
    const openChat = () => setIsOpen(true);
    window.addEventListener("open-ai-chat", openChat);
    return () => window.removeEventListener("open-ai-chat", openChat);
  }, []);

  // Keep the newest message in view (scroll the log itself, never the page).
  useEffect(() => {
    const log = logRef.current;
    if (log) {
      log.scrollTop = log.scrollHeight;
    }
  }, [messages, isLoading, isOpen]);

  useEffect(() => {
    if (isOpen) {
      inputRef.current?.focus();
    }
  }, [isOpen]);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmedQuestion = question.trim();
    if (!trimmedQuestion || isLoading) {
      return;
    }

    const nextUserMessage: Message = {
      id: Date.now(),
      role: "user",
      text: trimmedQuestion,
    };

    setMessages((current) => [...current, nextUserMessage]);
    setQuestion("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ question: trimmedQuestion }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Unable to answer right now.");
      }

      setMessages((current) => [
        ...current,
        {
          id: Date.now() + 1,
          role: "assistant",
          text: data.answer,
        },
      ]);
    } catch (error) {
      setMessages((current) => [
        ...current,
        {
          id: Date.now() + 2,
          role: "assistant",
          text: error instanceof Error ? error.message : "That information isn't currently available in Abdullah's portfolio.",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="fixed bottom-24 right-4 z-50 sm:right-6 lg:bottom-6">
      {isOpen ? (
        <div className="y2k-panel w-[min(92vw,420px)]">
          <div className="y2k-rim justify-between !py-2">
            <div className="flex items-center gap-3">
              <ChatOrb busy={isLoading} />
              <div className="space-y-0.5">
                <p className="font-mono text-[0.65rem] uppercase tracking-[0.2em] text-ink">
                  Ask Abdullah AI
                </p>
                <p className="font-mono text-[0.6rem] uppercase tracking-[0.2em] text-edge">
                  Portfolio assistant
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="y2k-btn y2k-btn--chrome h-11 w-11"
              aria-label="Close chatbot"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div
            ref={logRef}
            role="log"
            aria-live="polite"
            aria-label="Conversation with Abdullah AI"
            className="y2k-screen max-h-[min(420px,50vh)] space-y-3 overflow-y-auto p-4"
          >
            {messages.map((message) => (
              <div
                key={message.id}
                className={`max-w-[85%] px-3.5 py-3 text-sm leading-6 ${
                  message.role === "assistant"
                    ? "y2k-screen-card y2k-bubble--bot"
                    : "y2k-bubble--me ml-auto"
                }`}
              >
                <p className="font-mono text-[0.6rem] uppercase tracking-[0.2em] text-edge mb-2">
                  {message.role === "assistant" ? "AI" : "You"}
                </p>
                {message.text}
              </div>
            ))}

            {isLoading ? (
              <div className="flex items-center gap-3 font-mono text-sm uppercase tracking-[0.12em] text-cobalt-deep">
                <span className="y2k-eq" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                  <i />
                  <i />
                </span>
                Transmitting...
              </div>
            ) : null}
          </div>

          <form onSubmit={handleSubmit} className="border-t border-edge/40 p-3">
            <div className="flex gap-2">
              <input
                ref={inputRef}
                value={question}
                onChange={(event) => setQuestion(event.target.value)}
                placeholder="Ask about skills, projects, experience..."
                className="y2k-field h-12 min-w-0 flex-1 rounded-full px-4 text-sm"
                aria-label="Ask a question about Abdullah"
              />
              <button
                type="submit"
                disabled={isLoading || !question.trim()}
                className="y2k-btn y2k-btn--gel h-12 w-12 shrink-0"
                aria-label="Send question"
              >
                <SendHorizontal className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </form>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="y2k-btn y2k-btn--gel h-14 gap-3 pl-2 pr-5 text-xs"
          aria-label="Open AI assistant"
        >
          <span className="y2k-logo-orb !h-10 !w-10" aria-hidden="true">
            <MessageCircle className="h-5 w-5" />
          </span>
          <span className="hidden sm:inline">Ask Abdullah AI</span>
          <span className="sm:hidden">Ask AI</span>
        </button>
      )}
    </div>
  );
}
