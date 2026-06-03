"use client";

import { MailCheck, Trash2 } from "lucide-react";
import { useMemo, useState } from "react";

import { ConfirmActionButton } from "@/components/dashboard/confirm-action-button";
import { DashboardEmptyState } from "@/components/dashboard/dashboard-empty-state";
import { DashboardSearch } from "@/components/dashboard/dashboard-search";
import { DashboardToast } from "@/components/dashboard/dashboard-toast";
import { MessageRecord } from "@/lib/dashboard-admin-records";
import { matchesDashboardQuery } from "@/lib/dashboard-form-utils";

type MessageManagerProps = {
  initialMessages: MessageRecord[];
  isDatabaseBacked: boolean;
};

type ApiResponse<T> = {
  data?: T;
  message?: string;
  success?: boolean;
};

export function MessageManager({
  initialMessages,
  isDatabaseBacked,
}: MessageManagerProps) {
  const [messages, setMessages] = useState(initialMessages);
  const [selectedMessage, setSelectedMessage] = useState<MessageRecord | null>(
    initialMessages[0] ?? null,
  );
  const [notice, setNotice] = useState("");
  const [noticeTone, setNoticeTone] = useState<"error" | "success">("success");
  const [searchQuery, setSearchQuery] = useState("");
  const visibleMessages = useMemo(
    () =>
      messages.filter((message) =>
        matchesDashboardQuery(
          message as unknown as Record<string, unknown>,
          searchQuery,
        ),
      ),
    [messages, searchQuery],
  );

  async function markAsRead(message: MessageRecord) {
    setNotice("");
    const response = await fetch(`/api/admin/messages/${message.id}/read`, {
      method: "PATCH",
    });
    const result = (await response.json()) as ApiResponse<MessageRecord>;

    if (!response.ok || !result.success || !result.data) {
      setNoticeTone("error");
      setNotice(result.message ?? "Failed to mark message as read.");
      return;
    }

    setMessages((current) =>
      current.map((item) =>
        item.id === message.id ? { ...item, isRead: true } : item,
      ),
    );
    setSelectedMessage((current) =>
      current?.id === message.id ? { ...current, isRead: true } : current,
    );
    setNoticeTone("success");
    setNotice("Message marked as read.");
  }

  async function deleteMessage(message: MessageRecord) {
    setNotice("");
    const response = await fetch(`/api/admin/messages/${message.id}`, {
      method: "DELETE",
    });
    const result = (await response.json()) as ApiResponse<unknown>;

    if (!response.ok || !result.success) {
      setNoticeTone("error");
      setNotice(result.message ?? "Failed to delete message.");
      return;
    }

    const nextMessages = messages.filter((item) => item.id !== message.id);
    setMessages(nextMessages);
    setSelectedMessage(nextMessages[0] ?? null);
    setNoticeTone("success");
    setNotice("Message deleted.");
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_minmax(320px,0.72fr)]">
      <DashboardToast message={notice} tone={noticeTone} />
      <div>
        {!isDatabaseBacked ? (
          <p className="mb-4 border border-amber-300/40 bg-amber-500/10 px-4 py-3 text-sm leading-6 text-amber-100">
            Database belum aktif. Inbox ini masih preview statis sampai contact
            form bisa menyimpan pesan ke database.
          </p>
        ) : null}
        <DashboardSearch
          onChange={setSearchQuery}
          placeholder="Search name, email, subject, status, or message"
          value={searchQuery}
        />
        {visibleMessages.length ? (
          <div className="dashboard-scrollbar max-w-full overflow-x-auto">
            <table className="w-full min-w-[760px] border-collapse text-left">
            <thead>
              <tr className="border-b border-border-glow">
                {["Name", "Email", "Subject", "Status", "Created", "Actions"].map(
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
              {visibleMessages.map((message) => (
                <tr className="border-b border-slate-800/80" key={message.id}>
                  <td className="px-3 py-4 text-sm text-star-white">
                    {message.name}
                  </td>
                  <td className="px-3 py-4 text-sm text-muted-gray">
                    {message.email}
                  </td>
                  <td className="px-3 py-4 text-sm text-muted-gray">
                    {message.subject}
                  </td>
                  <td className="px-3 py-4">
                    <span className="font-label border border-saturn-cyan/30 bg-saturn-cyan/10 px-2 py-1 text-[0.68rem] uppercase tracking-[0.12em] text-saturn-cyan">
                      {message.isRead ? "Read" : "Unread"}
                    </span>
                  </td>
                  <td className="px-3 py-4 text-sm text-muted-gray">
                    {message.createdAt}
                  </td>
                  <td className="px-3 py-4">
                    <div className="flex gap-2">
                      <button
                        className="rounded-sm border border-border-glow px-3 py-2 text-xs text-saturn-cyan"
                        onClick={() => setSelectedMessage(message)}
                        type="button"
                      >
                        View
                      </button>
                      <button
                        className="rounded-sm border border-border-glow p-2 text-saturn-cyan"
                        onClick={() => markAsRead(message)}
                        type="button"
                      >
                        <MailCheck className="size-4" />
                      </button>
                      <ConfirmActionButton
                        className="rounded-sm border border-red-400/40 p-2 text-red-200"
                        confirmLabel="Delete"
                        description={`Delete transmission from ${message.name}? This action cannot be undone.`}
                        onConfirm={() => deleteMessage(message)}
                        title="Delete Transmission"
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
            description="No messages match the current search. Clear the search or wait for new transmissions."
            title="No Messages Found"
          />
        )}
      </div>
      <aside className="rounded-lg border border-border-glow bg-space-black/40 p-5">
        {selectedMessage ? (
          <>
            <p className="font-label text-xs uppercase tracking-[0.16em] text-saturn-cyan">
              Selected Transmission
            </p>
            <h3 className="font-display mt-3 text-xl font-semibold uppercase tracking-[0.08em] text-star-white">
              {selectedMessage.subject}
            </h3>
            <p className="mt-2 text-sm text-muted-gray">
              {selectedMessage.name} / {selectedMessage.email}
            </p>
            <p className="mt-5 whitespace-pre-wrap text-sm leading-7 text-star-white">
              {selectedMessage.message}
            </p>
          </>
        ) : (
          <p className="text-sm text-muted-gray">No transmission selected.</p>
        )}
      </aside>
    </div>
  );
}
