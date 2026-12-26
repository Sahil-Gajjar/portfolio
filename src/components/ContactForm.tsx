"use client";

import { Send } from "lucide-react";
import { useState, type FormEvent } from "react";
import { site } from "@/data/site";

const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;
const field =
  "mt-2 w-full rounded-lg border border-[color-mix(in_srgb,var(--c-muted)_65%,var(--c-bg))] bg-bg px-4 py-3 text-text transition-colors focus:border-accent";

type Status = "idle" | "blank" | "sending" | "sent" | "email-app" | "error";
const messages: Record<Status, string> = {
  idle: "",
  blank: "Please fill in your name and message.",
  sending: "Sending your message…",
  sent: "Message sent. Thank you, I'll reply by email.",
  "email-app": "Your email app should now be open with the message. Press send there to finish.",
  error: `The message could not be sent. Please email me at ${site.email}.`,
};

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(
      [...new FormData(form)].map(([key, value]) => [key, String(value).trim()]),
    ) as Record<string, string>;

    // The browser accepts spaces as text, so check for real content here.
    if (!data.name || !data.message) {
      form.querySelector<HTMLElement>(data.name ? "[name=message]" : "[name=name]")?.focus();
      setStatus("blank");
      return;
    }
    const subject = `Portfolio message from ${data.name}`;

    // Until a key is added, use the visitor's own email app.
    if (!accessKey) {
      const body = `${data.message}\n\n${data.name}\n${data.email}`;
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      setStatus("email-app");
      return;
    }

    setStatus("sending");
    try {
      // Plain form data needs no extra CORS permission request.
      const body = new FormData();
      for (const [key, value] of Object.entries({ ...data, access_key: accessKey, subject })) body.append(key, value);
      const response = await fetch("https://api.web3forms.com/submit", { method: "POST", body });
      const result = await response.json();
      if (!response.ok || !result.success) throw new Error("Form service rejected the message");
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-5 rounded-2xl border border-line bg-surface p-6 sm:p-8">
      <label className="font-medium">
        Your name
        <input name="name" required maxLength={100} autoComplete="name" className={field} />
      </label>
      <label className="font-medium">
        Your email
        <input name="email" type="email" required maxLength={200} autoComplete="email" className={field} />
      </label>
      <label className="font-medium">
        Message
        <textarea name="message" required maxLength={5000} rows={6} data-lenis-prevent className={`${field} resize-y`} />
      </label>
      {/* Hidden from people. Bots that tick it are rejected by the form service. */}
      <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} aria-hidden="true" />
      <button
        type="submit"
        disabled={status === "sending"}
        className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-brand px-6 font-medium transition-[background-color,transform] duration-300 hover:bg-brand-hover active:scale-[0.97] disabled:opacity-60"
      >
        Send message <Send size={18} aria-hidden="true" />
      </button>
      <p role="status" className={status === "idle" ? "sr-only" : "text-accent"}>{messages[status]}</p>
    </form>
  );
}
