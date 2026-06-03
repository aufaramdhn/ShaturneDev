"use client";

import { LogOut } from "lucide-react";
import { signOut } from "next-auth/react";

export function LogoutButton() {
  return (
    <button
      className="font-label mt-5 flex w-full min-h-11 items-center justify-center gap-3 rounded-sm border border-border-glow px-3 py-3 text-xs font-bold uppercase tracking-[0.14em] text-muted-gray transition hover:border-red-300/50 hover:bg-red-400/10 hover:text-red-200 lg:mt-8 lg:justify-start"
      onClick={() => signOut({ callbackUrl: "/" })}
      type="button"
    >
      <LogOut className="size-4" />
      Logout
    </button>
  );
}
