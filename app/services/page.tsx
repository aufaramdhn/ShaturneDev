import type { Metadata } from "next";

import { PublicPageShell } from "@/components/layout/public-page-shell";
import { ServicesSection } from "@/components/sections/services-section";
import { getLandingContent } from "@/lib/landing-data";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Development services for modern websites, dashboards, APIs, and fullstack applications.",
};

export const revalidate = 60;

export default async function ServicesPage() {
  const { services } = await getLandingContent();

  return (
    <PublicPageShell>
      <main>
        <ServicesSection services={services} />
      </main>
    </PublicPageShell>
  );
}
