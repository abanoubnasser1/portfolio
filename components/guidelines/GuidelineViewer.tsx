"use client";

import { useEffect, useRef, useState } from "react";
import type { PDFDocumentLoadingTask, PDFDocumentProxy } from "pdfjs-dist";

type PageSize = { width: number; height: number };

/**
 * Renders a PDF as a stack of pages in the normal page flow, so the book
 * scrolls with the page (one scroll) and the footer only appears after the
 * last page. Pages are drawn when they get close to the viewport.
 */
export default function GuidelineViewer({ src, title }: { src: string; title: string }) {
  const [doc, setDoc] = useState<PDFDocumentProxy | null>(null);
  const [sizes, setSizes] = useState<PageSize[]>([]);
  const [error, setError] = useState(false);

  useEffect(() => {
    let cancelled = false;
    let loading: PDFDocumentLoadingTask | null = null;
    (async () => {
      try {
        const pdfjs = await import("pdfjs-dist");
        pdfjs.GlobalWorkerOptions.workerSrc = new URL(
          "pdfjs-dist/build/pdf.worker.min.mjs",
          import.meta.url,
        ).toString();
        loading = pdfjs.getDocument({ url: src });
        const loaded = await loading.promise;
        const all: PageSize[] = [];
        for (let n = 1; n <= loaded.numPages; n++) {
          const vp = (await loaded.getPage(n)).getViewport({ scale: 1 });
          all.push({ width: vp.width, height: vp.height });
        }
        if (!cancelled) {
          setSizes(all);
          setDoc(loaded);
        }
      } catch {
        if (!cancelled) setError(true);
      }
    })();
    return () => {
      cancelled = true;
      loading?.destroy();
    };
  }, [src]);

  if (error) {
    return (
      <div className="flex flex-col items-center gap-4 py-24 text-center">
        <p className="text-zinc-400">The guidelines couldn&apos;t be displayed here.</p>
        <a href={src} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
          Open the PDF ↗
        </a>
      </div>
    );
  }

  if (!doc) {
    return (
      <div className="flex flex-col gap-4" aria-busy="true" aria-label={`Loading ${title}`}>
        {[0, 1].map((i) => (
          <div key={i} className="aspect-[16/9] w-full animate-pulse rounded-xl bg-zinc-900" />
        ))}
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4 md:gap-6" onContextMenu={(e) => e.preventDefault()}>
      {sizes.map((size, i) => (
        <PdfPage key={i} doc={doc} pageNumber={i + 1} size={size} label={`${title}, page ${i + 1}`} />
      ))}
    </div>
  );
}

function PdfPage({
  doc,
  pageNumber,
  size,
  label,
}: {
  doc: PDFDocumentProxy;
  pageNumber: number;
  size: PageSize;
  label: string;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [rendered, setRendered] = useState(false);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    let task: { cancel: () => void; promise: Promise<void> } | null = null;
    let done = false;

    const draw = async () => {
      if (done) return;
      done = true;
      const page = await doc.getPage(pageNumber);
      const cssWidth = wrap.clientWidth;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      const viewport = page.getViewport({ scale: (cssWidth / size.width) * ratio });
      const canvas = canvasRef.current;
      if (!canvas) return;
      canvas.width = Math.floor(viewport.width);
      canvas.height = Math.floor(viewport.height);
      task = page.render({ canvas, viewport });
      try {
        await task.promise;
        setRendered(true);
      } catch {
        /* cancelled */
      }
    };

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          io.disconnect();
          draw();
        }
      },
      { rootMargin: "1200px 0px" },
    );
    io.observe(wrap);
    return () => {
      io.disconnect();
      task?.cancel();
    };
  }, [doc, pageNumber, size.width]);

  return (
    <div
      ref={wrapRef}
      className="relative w-full overflow-hidden rounded-xl bg-zinc-900"
      style={{ aspectRatio: `${size.width} / ${size.height}` }}
    >
      <canvas
        ref={canvasRef}
        role="img"
        aria-label={label}
        className={`h-full w-full transition-opacity duration-500 ${rendered ? "opacity-100" : "opacity-0"}`}
      />
    </div>
  );
}
