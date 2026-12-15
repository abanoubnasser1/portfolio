"use client";

import { useEffect } from "react";

// Discourages casual inspection: blocks the right-click menu and the usual
// DevTools / view-source shortcuts. This is a deterrent only; anyone determined
// can still open DevTools from the browser menu.
const isEditable = (el: EventTarget | null) =>
  el instanceof HTMLElement &&
  (el.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(el.tagName));

export default function InspectGuard() {
  useEffect(() => {
    const onContextMenu = (e: MouseEvent) => {
      // Keep right-click inside form fields so people can still paste.
      if (!isEditable(e.target)) e.preventDefault();
    };

    const onKeyDown = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase();
      const mod = e.ctrlKey || e.metaKey;
      const blocked =
        key === "f12" ||
        // Ctrl+Shift+I/J/C (Windows/Linux), Cmd+Option+I/J/C (Mac)
        (mod && (e.shiftKey || e.altKey) && ["i", "j", "c"].includes(key)) ||
        // Ctrl+U / Cmd+Option+U: view source
        (mod && key === "u");
      if (blocked) {
        e.preventDefault();
        e.stopPropagation();
      }
    };

    document.addEventListener("contextmenu", onContextMenu);
    document.addEventListener("keydown", onKeyDown, true);
    return () => {
      document.removeEventListener("contextmenu", onContextMenu);
      document.removeEventListener("keydown", onKeyDown, true);
    };
  }, []);

  return null;
}
