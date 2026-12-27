/** Dua lingkaran bertumpuk: bisnis klien dan mydigipals, bertemu di "go digital". */
export function PalsDiagram() {
  return (
    <div className="relative mx-auto w-full max-w-md overflow-hidden rounded-3xl border border-line bg-void shadow-glow-cyan">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-neon-grid"
      />
      <svg
        viewBox="0 0 400 280"
        role="img"
        aria-label="Bisnis kamu dan mydigipals bertemu untuk go digital"
        className="relative w-full"
        textAnchor="middle"
        fontSize="15"
      >
        <circle cx="142" cy="140" r="100" className="fill-surface/80 stroke-line" strokeWidth="1.5" />
        <circle cx="258" cy="140" r="100" className="fill-surface/80 stroke-line" strokeWidth="1.5" />
        {/* Irisan kedua lingkaran. */}
        <path
          d="M200 58.5A100 100 0 0 1 200 221.5A100 100 0 0 1 200 58.5Z"
          className="fill-neon"
        />
        <g className="fill-ink" fontWeight="600">
          <text x="98" y="136">Bisnis</text>
          <text x="98" y="155">kamu</text>
          <text x="302" y="145">mydigipals</text>
        </g>
        <g className="fill-void" fontWeight="700">
          <text x="200" y="136">go</text>
          <text x="200" y="155">digital</text>
        </g>
      </svg>
    </div>
  );
}
