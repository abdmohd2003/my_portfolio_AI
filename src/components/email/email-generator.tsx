"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type FormState = {
  name: string;
  senderEmail: string;
  company?: string;
  role?: string;
  reason: string;
  additional?: string;
};

export default function EmailGenerator() {
  const [form, setForm] = useState<FormState>({ name: "", senderEmail: "", company: "", role: "", reason: "", additional: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{ subject: string; body: string } | null>(null);

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((s) => ({ ...s, [key]: value }));
  }

  async function handleGenerate(e?: React.FormEvent<HTMLFormElement>) {
    e?.preventDefault();
    setError(null);
    setResult(null);

    if (!form.name || !form.senderEmail || !form.reason) {
      setError("Please fill your name, email and a short reason.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data?.error || `Server responded with ${res.status}`);
      } else if (data?.email) {
        setResult(data.email);
      } else {
        setError("Unexpected response from server.");
      }
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : "Something went wrong while generating the email.";
      setError(message);
    } finally {
      setLoading(false);
    }
  }

  function copyToClipboard(text: string) {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(text);
    }
  }

  function openGmail() {
    if (!result) return;
    const subject = encodeURIComponent(result.subject);
    const body = encodeURIComponent(result.body);
    const mailto = `https://mail.google.com/mail/?view=cm&fs=1&su=${subject}&body=${body}`;
    window.open(mailto, "_blank");
  }

  return (
    <form onSubmit={handleGenerate} className="space-y-4">
      <div className="grid gap-4 md:grid-cols-2">
        <Input label="Name" placeholder="Your name" value={form.name} onChange={(e) => update("name", e.target.value)} />
        <Input label="Email" type="email" placeholder="Your email" value={form.senderEmail} onChange={(e) => update("senderEmail", e.target.value)} />
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Input label="Company" placeholder="Company name" value={form.company} onChange={(e) => update("company", e.target.value)} />
        <Input label="Role" placeholder="Your role" value={form.role} onChange={(e) => update("role", e.target.value)} />
      </div>

      <label className="block text-sm text-ink-soft">
        <span className="mb-2 block font-mono text-sm uppercase tracking-[0.14em] text-ink-soft">Message</span>
        <textarea
          rows={5}
          placeholder="Tell me about your project or opportunity"
          aria-label="Project message"
          value={form.reason}
          onChange={(e) => update("reason", e.target.value)}
          className="y2k-field px-4 py-3 text-base"
        />
      </label>

      <label className="block text-sm text-ink-soft">
        <span className="mb-2 block font-mono text-sm uppercase tracking-[0.14em] text-ink-soft">Additional context (optional)</span>
        <input
          placeholder="Optional details"
          value={form.additional}
          onChange={(e) => update("additional", e.target.value)}
          className="y2k-field h-12 px-4 text-base"
        />
      </label>

      {error && (
        <p role="alert" className="text-sm font-medium text-[#b3261e]">
          {error}
        </p>
      )}

      <div className="mt-2 flex items-center justify-end gap-3">
        <Button type="submit" size="lg" disabled={loading}>
          {loading ? "Generating…" : "Generate email"}
        </Button>
      </div>

      {result && (
        <div className="y2k-card mt-4 p-4">
          <h4 className="font-display text-sm font-bold text-ink">Preview</h4>
          <p className="mt-3 font-mono text-sm uppercase tracking-[0.14em] text-ink-soft">Subject</p>
          <div className="y2k-field mt-1 whitespace-pre-wrap p-3 text-sm">{result.subject}</div>

          <p className="mt-3 font-mono text-sm uppercase tracking-[0.14em] text-ink-soft">Body</p>
          <div className="y2k-field mt-1 whitespace-pre-wrap p-3 text-sm">{result.body}</div>

          <div className="mt-4 flex flex-wrap gap-2">
            <Button type="button" variant="secondary" onClick={() => copyToClipboard(result.subject)}>
              Copy subject
            </Button>
            <Button type="button" variant="secondary" onClick={() => copyToClipboard(result.body)}>
              Copy body
            </Button>
            <Button type="button" onClick={openGmail}>
              Open in Gmail
            </Button>
          </div>
        </div>
      )}
    </form>
  );
}
