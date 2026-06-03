"use client";

import { ArrowDown, ArrowUp, Edit3, Plus, Save, Trash2, X } from "lucide-react";
import { FormEvent, useMemo, useState } from "react";

import { ConfirmActionButton } from "@/components/dashboard/confirm-action-button";
import { DashboardEmptyState } from "@/components/dashboard/dashboard-empty-state";
import { DashboardSearch } from "@/components/dashboard/dashboard-search";
import { DashboardToast } from "@/components/dashboard/dashboard-toast";
import { SkillRecord } from "@/lib/dashboard-admin-records";
import { matchesDashboardQuery } from "@/lib/dashboard-form-utils";

type SkillManagerProps = {
  initialSkills: SkillRecord[];
  isDatabaseBacked: boolean;
};

const emptySkill: SkillRecord = {
  category: "",
  icon: "",
  id: "",
  level: null,
  name: "",
  order: 0,
};

type ApiResponse<T> = {
  data?: T;
  message?: string;
  success?: boolean;
};

export function SkillManager({
  initialSkills,
  isDatabaseBacked,
}: SkillManagerProps) {
  const [skills, setSkills] = useState(initialSkills);
  const [draft, setDraft] = useState<SkillRecord>(emptySkill);
  const [isSaving, setIsSaving] = useState(false);
  const [notice, setNotice] = useState("");
  const [noticeTone, setNoticeTone] = useState<"error" | "success">("success");
  const [searchQuery, setSearchQuery] = useState("");
  const isEditing = Boolean(draft.id);
  const visibleSkills = useMemo(
    () =>
      skills.filter((skill) =>
        matchesDashboardQuery(
          skill as unknown as Record<string, unknown>,
          searchQuery,
        ),
      ),
    [skills, searchQuery],
  );

  function updateDraft(field: keyof SkillRecord, value: SkillRecord[keyof SkillRecord]) {
    setDraft((current) => ({
      ...current,
      [field]: value,
    }));
  }

  async function submitSkill(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSaving(true);
    setNotice("");

    const payload = {
      category: draft.category,
      icon: draft.icon || undefined,
      level: draft.level,
      name: draft.name,
      order: draft.order,
    };
    const response = await fetch(
      isEditing ? `/api/admin/skills/${draft.id}` : "/api/admin/skills",
      {
        body: JSON.stringify(payload),
        headers: { "Content-Type": "application/json" },
        method: isEditing ? "PATCH" : "POST",
      },
    );
    const result = (await response.json()) as ApiResponse<SkillRecord>;

    if (!response.ok || !result.success || !result.data) {
      setNoticeTone("error");
      setNotice(result.message ?? "Skill save failed.");
      setIsSaving(false);
      return;
    }

    setSkills((current) =>
      isEditing
        ? current.map((skill) => (skill.id === result.data?.id ? result.data : skill))
        : [...current, result.data as SkillRecord].sort((a, b) => a.order - b.order),
    );
    setDraft(emptySkill);
    setNoticeTone("success");
    setNotice(isEditing ? "Skill updated." : "Skill created.");
    setIsSaving(false);
  }

  async function deleteSkill(skill: SkillRecord) {
    setNotice("");
    const response = await fetch(`/api/admin/skills/${skill.id}`, {
      method: "DELETE",
    });
    const result = (await response.json()) as ApiResponse<unknown>;

    if (!response.ok || !result.success) {
      setNoticeTone("error");
      setNotice(result.message ?? "Skill delete failed.");
      return;
    }

    setSkills((current) => current.filter((item) => item.id !== skill.id));
    setNoticeTone("success");
    setNotice("Skill deleted.");
  }

  async function reorderSkill(skill: SkillRecord, direction: "down" | "up") {
    const orderedSkills = [...skills].sort((a, b) => a.order - b.order);
    const currentIndex = orderedSkills.findIndex((item) => item.id === skill.id);
    const targetIndex = direction === "up" ? currentIndex - 1 : currentIndex + 1;
    const targetSkill = orderedSkills[targetIndex];

    if (!targetSkill) {
      return;
    }

    const nextSkill = { ...skill, order: targetSkill.order };
    const nextTarget = { ...targetSkill, order: skill.order };
    const nextSkills = skills
      .map((item) => {
        if (item.id === skill.id) return nextSkill;
        if (item.id === targetSkill.id) return nextTarget;
        return item;
      })
      .sort((a, b) => a.order - b.order);

    setSkills(nextSkills);

    if (!isDatabaseBacked) {
      setNoticeTone("success");
      setNotice("Skill order updated locally.");
      return;
    }

    const responses = await Promise.all([
      fetch(`/api/admin/skills/${skill.id}`, {
        body: JSON.stringify({ order: nextSkill.order }),
        headers: { "Content-Type": "application/json" },
        method: "PATCH",
      }),
      fetch(`/api/admin/skills/${targetSkill.id}`, {
        body: JSON.stringify({ order: nextTarget.order }),
        headers: { "Content-Type": "application/json" },
        method: "PATCH",
      }),
    ]);

    if (responses.some((response) => !response.ok)) {
      setNoticeTone("error");
      setNotice("Skill reorder failed.");
      return;
    }

    setNoticeTone("success");
    setNotice("Skill order updated.");
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[minmax(0,0.78fr)_minmax(0,1.22fr)]">
      <DashboardToast message={notice} tone={noticeTone} />
      <form className="space-y-4" onSubmit={submitSkill}>
        {!isDatabaseBacked ? (
          <p className="border border-amber-300/40 bg-amber-500/10 px-4 py-3 text-sm leading-6 text-amber-100">
            Database belum aktif. CRUD akan aktif setelah env database dan seed
            selesai.
          </p>
        ) : null}
        <label className="block space-y-2">
          <span className="font-label text-xs uppercase tracking-[0.14em] text-muted-gray">
            Name
          </span>
          <input
            className="w-full rounded-sm border border-border-glow bg-space-black/60 px-3 py-3 text-sm outline-none focus:border-saturn-cyan"
            onChange={(event) => updateDraft("name", event.target.value)}
            required
            value={draft.name}
          />
        </label>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="space-y-2">
            <span className="font-label text-xs uppercase tracking-[0.14em] text-muted-gray">
              Category
            </span>
            <input
              className="w-full rounded-sm border border-border-glow bg-space-black/60 px-3 py-3 text-sm outline-none focus:border-saturn-cyan"
              onChange={(event) => updateDraft("category", event.target.value)}
              required
              value={draft.category}
            />
          </label>
          <label className="space-y-2">
            <span className="font-label text-xs uppercase tracking-[0.14em] text-muted-gray">
              Icon
            </span>
            <input
              className="w-full rounded-sm border border-border-glow bg-space-black/60 px-3 py-3 text-sm outline-none focus:border-saturn-cyan"
              onChange={(event) => updateDraft("icon", event.target.value)}
              value={draft.icon}
            />
          </label>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="space-y-2">
            <span className="font-label text-xs uppercase tracking-[0.14em] text-muted-gray">
              Level
            </span>
            <input
              className="w-full rounded-sm border border-border-glow bg-space-black/60 px-3 py-3 text-sm outline-none focus:border-saturn-cyan"
              max={100}
              min={0}
              onChange={(event) =>
                updateDraft(
                  "level",
                  event.target.value ? Number(event.target.value) : null,
                )
              }
              type="number"
              value={draft.level ?? ""}
            />
          </label>
          <label className="space-y-2">
            <span className="font-label text-xs uppercase tracking-[0.14em] text-muted-gray">
              Order
            </span>
            <input
              className="w-full rounded-sm border border-border-glow bg-space-black/60 px-3 py-3 text-sm outline-none focus:border-saturn-cyan"
              min={0}
              onChange={(event) => updateDraft("order", Number(event.target.value))}
              type="number"
              value={draft.order}
            />
          </label>
        </div>
        <div className="flex flex-wrap gap-3">
          <button
            className="font-label inline-flex items-center gap-2 rounded-sm bg-saturn-cyan px-4 py-3 text-xs font-bold uppercase tracking-[0.14em] text-cyan-950 disabled:opacity-60"
            disabled={isSaving}
            type="submit"
          >
            {isEditing ? <Save className="size-4" /> : <Plus className="size-4" />}
            {isSaving ? "Saving..." : isEditing ? "Update Skill" : "Create Skill"}
          </button>
          {isEditing ? (
            <button
              className="font-label inline-flex items-center gap-2 rounded-sm border border-border-glow px-4 py-3 text-xs font-bold uppercase tracking-[0.14em] text-muted-gray"
              onClick={() => setDraft(emptySkill)}
              type="button"
            >
              <X className="size-4" />
              Cancel
            </button>
          ) : null}
        </div>
      </form>
      <div>
        <DashboardSearch
          onChange={setSearchQuery}
          placeholder="Search name, category, icon, or level"
          value={searchQuery}
        />
        {visibleSkills.length ? (
          <div className="dashboard-scrollbar max-w-full overflow-x-auto">
            <table className="w-full min-w-[680px] border-collapse text-left">
              <thead>
                <tr className="border-b border-border-glow">
                  {["Name", "Category", "Level", "Order", "Actions"].map(
                    (column) => (
                      <th
                        className="font-label px-3 py-3 text-xs uppercase tracking-[0.16em] text-muted-gray"
                        key={column}
                      >
                        {column}
                      </th>
                    ),
                  )}
                </tr>
              </thead>
              <tbody>
                {visibleSkills.map((skill) => (
                  <tr className="border-b border-slate-800/80" key={skill.id}>
                    <td className="px-3 py-4 text-sm text-star-white">
                      {skill.name}
                    </td>
                    <td className="px-3 py-4 text-sm text-muted-gray">
                      {skill.category}
                    </td>
                    <td className="px-3 py-4 text-sm text-muted-gray">
                      {skill.level ?? "-"}
                    </td>
                    <td className="px-3 py-4 text-sm text-muted-gray">
                      {skill.order}
                    </td>
                    <td className="px-3 py-4">
                      <div className="flex gap-2">
                        <button
                          className="rounded-sm border border-border-glow p-2 text-muted-gray"
                          onClick={() => reorderSkill(skill, "up")}
                          type="button"
                        >
                          <ArrowUp className="size-4" />
                        </button>
                        <button
                          className="rounded-sm border border-border-glow p-2 text-muted-gray"
                          onClick={() => reorderSkill(skill, "down")}
                          type="button"
                        >
                          <ArrowDown className="size-4" />
                        </button>
                        <button
                          className="rounded-sm border border-border-glow p-2 text-saturn-cyan"
                          onClick={() => setDraft(skill)}
                          type="button"
                        >
                          <Edit3 className="size-4" />
                        </button>
                        <ConfirmActionButton
                          className="rounded-sm border border-red-400/40 p-2 text-red-200"
                          confirmLabel="Delete"
                          description={`Delete ${skill.name}? This action cannot be undone.`}
                          onConfirm={() => deleteSkill(skill)}
                          title="Delete Skill"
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
            description="No skills match the current search. Clear the search or create a new skill."
            title="No Skills Found"
          />
        )}
      </div>
    </div>
  );
}
