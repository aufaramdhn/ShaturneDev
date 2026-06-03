"use client";

import { Save } from "lucide-react";
import { FormEvent, useState } from "react";

import { DashboardToast } from "@/components/dashboard/dashboard-toast";

type SettingsDraft = {
  bio: string;
  githubUrl: string;
  name: string;
  profileImageUrl: string;
  siteUrl: string;
  status: string;
};

const defaultSettings: SettingsDraft = {
  bio: "Fullstack developer crafting modern, scalable, and visually engaging web experiences.",
  githubUrl: "https://github.com/shaturnedev",
  name: "ShaturneDev",
  profileImageUrl: "",
  siteUrl: "http://localhost:3000",
  status: "All systems operational",
};

const storageKey = "shaturnedev-dashboard-settings";

export function SettingsForm() {
  const [draft, setDraft] = useState<SettingsDraft>(() => {
    if (typeof window === "undefined") {
      return defaultSettings;
    }

    const savedSettings = window.localStorage.getItem(storageKey);

    return savedSettings
      ? (JSON.parse(savedSettings) as SettingsDraft)
      : defaultSettings;
  });
  const [notice, setNotice] = useState("");

  function updateDraft(field: keyof SettingsDraft, value: string) {
    setDraft((current) => ({
      ...current,
      [field]: value,
    }));
  }

  function submitSettings(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    window.localStorage.setItem(storageKey, JSON.stringify(draft));
    setNotice("Settings saved locally.");
  }

  return (
    <form className="grid gap-5 md:grid-cols-2" onSubmit={submitSettings}>
      <DashboardToast message={notice} />
      <label className="block space-y-2">
        <span className="font-label text-xs font-bold uppercase tracking-[0.16em] text-muted-gray">
          Profile Name
        </span>
        <input
          className="w-full rounded-sm border border-border-glow bg-space-black/70 px-4 py-3 text-star-white outline-none focus:border-saturn-cyan"
          onChange={(event) => updateDraft("name", event.target.value)}
          value={draft.name}
        />
      </label>
      <label className="block space-y-2">
        <span className="font-label text-xs font-bold uppercase tracking-[0.16em] text-muted-gray">
          Status
        </span>
        <input
          className="w-full rounded-sm border border-border-glow bg-space-black/70 px-4 py-3 text-star-white outline-none focus:border-saturn-cyan"
          onChange={(event) => updateDraft("status", event.target.value)}
          value={draft.status}
        />
      </label>
      <label className="block space-y-2">
        <span className="font-label text-xs font-bold uppercase tracking-[0.16em] text-muted-gray">
          Site URL
        </span>
        <input
          className="w-full rounded-sm border border-border-glow bg-space-black/70 px-4 py-3 text-star-white outline-none focus:border-saturn-cyan"
          onChange={(event) => updateDraft("siteUrl", event.target.value)}
          type="url"
          value={draft.siteUrl}
        />
      </label>
      <label className="block space-y-2">
        <span className="font-label text-xs font-bold uppercase tracking-[0.16em] text-muted-gray">
          GitHub URL
        </span>
        <input
          className="w-full rounded-sm border border-border-glow bg-space-black/70 px-4 py-3 text-star-white outline-none focus:border-saturn-cyan"
          onChange={(event) => updateDraft("githubUrl", event.target.value)}
          type="url"
          value={draft.githubUrl}
        />
      </label>
      <label className="block space-y-2 md:col-span-2">
        <span className="font-label text-xs font-bold uppercase tracking-[0.16em] text-muted-gray">
          Profile Image URL
        </span>
        <input
          className="w-full rounded-sm border border-border-glow bg-space-black/70 px-4 py-3 text-star-white outline-none focus:border-saturn-cyan"
          onChange={(event) =>
            updateDraft("profileImageUrl", event.target.value)
          }
          placeholder="https://..."
          type="url"
          value={draft.profileImageUrl}
        />
      </label>
      <label className="block space-y-2 md:col-span-2">
        <span className="font-label text-xs font-bold uppercase tracking-[0.16em] text-muted-gray">
          Short Bio
        </span>
        <textarea
          className="min-h-32 w-full resize-none rounded-sm border border-border-glow bg-space-black/70 px-4 py-3 text-star-white outline-none focus:border-saturn-cyan"
          onChange={(event) => updateDraft("bio", event.target.value)}
          value={draft.bio}
        />
      </label>
      <div className="md:col-span-2">
        <button
          className="font-label inline-flex items-center gap-2 rounded-sm bg-saturn-cyan px-5 py-3 text-xs font-bold uppercase tracking-[0.16em] text-cyan-950 shadow-[0_0_24px_rgba(34,211,238,0.28)]"
          type="submit"
        >
          <Save className="size-4" />
          Save Settings
        </button>
      </div>
    </form>
  );
}
