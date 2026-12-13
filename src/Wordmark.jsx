// ── 워드마크 — 콜론만 주황색 ───────────────────────────────────
export default function Wordmark({ className = '' }) {
  return (
    <span className={`font-heading font-bold tracking-tight ${className}`}>
      Re<span className="text-accent">:</span>Frame
    </span>
  );
}
