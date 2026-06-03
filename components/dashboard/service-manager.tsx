"use client";

import { ArrowDown, ArrowUp, Edit3, Plus, Save, Trash2, X } from "lucide-react";
import { FormEvent, useMemo, useState } from "react";

import { ConfirmActionButton } from "@/components/dashboard/confirm-action-button";
import { DashboardEmptyState } from "@/components/dashboard/dashboard-empty-state";
import { DashboardSearch } from "@/components/dashboard/dashboard-search";
import { DashboardToast } from "@/components/dashboard/dashboard-toast";
import { ServiceRecord } from "@/lib/dashboard-admin-records";
import { matchesDashboardQuery } from "@/lib/dashboard-form-utils";

type ServiceManagerProps = {
  initialServices: ServiceRecord[];
  isDatabaseBacked: boolean;
};

const emptyService: ServiceRecord = {
  description: "",
  icon: "",
  id: "",
  order: 0,
  title: "",
};

type ApiResponse<T> = {
  data?: T;
  message?: string;
  success?: boolean;
};

export function ServiceManager({
  initialServices,
  isDatabaseBacked,
}: ServiceManagerProps) {
  const [services, setServices] = useState(initialServices);
  const [draft, setDraft] = useState<ServiceRecord>(emptyService);
  const [isSaving, setIsSaving] = useState(false);
  const [notice, setNotice] = useState("");
  const [noticeTone, setNoticeTone] = useState<"error" | "success">("success");
  const [searchQuery, setSearchQuery] = useState("");
  const isEditing = Boolean(draft.id);
  const visibleServices = useMemo(
    () =>
      services.filter((service) =>
        matchesDashboardQuery(
          service as unknown as Record<string, unknown>,
          searchQuery,
        ),
      ),
    [services, searchQuery],
  );

  function updateDraft(field: keyof ServiceRecord, value: ServiceRecord[keyof ServiceRecord]) {
    setDraft((current) => ({ ...current, [field]: value }));
  }

  async function submitService(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSaving(true);
    setNotice("");

    const response = await fetch(
      isEditing ? `/api/admin/services/${draft.id}` : "/api/admin/services",
      {
        body: JSON.stringify({
          description: draft.description,
          icon: draft.icon || undefined,
          order: draft.order,
          title: draft.title,
        }),
        headers: { "Content-Type": "application/json" },
        method: isEditing ? "PATCH" : "POST",
      },
    );
    const result = (await response.json()) as ApiResponse<ServiceRecord>;

    if (!response.ok || !result.success || !result.data) {
      setNoticeTone("error");
      setNotice(result.message ?? "Service save failed.");
      setIsSaving(false);
      return;
    }

    setServices((current) =>
      isEditing
        ? current.map((item) => (item.id === result.data?.id ? result.data : item))
        : [...current, result.data as ServiceRecord].sort((a, b) => a.order - b.order),
    );
    setDraft(emptyService);
    setNoticeTone("success");
    setNotice(isEditing ? "Service updated." : "Service created.");
    setIsSaving(false);
  }

  async function deleteService(service: ServiceRecord) {
    const response = await fetch(`/api/admin/services/${service.id}`, {
      method: "DELETE",
    });
    const result = (await response.json()) as ApiResponse<unknown>;

    if (!response.ok || !result.success) {
      setNoticeTone("error");
      setNotice(result.message ?? "Service delete failed.");
      return;
    }

    setServices((current) => current.filter((item) => item.id !== service.id));
    setNoticeTone("success");
    setNotice("Service deleted.");
  }

  async function reorderService(service: ServiceRecord, direction: "down" | "up") {
    const orderedServices = [...services].sort((a, b) => a.order - b.order);
    const currentIndex = orderedServices.findIndex((item) => item.id === service.id);
    const targetIndex = direction === "up" ? currentIndex - 1 : currentIndex + 1;
    const targetService = orderedServices[targetIndex];

    if (!targetService) {
      return;
    }

    const nextService = { ...service, order: targetService.order };
    const nextTarget = { ...targetService, order: service.order };
    const nextServices = services
      .map((item) => {
        if (item.id === service.id) return nextService;
        if (item.id === targetService.id) return nextTarget;
        return item;
      })
      .sort((a, b) => a.order - b.order);

    setServices(nextServices);

    if (!isDatabaseBacked) {
      setNoticeTone("success");
      setNotice("Service order updated locally.");
      return;
    }

    const responses = await Promise.all([
      fetch(`/api/admin/services/${service.id}`, {
        body: JSON.stringify({ order: nextService.order }),
        headers: { "Content-Type": "application/json" },
        method: "PATCH",
      }),
      fetch(`/api/admin/services/${targetService.id}`, {
        body: JSON.stringify({ order: nextTarget.order }),
        headers: { "Content-Type": "application/json" },
        method: "PATCH",
      }),
    ]);

    if (responses.some((response) => !response.ok)) {
      setNoticeTone("error");
      setNotice("Service reorder failed.");
      return;
    }

    setNoticeTone("success");
    setNotice("Service order updated.");
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
      <DashboardToast message={notice} tone={noticeTone} />
      <form className="space-y-4" onSubmit={submitService}>
        {!isDatabaseBacked ? (
          <p className="border border-amber-300/40 bg-amber-500/10 px-4 py-3 text-sm leading-6 text-amber-100">
            Database belum aktif. CRUD services siap setelah database tersedia.
          </p>
        ) : null}
        <input
          className="w-full rounded-sm border border-border-glow bg-space-black/60 px-3 py-3 text-sm outline-none focus:border-saturn-cyan"
          onChange={(event) => updateDraft("title", event.target.value)}
          placeholder="Service title"
          required
          value={draft.title}
        />
        <textarea
          className="min-h-28 w-full resize-none rounded-sm border border-border-glow bg-space-black/60 px-3 py-3 text-sm outline-none focus:border-saturn-cyan"
          onChange={(event) => updateDraft("description", event.target.value)}
          placeholder="Service description"
          required
          value={draft.description}
        />
        <div className="grid gap-4 sm:grid-cols-2">
          <input
            className="w-full rounded-sm border border-border-glow bg-space-black/60 px-3 py-3 text-sm outline-none focus:border-saturn-cyan"
            onChange={(event) => updateDraft("icon", event.target.value)}
            placeholder="Icon name"
            value={draft.icon}
          />
          <input
            className="w-full rounded-sm border border-border-glow bg-space-black/60 px-3 py-3 text-sm outline-none focus:border-saturn-cyan"
            min={0}
            onChange={(event) => updateDraft("order", Number(event.target.value))}
            type="number"
            value={draft.order}
          />
        </div>
        <div className="flex flex-wrap gap-3">
          <button
            className="font-label inline-flex items-center gap-2 rounded-sm bg-saturn-cyan px-4 py-3 text-xs font-bold uppercase tracking-[0.14em] text-cyan-950 disabled:opacity-60"
            disabled={isSaving}
            type="submit"
          >
            {isEditing ? <Save className="size-4" /> : <Plus className="size-4" />}
            {isSaving ? "Saving..." : isEditing ? "Update Service" : "Create Service"}
          </button>
          {isEditing ? (
            <button
              className="font-label inline-flex items-center gap-2 rounded-sm border border-border-glow px-4 py-3 text-xs font-bold uppercase tracking-[0.14em] text-muted-gray"
              onClick={() => setDraft(emptyService)}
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
          placeholder="Search title, icon, description, or order"
          value={searchQuery}
        />
        {visibleServices.length ? (
          <div className="dashboard-scrollbar max-w-full overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse text-left">
          <thead>
            <tr className="border-b border-border-glow">
              {["Title", "Icon", "Order", "Actions"].map((column) => (
                <th className="font-label px-3 py-3 text-xs uppercase tracking-[0.16em] text-muted-gray" key={column}>
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {visibleServices.map((service) => (
              <tr className="border-b border-slate-800/80" key={service.id}>
                <td className="px-3 py-4 text-sm text-star-white">{service.title}</td>
                <td className="px-3 py-4 text-sm text-muted-gray">{service.icon}</td>
                <td className="px-3 py-4 text-sm text-muted-gray">{service.order}</td>
                <td className="px-3 py-4">
                  <div className="flex gap-2">
                    <button className="rounded-sm border border-border-glow p-2 text-muted-gray" onClick={() => reorderService(service, "up")} type="button">
                      <ArrowUp className="size-4" />
                    </button>
                    <button className="rounded-sm border border-border-glow p-2 text-muted-gray" onClick={() => reorderService(service, "down")} type="button">
                      <ArrowDown className="size-4" />
                    </button>
                    <button className="rounded-sm border border-border-glow p-2 text-saturn-cyan" onClick={() => setDraft(service)} type="button">
                      <Edit3 className="size-4" />
                    </button>
                    <ConfirmActionButton
                      className="rounded-sm border border-red-400/40 p-2 text-red-200"
                      confirmLabel="Delete"
                      description={`Delete ${service.title}? This action cannot be undone.`}
                      onConfirm={() => deleteService(service)}
                      title="Delete Service"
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
            description="No services match the current search. Clear the search or create a new service."
            title="No Services Found"
          />
        )}
      </div>
    </div>
  );
}
