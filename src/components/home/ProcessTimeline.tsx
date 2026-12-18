"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { processSteps } from "@/content/process";

/**
 * Timeline langkah kerja: mendatar di desktop, menurun di HP dan tablet.
 * Garis dan titiknya menyala pelan satu per satu, sekali saja, begitu timeline
 * masuk layar (`timeline-*` di globals.css). Tanpa JavaScript atau dengan
 * prefers-reduced-motion, semuanya langsung tampil menyala.
 */
export function ProcessTimeline() {
  const listRef = useRef<HTMLOListElement>(null);
  const [state, setState] = useState<"waiting" | "playing">();
  const last = processSteps.length - 1;

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setState(entry.isIntersecting ? "playing" : "waiting");
        if (entry.isIntersecting) observer.disconnect();
      },
      // Mulai saat bagian atas timeline sudah naik 30% dari bawah layar.
      { rootMargin: "0px 0px -30% 0px" },
    );
    observer.observe(list);
    return () => observer.disconnect();
  }, []);

  return (
    <ol
      ref={listRef}
      data-timeline={state}
      className="grid lg:grid-cols-4 lg:gap-8"
    >
      {processSteps.map((step, index) => (
        <li
          key={step.label}
          style={{ "--i": index } as CSSProperties}
          className="relative pb-12 pl-10 last:pb-0 lg:pb-0 lg:pl-0 lg:pt-12"
        >
          {/* Ruas garis ke langkah berikutnya. Di desktop melewati gap-8 antar kolom. */}
          {index < last && (
            <span
              aria-hidden="true"
              className="absolute left-1.75 top-2.5 h-full w-0.75 bg-line lg:left-2 lg:top-1.75 lg:h-0.75 lg:w-[calc(100%+2rem)]"
            >
              <span className="timeline-fill absolute inset-0 bg-neon shadow-glow-neon" />
            </span>
          )}
          <span
            aria-hidden="true"
            className={`timeline-dot absolute left-0 top-0.5 h-4.25 w-4.25 rounded-full border-3 border-neon shadow-glow-neon lg:top-0 ${
              index === last ? "bg-neon" : "bg-surface"
            }`}
          />
          <p className="text-sm font-semibold tracking-wider text-neon-cyan">
            {step.label}
          </p>
          <h3 className="mt-2 text-base font-semibold text-balance text-ink sm:mt-3 sm:text-lg">
            {step.title}
          </h3>
          <p className="mt-2 max-w-md text-sm text-pretty text-muted">
            {step.description}
          </p>
        </li>
      ))}
    </ol>
  );
}
