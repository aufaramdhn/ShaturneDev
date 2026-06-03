"use client";

import { Edit3, Plus, Save, Trash2, X } from "lucide-react";
import { FormEvent, useMemo, useState } from "react";

import { ConfirmActionButton } from "@/components/dashboard/confirm-action-button";
import { DashboardEmptyState } from "@/components/dashboard/dashboard-empty-state";
import { DashboardSearch } from "@/components/dashboard/dashboard-search";
import { DashboardToast } from "@/components/dashboard/dashboard-toast";
import { ExperienceRecord } from "@/lib/dashboard-admin-records";
import { matchesDashboardQuery } from "@/lib/dashboard-form-utils";

type ExperienceManagerProps = {
  initialExperiences: ExperienceRecord[];
  isDatabaseBacked: boolean;
};

const emptyExperience: ExperienceRecord = {
  company: "",
  description: "",
  endDate: "",
  id: "",
  isCurrent: false,
  startDate: "",
  title: "",
};

type ApiResponse<T> = {
  data?: T;
  message?: string;
  success?: boolean;
};

export function ExperienceManager({
  initialExperiences,
  isDatabaseBacked,
}: ExperienceManagerProps) {
  const [experiences, setExperiences] = useState(initialExperiences);
  const [draft, setDraft] = useState<ExperienceRecord>(emptyExperience);
  const [isSaving, setIsSaving] = useState(false);
  const [notice, setNotice] = useState("");
  const [noticeTone, setNoticeTone] = useState<"error" | "success">("success");
  const [searchQuery, setSearchQuery] = useState("");
  const isEditing = Boolean(draft.id);
  const visibleExperiences = useMemo(
    () =>
      experiences.filter((experience) =>
        matchesDashboardQuery(
          experience as unknown as Record<string, unknown>,
          searchQuery,
        ),
      ),
    [experiences, searchQuery],
  );

  function updateDraft(
    field: keyof ExperienceRecord,
    value: ExperienceRecord[keyof ExperienceRecord],
  ) {
    setDraft((current) => ({ ...current, [field]: value }));
  }

  async function submitExperience(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSaving(true);
    setNotice("");

    const response = await fetch(
      isEditing
        ? `/api/admin/experiences/${draft.id}`
        : "/api/admin/experiences",
      {
        body: JSON.stringify({
          company: draft.company || null,
          description: draft.description,
          endDate: draft.isCurrent ? null : draft.endDate || null,
          isCurrent: draft.isCurrent,
          startDate: draft.startDate || null,
          title: draft.title,
        }),
        headers: { "Content-Type": "application/json" },
        method: isEditing ? "PATCH" : "POST",
      },
    );
    const result = (await response.json()) as ApiResponse<ExperienceRecord>;

    if (!response.ok || !result.success || !result.data) {
      setNoticeTone("error");
      setNotice(result.message ?? "Experience save failed.");
      setIsSaving(false);
      return;
    }

    setExperiences((current) =>
      isEditing
        ? current.map((item) => (item.id === result.data?.id ? result.data : item))
        : [result.data as ExperienceRecord, ...current],
    );
    setDraft(emptyExperience);
    setNoticeTone("success");
    setNotice(isEditing ? "Experience updated." : "Experience created.");
    setIsSaving(false);
  }

  async function deleteExperience(experience: ExperienceRecord) {
    const response = await fetch(`/api/admin/experiences/${experience.id}`, {
      method: "DELETE",
    });
    const result = (await response.json()) as ApiResponse<unknown>;

    if (!response.ok || !result.success) {
      setNoticeTone("error");
      setNotice(result.message ?? "Experience delete failed.");
      return;
    }

    setExperiences((current) => current.filter((item) => item.id !== experience.id));
    setNoticeTone("success");
    setNotice("Experience deleted.");
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)]">
      <DashboardToast message={notice} tone={noticeTone} />
      <form className="space-y-4" onSubmit={submitExperience}>
        {!isDatabaseBacked ? (
          <p className="border border-amber-300/40 bg-amber-500/10 px-4 py-3 text-sm leading-6 text-amber-100">
            Database belum aktif. CRUD experiences siap setelah database tersedia.
          </p>
        ) : null}
        <input
          className="w-full rounded-sm border border-border-glow bg-space-black/60 px-3 py-3 text-sm outline-none focus:border-saturn-cyan"
          onChange={(event) => updateDraft("title", event.target.value)}
          placeholder="Experience title"
          required
          value={draft.title}
        />
        <input
          className="w-full rounded-sm border border-border-glow bg-space-black/60 px-3 py-3 text-sm outline-none focus:border-saturn-cyan"
          onChange={(event) => updateDraft("company", event.target.value)}
          placeholder="Company or context"
          value={draft.company}
        />
        <textarea
          className="min-h-28 w-full resize-none rounded-sm border border-border-glow bg-space-black/60 px-3 py-3 text-sm outline-none focus:border-saturn-cyan"
          onChange={(event) => updateDraft("description", event.target.value)}
          placeholder="Experience description"
          required
          value={draft.description}
        />
        <div className="grid gap-4 sm:grid-cols-2">
          <input
            className="w-full rounded-sm border border-border-glow bg-space-black/60 px-3 py-3 text-sm outline-none focus:border-saturn-cyan"
            onChange={(event) => updateDraft("startDate", event.target.value)}
            type="date"
            value={draft.startDate}
          />
          <input
            className="w-full rounded-sm border border-border-glow bg-space-black/60 px-3 py-3 text-sm outline-none focus:border-saturn-cyan disabled:opacity-50"
            disabled={draft.isCurrent}
            onChange={(event) => updateDraft("endDate", event.target.value)}
            type="date"
            value={draft.endDate}
          />
        </div>
        <label className="font-label flex items-center gap-3 text-xs uppercase tracking-[0.14em] text-muted-gray">
          <input
            checked={draft.isCurrent}
            className="size-4 accent-saturn-cyan"
            onChange={(event) => updateDraft("isCurrent", event.target.checked)}
            type="checkbox"
          />
          Current role / ongoing
        </label>
        <div className="flex flex-wrap gap-3">
          <button
            className="font-label inline-flex items-center gap-2 rounded-sm bg-saturn-cyan px-4 py-3 text-xs font-bold uppercase tracking-[0.14em] text-cyan-950 disabled:opacity-60"
            disabled={isSaving}
            type="submit"
          >
            {isEditing ? <Save className="size-4" /> : <Plus className="size-4" />}
            {isSaving ? "Saving..." : isEditing ? "Update Experience" : "Create Experience"}
          </button>
          {isEditing ? (
            <button className="font-label inline-flex items-center gap-2 rounded-sm border border-border-glow px-4 py-3 text-xs font-bold uppercase tracking-[0.14em] text-muted-gray" onClick={() => setDraft(emptyExperience)} type="button">
              <X className="size-4" />
              Cancel
            </button>
          ) : null}
        </div>
      </form>
      <div>
        <DashboardSearch
          onChange={setSearchQuery}
          placeholder="Search title, company, status, or description"
          value={searchQuery}
        />
        {visibleExperiences.length ? (
          <div className="dashboard-scrollbar max-w-full overflow-x-auto">
            <table className="w-full min-w-[720px] border-collapse text-left">
          <thead>
            <tr className="border-b border-border-glow">
              {["Title", "Company", "Status", "Actions"].map((column) => (
                <th className="font-label px-3 py-3 text-xs uppercase tracking-[0.16em] text-muted-gray" key={column}>
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {visibleExperiences.map((experience) => (
              <tr className="border-b border-slate-800/80" key={experience.id}>
                <td className="px-3 py-4 text-sm text-star-white">{experience.title}</td>
                <td className="px-3 py-4 text-sm text-muted-gray">{experience.company}</td>
                <td className="px-3 py-4 text-sm text-muted-gray">
                  {experience.isCurrent ? "Current" : "Archived"}
                </td>
                <td className="px-3 py-4">
                  <div className="flex gap-2">
                    <button className="rounded-sm border border-border-glow p-2 text-saturn-cyan" onClick={() => setDraft(experience)} type="button">
                      <Edit3 className="size-4" />
                    </button>
                    <ConfirmActionButton
                      className="rounded-sm border border-red-400/40 p-2 text-red-200"
                      confirmLabel="Delete"
                      description={`Delete ${experience.title}? This action cannot be undone.`}
                      onConfirm={() => deleteExperience(experience)}
                      title="Delete Experience"
                    >
                      <Trash2 className="size-4" />
                    </ConfirmActionButton>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
            </table>
          </div>
        ) : (
          <DashboardEmptyState
            description="No experiences match the current search. Clear the search or create a new journey log."
            title="No Experiences Found"
          />
        )}
      </div>
    </div>
  );
}
