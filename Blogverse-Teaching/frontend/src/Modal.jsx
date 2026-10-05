import { useEffect } from "react";

export default function Modal({ open, title, children, onClose, actions }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && onClose?.();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 overscroll-contain flex items-center justify-center bg-[#202721]/40 p-6" onClick={onClose}>
      <div role="dialog" aria-modal="true" aria-label={title}
        className="rise w-full max-w-md rounded-lg border border-[#DDD9CC] bg-[#F6F5F0] p-8 shadow-xl"
        onClick={(e) => e.stopPropagation()}>
        <h2 className="font-heading text-2xl font-semibold">{title}</h2>
        <div className="mt-3 leading-relaxed text-[#4A524C]">{children}</div>
        <div className="mt-8 flex justify-end gap-3">{actions}</div>
      </div>
    </div>
  );
}
