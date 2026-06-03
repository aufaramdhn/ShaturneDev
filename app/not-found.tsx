import Link from "next/link";

import { SystemState } from "@/components/shared/system-state";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-space-black text-star-white">
      <SystemState
        action={
          <Link
            className="font-label inline-flex rounded-sm bg-saturn-cyan px-5 py-3 text-xs font-bold uppercase tracking-[0.16em] text-cyan-950"
            href="/"
          >
            Return Home
          </Link>
        }
        description="The requested route is outside the current ShaturneDev orbit."
        eyebrow="404"
        title="Signal Not Found"
      />
    </main>
  );
}
