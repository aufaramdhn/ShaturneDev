"use client";

import { Edit3, Plus, Save, Trash2, X } from "lucide-react";
import { FormEvent, useMemo, useState } from "react";

import { ConfirmActionButton } from "@/components/dashboard/confirm-action-button";
import { DashboardEmptyState } from "@/components/dashboard/dashboard-empty-state";
import { DashboardSearch } from "@/components/dashboard/dashboard-search";
import { DashboardToast } from "@/components/dashboard/dashboard-toast";
import { ProjectRecord } from "@/lib/dashboard-admin-records";
import {
  formatProjectStatus,
  matchesDashboardQuery,
  splitTechStackInput,
} from "@/lib/dashboard-form-utils";

type ProjectManagerProps = {
  initialProjects: ProjectRecord[];
  isDatabaseBacked: boolean;
};

const emptyProject: ProjectRecord = {
  category: "",
  demoUrl: "",
  description: "",
  id: "",
  isFeatured: false,
  repoUrl: "",
  slug: "",
  status: "PUBLISHED",
  techStack: [],
  title: "",
  updatedAt: "",
};

type ApiResponse<T> = {
  data?: T;
  message?: string;
  success?: boolean;
};

export function ProjectManager({
  initialProjects,
  isDatabaseBacked,
}: ProjectManagerProps) {
  const [projects, setProjects] = useState(initialProjects);
  const [draft, setDraft] = useState<ProjectRecord>(emptyProject);
  const [isSaving, setIsSaving] = useState(false);
  const [notice, setNotice] = useState("");
  const [noticeTone, setNoticeTone] = useState<"error" | "success">("success");
  const [searchQuery, setSearchQuery] = useState("");
  const isEditing = Boolean(draft.id);

  const techStackInput = useMemo(() => draft.techStack.join(", "), [draft]);
  const visibleProjects = useMemo(
    () =>
      projects.filter((project) =>
        matchesDashboardQuery(
          project as unknown as Record<string, unknown>,
          searchQuery,
        ),
      ),
    [projects, searchQuery],
  );

  function updateDraft(field: keyof ProjectRecord, value: ProjectRecord[keyof ProjectRecord]) {
    setDraft((current) => ({
      ...current,
      [field]: value,
    }));
  }

  async function submitProject(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSaving(true);
    setNotice("");

    const payload = {
      category: draft.category || undefined,
      demoUrl: draft.demoUrl || undefined,
      description: draft.description,
      isFeatured: draft.isFeatured,
      repoUrl: draft.repoUrl || undefined,
      slug: draft.slug,
      status: draft.status,
      techStack: draft.techStack,
      title: draft.title,
    };

    const response = await fetch(
      isEditing ? `/api/admin/projects/${draft.id}` : "/api/admin/projects",
      {
        body: JSON.stringify(payload),
        headers: { "Content-Type": "application/json" },
        method: isEditing ? "PATCH" : "POST",
      },
    );
    const result = (await response.json()) as ApiResponse<ProjectRecord>;

    if (!response.ok || !result.success || !result.data) {
      setNoticeTone("error");
      setNotice(result.message ?? "Project save failed.");
      setIsSaving(false);
      return;
    }

    setProjects((current) =>
      isEditing
        ? current.map((project) =>
            project.id === result.data?.id ? result.data : project,
          )
        : [result.data as ProjectRecord, ...current],
    );
    setDraft(emptyProject);
    setNoticeTone("success");
    setNotice(isEditing ? "Project updated." : "Project created.");
    setIsSaving(false);
  }

  async function deleteProject(project: ProjectRecord) {
    setNotice("");
    const response = await fetch(`/api/admin/projects/${project.id}`, {
      method: "DELETE",
    });
    const result = (await response.json()) as ApiResponse<unknown>;

    if (!response.ok || !result.success) {
      setNoticeTone("error");
      setNotice(result.message ?? "Project delete failed.");
      return;
    }

    setProjects((current) => current.filter((item) => item.id !== project.id));
    setNoticeTone("success");
    setNotice("Project deleted.");
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
      <DashboardToast message={notice} tone={noticeTone} />
      <form className="space-y-4" onSubmit={submitProject}>
        {!isDatabaseBacked ? (
          <p className="border border-amber-300/40 bg-amber-500/10 px-4 py-3 text-sm leading-6 text-amber-100">
            Database belum aktif. Form siap dipakai, tapi simpan data butuh
            `DATABASE_URL`, `db:push`, dan `db:seed`.
          </p>
        ) : null}
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="space-y-2">
            <span className="font-label text-xs uppercase tracking-[0.14em] text-muted-gray">
              Title
            </span>
            <input
              className="w-full rounded-sm border border-border-glow bg-space-black/60 px-3 py-3 text-sm outline-none focus:border-saturn-cyan"
              onChange={(event) => updateDraft("title", event.target.value)}
              required
              value={draft.title}
            />
          </label>
          <label className="space-y-2">
            <span className="font-label text-xs uppercase tracking-[0.14em] text-muted-gray">
              Slug
            </span>
            <input
              className="w-full rounded-sm border border-border-glow bg-space-black/60 px-3 py-3 text-sm outline-none focus:border-saturn-cyan"
              onChange={(event) => updateDraft("slug", event.target.value)}
              required
              value={draft.slug}
            />
          </label>
        </div>
        <label className="block space-y-2">
          <span className="font-label text-xs uppercase tracking-[0.14em] text-muted-gray">
            Description
          </span>
          <textarea
            className="min-h-24 w-full resize-none rounded-sm border border-border-glow bg-space-black/60 px-3 py-3 text-sm outline-none focus:border-saturn-cyan"
            onChange={(event) => updateDraft("description", event.target.value)}
            required
            value={draft.description}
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
              value={draft.category}
            />
          </label>
          <label className="space-y-2">
            <span className="font-label text-xs uppercase tracking-[0.14em] text-muted-gray">
              Status
            </span>
            <select
              className="w-full rounded-sm border border-border-glow bg-space-black/60 px-3 py-3 text-sm outline-none focus:border-saturn-cyan"
              onChange={(event) =>
                updateDraft("status", event.target.value as ProjectRecord["status"])
              }
              value={draft.status}
            >
              <option value="PUBLISHED">Published</option>
              <option value="DRAFT">Draft</option>
              <option value="ARCHIVED">Archived</option>
            </select>
          </label>
        </div>
        <label className="block space-y-2">
          <span className="font-label text-xs uppercase tracking-[0.14em] text-muted-gray">
            Tech Stack
          </span>
          <input
            className="w-full rounded-sm border border-border-glow bg-space-black/60 px-3 py-3 text-sm outline-none focus:border-saturn-cyan"
            onChange={(event) =>
              updateDraft("techStack", splitTechStackInput(event.target.value))
            }
            placeholder="Next.js, TypeScript, Prisma"
            value={techStackInput}
          />
        </label>
        <div className="grid gap-4 sm:grid-cols-2">
          <input
            className="w-full rounded-sm border border-border-glow bg-space-black/60 px-3 py-3 text-sm outline-none focus:border-saturn-cyan"
            onChange={(event) => updateDraft("demoUrl", event.target.value)}
            placeholder="Live demo URL"
            type="url"
            value={draft.demoUrl}
          />
          <input
            className="w-full rounded-sm border border-border-glow bg-space-black/60 px-3 py-3 text-sm outline-none focus:border-saturn-cyan"
            onChange={(event) => updateDraft("repoUrl", event.target.value)}
            placeholder="Repository URL"
            type="url"
            value={draft.repoUrl}
          />
        </div>
        <label className="font-label flex items-center gap-3 text-xs uppercase tracking-[0.14em] text-muted-gray">
          <input
            checked={draft.isFeatured}
            className="size-4 accent-saturn-cyan"
            onChange={(event) => updateDraft("isFeatured", event.target.checked)}
            type="checkbox"
          />
          Featured project
        </label>
        <div className="flex flex-wrap gap-3">
          <button
            className="font-label inline-flex items-center gap-2 rounded-sm bg-saturn-cyan px-4 py-3 text-xs font-bold uppercase tracking-[0.14em] text-cyan-950 disabled:opacity-60"
            disabled={isSaving}
            type="submit"
          >
            {isEditing ? <Save className="size-4" /> : <Plus className="size-4" />}
            {isSaving ? "Saving..." : isEditing ? "Update Project" : "Create Project"}
          </button>
          {isEditing ? (
            <button
              className="font-label inline-flex items-center gap-2 rounded-sm border border-border-glow px-4 py-3 text-xs font-bold uppercase tracking-[0.14em] text-muted-gray"
              onClick={() => setDraft(emptyProject)}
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
          placeholder="Search title, category, status, or tech"
          value={searchQuery}
        />
        {visibleProjects.length ? (
          <div className="dashboard-scrollbar max-w-full overflow-x-auto">
            <table className="w-full min-w-[760px] border-collapse text-left">
              <thead>
                <tr className="border-b border-border-glow">
                  {["Title", "Category", "Status", "Featured", "Actions"].map(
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
                {visibleProjects.map((project) => (
                  <tr className="border-b border-slate-800/80" key={project.id}>
                    <td className="px-3 py-4 text-sm text-star-white">
                      {project.title}
                    </td>
                    <td className="px-3 py-4 text-sm text-muted-gray">
                      {project.category}
                    </td>
                    <td className="px-3 py-4">
                      <span className="font-label border border-saturn-cyan/30 bg-saturn-cyan/10 px-2 py-1 text-[0.68rem] uppercase tracking-[0.12em] text-saturn-cyan">
                        {formatProjectStatus(project.status)}
                      </span>
                    </td>
                    <td className="px-3 py-4 text-sm text-muted-gray">
                      {project.isFeatured ? "Yes" : "No"}
                    </td>
                    <td className="px-3 py-4">
                      <div className="flex gap-2">
                        <button
                          className="rounded-sm border border-border-glow p-2 text-saturn-cyan"
                          onClick={() => setDraft(project)}
                          type="button"
                        >
                          <Edit3 className="size-4" />
                        </button>
                        <ConfirmActionButton
                          className="rounded-sm border border-red-400/40 p-2 text-red-200"
                          confirmLabel="Delete"
                          description={`Delete ${project.title}? This action cannot be undone.`}
                          onConfirm={() => deleteProject(project)}
                          title="Delete Project"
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
            description="No projects match the current search. Clear the search or create a new project."
            title="No Projects Found"
          />
        )}
      </div>
    </div>
  );
}
