"use client";

import { LogIn } from "lucide-react";
import { signIn } from "next-auth/react";
import { FormEvent, useState } from "react";

type LoginState = {
  message: string;
  type: "error" | "info";
} | null;

export function LoginForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [loginState, setLoginState] = useState<LoginState>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    setLoginState(null);

    const formData = new FormData(event.currentTarget);
    const email = String(formData.get("email") ?? "");
    const password = String(formData.get("password") ?? "");

    const result = await signIn("credentials", {
      email,
      password,
      redirect: false,
    });

    if (result?.ok) {
      setLoginState({
        message: "Access granted. Redirecting to Control Center...",
        type: "info",
      });
      window.location.assign("/dashboard");
      return;
    }

    setLoginState({
      message: "Access denied. Check your admin credentials and try again.",
      type: "error",
    });
    setIsSubmitting(false);
  }

  return (
    <form className="space-y-5" onSubmit={handleSubmit}>
      <label className="block space-y-2">
        <span className="font-label text-xs font-bold uppercase tracking-[0.16em] text-muted-gray">
          Email
        </span>
        <input
          className="w-full rounded-sm border border-border-glow bg-space-black/70 px-4 py-3 text-star-white outline-none transition placeholder:text-muted-gray/55 focus:border-saturn-cyan focus:ring-2 focus:ring-saturn-cyan/30"
          name="email"
          placeholder="Email address"
          required
          type="email"
        />
      </label>
      <label className="block space-y-2">
        <span className="font-label text-xs font-bold uppercase tracking-[0.16em] text-muted-gray">
          Password
        </span>
        <input
          className="w-full rounded-sm border border-border-glow bg-space-black/70 px-4 py-3 text-star-white outline-none transition placeholder:text-muted-gray/55 focus:border-saturn-cyan focus:ring-2 focus:ring-saturn-cyan/30"
          name="password"
          placeholder="Enter access key"
          required
          type="password"
        />
      </label>
      {loginState ? (
        <p
          className={
            loginState.type === "info"
              ? "border border-saturn-cyan/40 bg-saturn-cyan/10 px-4 py-3 text-sm leading-6 text-cyan-100"
              : "border border-red-400/40 bg-red-950/25 px-4 py-3 text-sm leading-6 text-red-100"
          }
          role="status"
        >
          {loginState.message}
        </p>
      ) : null}
      <button
        className="font-label inline-flex w-full items-center justify-center gap-2 rounded-sm bg-saturn-cyan px-4 py-4 text-xs font-bold uppercase tracking-[0.16em] text-cyan-950 shadow-[0_0_26px_rgba(34,211,238,0.3)] transition hover:bg-cyan-200 disabled:cursor-not-allowed disabled:opacity-60"
        disabled={isSubmitting}
        type="submit"
      >
        <LogIn className="size-4" />
        {isSubmitting ? "Authorizing..." : "Login"}
      </button>
    </form>
  );
}
