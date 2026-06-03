"use client";

import { ReactNode, useState } from "react";

type ConfirmActionButtonProps = {
  children: ReactNode;
  className: string;
  confirmLabel?: string;
  description: string;
  onConfirm: () => void;
  title: string;
};

export function ConfirmActionButton({
  children,
  className,
  confirmLabel = "Confirm",
  description,
  onConfirm,
  title,
}: ConfirmActionButtonProps) {
  const [isOpen, setIsOpen] = useState(false);

  function confirm() {
    onConfirm();
    setIsOpen(false);
  }

  return (
    <>
      <button className={className} onClick={() => setIsOpen(true)} type="button">
        {children}
      </button>
      {isOpen ? (
        <div className="fixed inset-0 z-[80] flex items-center justify-center bg-space-black/78 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-lg border border-border-glow bg-slate-950 p-6 shadow-[0_0_48px_rgba(34,211,238,0.18)]">
            <h2 className="font-display text-xl font-semibold uppercase tracking-[0.08em] text-star-white">
              {title}
            </h2>
            <p className="mt-3 text-sm leading-6 text-muted-gray">
              {description}
            </p>
            <div className="mt-6 flex justify-end gap-3">
              <button
                className="font-label rounded-sm border border-border-glow px-4 py-3 text-xs font-bold uppercase tracking-[0.14em] text-muted-gray"
                onClick={() => setIsOpen(false)}
                type="button"
              >
                Cancel
              </button>
              <button
                className="font-label rounded-sm bg-red-300 px-4 py-3 text-xs font-bold uppercase tracking-[0.14em] text-red-950"
                onClick={confirm}
                type="button"
              >
                {confirmLabel}
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
