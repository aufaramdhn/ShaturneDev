import Link from "next/link";
import { ArrowLeft, LockKeyhole, RadioTower } from "lucide-react";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";

import { LoginForm } from "@/components/auth/login-form";
import { authOptions } from "@/lib/auth";

export const dynamic = "force-dynamic";

export default async function LoginPage() {
  const session = await getServerSession(authOptions);

  if (session) {
    redirect("/dashboard");
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-space-black px-6 py-8 text-star-white">
      <div className="star-field absolute inset-0 opacity-35" aria-hidden="true" />
      <div className="hud-grid absolute inset-0 opacity-[0.08]" aria-hidden="true" />
      <div className="relative mx-auto flex min-h-[calc(100vh-4rem)] max-w-6xl items-center justify-center">
        <Link
          href="/"
          className="font-label absolute left-0 top-0 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-muted-gray transition hover:text-saturn-cyan"
        >
          <ArrowLeft className="size-4" />
          Back to orbit
        </Link>
        <section className="w-full max-w-md rounded-lg border border-border-glow bg-slate-950/72 p-6 shadow-[0_0_48px_rgba(34,211,238,0.16)] backdrop-blur-xl md:p-8">
          <div className="mb-8 text-center">
            <div className="mx-auto mb-5 flex size-14 items-center justify-center rounded-sm border border-border-glow bg-saturn-cyan/10 text-saturn-cyan">
              <LockKeyhole className="size-6" />
            </div>
            <p className="font-label flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-saturn-cyan">
              <RadioTower className="size-4" />
              Secure Channel
            </p>
            <h1 className="font-display mt-3 text-3xl font-semibold uppercase tracking-[0.06em]">
              Enter Control Center
            </h1>
            <p className="mt-3 text-sm leading-6 text-muted-gray">
              Admin access only. Manage projects, skills, services, and
              incoming transmissions.
            </p>
          </div>
          <LoginForm />
        </section>
      </div>
    </main>
  );
}
