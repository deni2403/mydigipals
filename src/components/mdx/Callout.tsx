import type { ReactNode } from "react";

interface CalloutProps {
  title?: string;
  children: ReactNode;
}

/** Kotak sorotan di dalam MDX: <Callout title="Tip">...</Callout> */
export function Callout({ title, children }: CalloutProps) {
  return (
    <aside className="not-prose my-8 rounded-2xl border border-neon/30 bg-neon/5 p-5">
      {title && <p className="mb-1 font-semibold text-neon">{title}</p>}
      <div className="text-ink/90 [&>p]:m-0">{children}</div>
    </aside>
  );
}
