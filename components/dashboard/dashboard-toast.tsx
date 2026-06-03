type DashboardToastProps = {
  message: string;
  tone?: "error" | "success";
};

export function DashboardToast({
  message,
  tone = "success",
}: DashboardToastProps) {
  if (!message) {
    return null;
  }

  return (
    <div
      className={
        tone === "success"
          ? "fixed right-5 top-5 z-[70] max-w-sm border border-saturn-cyan/40 bg-space-black/95 px-4 py-3 text-sm leading-6 text-cyan-100 shadow-[0_0_32px_rgba(34,211,238,0.2)]"
          : "fixed right-5 top-5 z-[70] max-w-sm border border-red-400/40 bg-space-black/95 px-4 py-3 text-sm leading-6 text-red-100 shadow-[0_0_32px_rgba(248,113,113,0.18)]"
      }
      role="status"
    >
      {message}
    </div>
  );
}
