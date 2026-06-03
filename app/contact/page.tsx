import type { Metadata } from "next";

import { PublicPageShell } from "@/components/layout/public-page-shell";
import { ContactSection } from "@/components/sections/contact-section";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Open a two-way communication channel for project inquiries and collaboration.",
};

export default function ContactPage() {
  return (
    <PublicPageShell>
      <main>
        <ContactSection />
      </main>
    </PublicPageShell>
  );
}
