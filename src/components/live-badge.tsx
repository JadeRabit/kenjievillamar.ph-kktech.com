/**
 * System indicator shown automatically whenever a project has a live URL.
 * It is never stored or edited as content.
 */
export function LiveBadge({
  compact = false,
  className = "",
}: {
  compact?: boolean;
  className?: string;
}) {
  const sizeClasses = compact
    ? "gap-1 px-2 py-0.5 text-[8px]"
    : "gap-1.5 px-2.5 py-1 text-[9px]";

  return (
    <span
      className={`inline-flex items-center rounded-full border border-emerald-400/30 bg-emerald-400/10 font-mono font-medium uppercase tracking-[0.18em] text-emerald-300 ${sizeClasses} ${className}`}
    >
      <span aria-hidden="true" className="relative flex h-1.5 w-1.5">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
        <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
      </span>
      LIVE
    </span>
  );
}
