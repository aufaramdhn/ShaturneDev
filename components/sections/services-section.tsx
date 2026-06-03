import { CloudUpload, DatabaseZap, LayoutDashboard, MonitorCog, ServerCog } from "lucide-react";

import { SectionAtmosphere } from "@/components/shared/cosmic-ambience";
import { GlassPanel } from "@/components/shared/glass-panel";
import { SectionHeading } from "@/components/shared/section-heading";
import { LandingService } from "@/lib/landing-data";

const icons = {
  "cloud-upload": CloudUpload,
  "database-zap": DatabaseZap,
  "layout-dashboard": LayoutDashboard,
  "monitor-cog": MonitorCog,
  "server-cog": ServerCog,
};

type ServicesSectionProps = {
  services: LandingService[];
};

function getIcon(icon?: string | null) {
  return icons[icon as keyof typeof icons] ?? MonitorCog;
}

export function ServicesSection({ services }: ServicesSectionProps) {
  return (
    <section
      id="services"
      className="reveal-section relative overflow-hidden border-y border-border-glow bg-slate-950/30 px-6 py-24 md:px-16 md:py-32"
    >
      <SectionAtmosphere variant="constellation" />
      <div className="relative z-[1] mx-auto max-w-[1440px]">
        <SectionHeading
          align="center"
          index="04"
          eyebrow="Services"
          title="Development Services"
          description="Services I can provide for building modern websites, dashboards, APIs, and fullstack applications."
        />
        <div className="service-grid mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-5">
          {services.map((service) => {
            const Icon = getIcon(service.icon);

            return (
              <GlassPanel key={service.title} className="service-node group p-6">
                <div className="service-node-icon mb-6 flex size-12 items-center justify-center border border-border-glow bg-space-black/55">
                  <Icon className="size-6 text-saturn-cyan" />
                </div>
                <h3 className="font-display text-lg font-semibold uppercase tracking-[0.08em] text-star-white">
                  {service.title}
                </h3>
                <p className="mt-4 text-sm leading-7 text-muted-gray">
                  {service.description}
                </p>
              </GlassPanel>
            );
          })}
        </div>
      </div>
    </section>
  );
}
