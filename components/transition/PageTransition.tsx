"use client";
/// <reference types="react/canary" />
import { ViewTransition } from "react";
import { usePathname } from "next/navigation";

// Route changes run as React transitions. A tiny marker keyed by the path
// enters/exits on every navigation, which makes React start a browser View
// Transition; the whole screen (page, navbar and all) is then captured as one
// snapshot and blur-faded into the new page. Timing lives in globals.css
// (::view-transition-*). Browsers without support switch pages instantly.
export default function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  return (
    <>
      <ViewTransition key={pathname}>
        <span aria-hidden className="pointer-events-none fixed left-0 top-0 h-px w-px opacity-0" />
      </ViewTransition>
      {children}
    </>
  );
}
