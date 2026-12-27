"use client";

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
  type TouchEvent,
} from "react";
import { automationCases, type AutomationIcon } from "@/content/automations";

const icons: Record<AutomationIcon, ReactNode> = {
  cart: (
    <>
      <path d="M3 4h2l2.4 10.2a1 1 0 0 0 1 .8h8.9a1 1 0 0 0 1-.8L20 8H6.2" />
      <circle cx="9" cy="19" r="1.5" />
      <circle cx="17" cy="19" r="1.5" />
    </>
  ),
  table: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="M3 10h18M3 15h18M9 4v16" />
    </>
  ),
  chat: <path d="M4 5h16v11H8l-4 4z" />,
  invoice: (
    <>
      <path d="M6 3h12v18l-3-2-3 2-3-2-3 2z" />
      <path d="M9.5 8h5M9.5 12h5" />
    </>
  ),
  bell: (
    <>
      <path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z" />
      <path d="M10 21h4" />
    </>
  ),
  box: (
    <>
      <path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z" />
      <path d="M4 7.5l8 4.5 8-4.5M12 12v9" />
    </>
  ),
  list: <path d="M4 6l1.5 1.5L8 5M4 12l1.5 1.5L8 11M4 18l1.5 1.5L8 17M12 6.5h8M12 12.5h8M12 18.5h8" />,
  calendar: (
    <>
      <rect x="4" y="5" width="16" height="15" rx="2" />
      <path d="M4 10h16M8 3v4M16 3v4" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </>
  ),
  chart: <path d="M4 20h16M7 16v-4M12 16V7M17 16v-6" />,
};

/**
 * Lama tiap contoh tampil sebelum berganti (ms). Kalau dipercepat, sesuaikan juga
 * `--flow-delay` di globals.css supaya langkah terakhir sempat menyala.
 */
const INTERVAL = 3000;

/** Jarak geser minimal (px) supaya dihitung sebagai swipe. */
const SWIPE_DISTANCE = 40;

const count = automationCases.length;

/** Posisi item di carousel: aktif, baru lewat (keluar ke kiri), atau menunggu di kanan. */
function slideClass(index: number, active: number) {
  const base =
    "col-start-1 row-start-1 transition-[opacity,translate,visibility] duration-500 ease-in-out motion-reduce:transition-none";
  if (index === active) return base;
  const isPrevious = index === (active - 1 + count) % count;
  return `${base} invisible opacity-0 ${isPrevious ? "-translate-x-4" : "translate-x-4"}`;
}

/**
 * Carousel hero: contoh alur otomasi yang berganti sendiri dan berulang terus.
 * Di tiap contoh, langkahnya menyala kuning satu per satu (`flow-*` di globals.css).
 * Di HP bisa digeser. Diam selama kursor di atas kartu (supaya sempat dibaca)
 * dan tidak berganti otomatis jika prefers-reduced-motion aktif.
 */
export function AutomationCarousel() {
  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState(false);
  const touchStartX = useRef<number | null>(null);

  // Timer dimulai ulang setiap kali contoh berganti, termasuk karena swipe.
  useEffect(() => {
    if (hovered) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setTimeout(() => setActive((active + 1) % count), INTERVAL);
    return () => clearTimeout(timer);
  }, [active, hovered]);

  function onTouchEnd(event: TouchEvent) {
    if (touchStartX.current === null) return;
    const distance = event.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(distance) < SWIPE_DISTANCE) return;
    setActive((active + (distance < 0 ? 1 : -1) + count) % count);
  }

  return (
    <section
      aria-label="Contoh alur otomasi"
      className="relative mx-auto w-full max-w-sm touch-pan-y rounded-3xl border border-line bg-surface/80 p-4 lg:p-5 shadow-glow-cyan"
      onPointerEnter={(event) => setHovered(event.pointerType === "mouse")}
      onPointerLeave={() => setHovered(false)}
      onTouchStart={(event) => {
        touchStartX.current = event.touches[0].clientX;
      }}
      onTouchEnd={onTouchEnd}
    >
      {/* Judul dan langkah ditumpuk di sel grid yang sama supaya tinggi kartu tidak berubah. */}
      <div className="grid">
        {automationCases.map((item, index) => (
          <p
            key={item.id}
            className={`text-md font-bold tracking-tight text-ink lg:text-lg ${slideClass(index, active)}`}
          >
            {item.title}
          </p>
        ))}
      </div>
      <p className="mt-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-neon-cyan">
        <span
          aria-hidden="true"
          className="h-2 w-2 animate-pulse rounded-full bg-neon-cyan motion-reduce:animate-none"
        />
        Berjalan otomatis
      </p>

      {/* Garis penghubung memanjang jika teks sebuah contoh lebih pendek. */}
      <div className="mt-4 grid">
        {automationCases.map((item, index) => (
          <ol
            key={item.id}
            aria-label={item.title}
            className={`flex flex-col ${slideClass(index, active)} ${
              index === active ? "flow-active" : ""
            }`}
          >
            {item.steps.map((step, stepIndex) => (
              <li
                key={step.title}
                style={{ "--i": stepIndex } as CSSProperties}
                className={stepIndex > 0 ? "flex grow flex-col" : undefined}
              >
                {stepIndex > 0 && (
                  <div
                    aria-hidden="true"
                    className="ml-7.5 flex min-h-5 w-px grow bg-line"
                  >
                    <span className="flow-line w-full bg-neon" />
                  </div>
                )}
                <div className="flow-card flex items-center gap-3 rounded-2xl border border-neon/50 bg-void p-3 shadow-glow-neon">
                  <span
                    aria-hidden="true"
                    className="flow-icon flex h-9 w-9 flex-none items-center justify-center rounded-xl bg-neon text-void"
                  >
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      {icons[step.icon]}
                    </svg>
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-ink">{step.title}</p>
                    <p className="text-xs text-muted">{step.detail}</p>
                  </div>
                  {stepIndex === item.steps.length - 1 && (
                    <span aria-hidden="true" className="flow-check ml-auto text-neon">
                      ✓
                    </span>
                  )}
                </div>
              </li>
            ))}
          </ol>
        ))}
      </div>
    </section>
  );
}
