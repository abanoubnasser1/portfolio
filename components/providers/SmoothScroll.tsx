"use client";

import { ReactNode, useEffect } from "react";
import Lenis from "lenis";
import { usePathname } from "next/navigation";

export default function SmoothScroll({
  children,
}: {
  children: ReactNode;
}) {
  const pathname = usePathname();

  useEffect(() => {
    const lenis = new Lenis({
      autoRaf: true,
      duration: 0.8,
      smoothWheel: true,
    });

    // On every route change start at the top, unless the link points to a
    // section (e.g. /#services from the blog): then scroll there once the
    // page transition has rendered it.
    lenis.scrollTo(0, { immediate: true });
    window.scrollTo(0, 0);

    let timer: ReturnType<typeof setTimeout> | undefined;
    const hash = window.location.hash;
    if (hash.length > 1) {
      let tries = 0;
      const scrollToHash = () => {
        const target = document.getElementById(decodeURIComponent(hash.slice(1)));
        if (target) {
          lenis.scrollTo(target, { immediate: true, offset: -80 });
        } else if (tries++ < 20) {
          timer = setTimeout(scrollToHash, 100);
        }
      };
      timer = setTimeout(scrollToHash, 450);
    }

    return () => {
      if (timer) clearTimeout(timer);
      lenis.destroy();
    };
  }, [pathname]);

  return <>{children}</>;
}