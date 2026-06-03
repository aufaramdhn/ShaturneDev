"use client";

import { Send } from "lucide-react";
import { FormEvent, useState } from "react";

import { SectionAtmosphere } from "@/components/shared/cosmic-ambience";
import { GlassPanel } from "@/components/shared/glass-panel";
import { SectionHeading } from "@/components/shared/section-heading";

type SubmitState = {
  message: string;
  type: "error" | "success";
} | null;

export function ContactSection() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitState, setSubmitState] = useState<SubmitState>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    setSubmitState(null);

    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = {
      name: String(formData.get("name") ?? ""),
      email: String(formData.get("email") ?? ""),
      subject: String(formData.get("subject") ?? ""),
      message: String(formData.get("message") ?? ""),
    };

    try {
      const response = await fetch("/api/contact", {
        body: JSON.stringify(payload),
        headers: {
          "Content-Type": "application/json",
        },
        method: "POST",
      });
      const result = (await response.json()) as {
        message?: string;
        success?: boolean;
      };

      if (!response.ok || !result.success) {
        setSubmitState({
          message: result.message ?? "Transmission failed. Please try again.",
          type: "error",
        });
        return;
      }

      form.reset();
      setSubmitState({
        message: "Transmission received. I will get back to you soon.",
        type: "success",
      });
    } catch {
      setSubmitState({
        message: "Transmission failed. Please check your connection.",
        type: "error",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section id="contact" className="reveal-section relative overflow-hidden px-6 py-24 md:px-16 md:py-32">
      <SectionAtmosphere variant="receiver" />
      <div className="relative z-[1] mx-auto max-w-3xl">
        <SectionHeading
          align="center"
          index="06"
          eyebrow="Communication"
          title="Start A Transmission"
          description="Have a project idea, collaboration, or question? Send a message and let the signal reach my orbit."
        />
        <GlassPanel className="transmission-panel mt-12 p-6 md:p-8">
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div className="grid gap-6 md:grid-cols-2">
              <label className="space-y-2">
                <span className="font-label text-xs font-bold uppercase tracking-[0.16em] text-muted-gray">
                  Your Name
                </span>
                <input
                  className="field-control w-full rounded-sm border border-border-glow bg-space-black/60 px-4 py-3 text-star-white outline-none placeholder:text-muted-gray/55 focus:border-saturn-cyan focus:ring-2 focus:ring-saturn-cyan/30"
                  name="name"
                  placeholder="Enter identification"
                  required
                  type="text"
                />
              </label>
              <label className="space-y-2">
                <span className="font-label text-xs font-bold uppercase tracking-[0.16em] text-muted-gray">
                  Email Address
                </span>
                <input
                  className="field-control w-full rounded-sm border border-border-glow bg-space-black/60 px-4 py-3 text-star-white outline-none placeholder:text-muted-gray/55 focus:border-saturn-cyan focus:ring-2 focus:ring-saturn-cyan/30"
                  name="email"
                  placeholder="system@domain.com"
                  required
                  type="email"
                />
              </label>
            </div>
            <label className="block space-y-2">
              <span className="font-label text-xs font-bold uppercase tracking-[0.16em] text-muted-gray">
                Subject
              </span>
              <input
                className="field-control w-full rounded-sm border border-border-glow bg-space-black/60 px-4 py-3 text-star-white outline-none placeholder:text-muted-gray/55 focus:border-saturn-cyan focus:ring-2 focus:ring-saturn-cyan/30"
                name="subject"
                placeholder="Project inquiry"
                required
                type="text"
              />
            </label>
            <label className="block space-y-2">
              <span className="font-label text-xs font-bold uppercase tracking-[0.16em] text-muted-gray">
                Message
              </span>
              <textarea
                className="field-control min-h-36 w-full resize-none rounded-sm border border-border-glow bg-space-black/60 px-4 py-3 text-star-white outline-none placeholder:text-muted-gray/55 focus:border-saturn-cyan focus:ring-2 focus:ring-saturn-cyan/30"
                name="message"
                placeholder="Enter message parameters..."
                required
              />
            </label>
            {submitState ? (
              <p
                className={
                  submitState.type === "success"
                    ? "border border-saturn-cyan/40 bg-saturn-cyan/10 px-4 py-3 text-sm leading-6 text-cyan-100"
                    : "border border-red-400/40 bg-red-950/25 px-4 py-3 text-sm leading-6 text-red-100"
                }
                role="status"
              >
                {submitState.message}
              </p>
            ) : null}
            <button
              className="hud-control font-label inline-flex w-full items-center justify-center gap-2 rounded-sm bg-saturn-cyan px-5 py-4 text-xs font-bold uppercase tracking-[0.18em] text-cyan-950 shadow-[0_0_24px_rgba(34,211,238,0.32)] transition hover:bg-cyan-100 hover:shadow-[0_0_34px_rgba(34,211,238,0.48)] disabled:cursor-not-allowed disabled:opacity-60"
              disabled={isSubmitting}
              type="submit"
            >
              <Send className="size-4" />
              {isSubmitting ? "Sending Signal..." : "Send Message"}
            </button>
          </form>
        </GlassPanel>
      </div>
    </section>
  );
}
