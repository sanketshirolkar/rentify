// src/components/FlashBanner.jsx
"use client";

import { useEffect, useState } from "react";

/**
 * Auto-dismiss flash banner.
 * Also clears the server cookie immediately so it won't appear on the next page.
 */
export default function FlashBanner({ message, type = "success", duration = 3500 }) {
  const [show, setShow] = useState(Boolean(message));

  // Clear the flash cookie on the server as soon as we display it (one-shot).
  useEffect(() => {
    let cleared = false;
    if (message) {
      // fire-and-forget; ignore errors
      fetch("/api/flash/clear", { method: "POST" }).catch(() => {});
      cleared = true;
    }
    return () => { if (!cleared) void 0; };
  }, [message]);

  // Auto-hide after `duration`
  useEffect(() => {
    if (!message) return;
    setShow(true);
    const id = setTimeout(() => setShow(false), duration);
    return () => clearTimeout(id);
  }, [message, duration]);

  if (!show || !message) return null;

  const styles =
    type === "error"
      ? "bg-red-50 text-red-700 border-red-200"
      : "bg-green-50 text-green-700 border-green-200";

  return (
    <div
      role="status"
      className={`fixed top-3 left-1/2 -translate-x-1/2 z-50 flex items-center gap-3 rounded-md border px-4 py-2 shadow ${styles}`}
    >
      <span className="text-sm">{message}</span>
      <button
        type="button"
        onClick={() => setShow(false)}
        className="text-xs underline opacity-80 hover:opacity-100"
        aria-label="Dismiss notification"
      >
        Dismiss
      </button>
    </div>
  );
}