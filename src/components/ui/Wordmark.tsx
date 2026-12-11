import Image from "next/image";

// Ashton's own logo (supplied by CJ, Dec 2026) beside the typeset name.
// The logo carries its own light blueprint background, so it reads on both
// the dark hero and the plaster sections.
export function Wordmark({ className = "", compact = false }: { className?: string; compact?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <Image
        src="/logo.webp"
        alt=""
        width={540}
        height={169}
        priority
        unoptimized
        className="h-10 w-auto shrink-0"
      />
      <span className="font-sans text-[13px] font-semibold tracking-[0.22em] whitespace-nowrap max-[420px]:sr-only">
        ASHTON{compact ? "" : " INNOVATIONS"}
      </span>
    </span>
  );
}
