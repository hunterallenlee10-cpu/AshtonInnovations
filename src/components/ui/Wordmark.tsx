import Image from "next/image";

// Ashton's own logo (supplied by CJ, Dec 2026) beside the typeset name.
// scripts/make_logo.py cuts it out of its blueprint plate and adds a thin white
// keyline, so the black lettering reads on the dark hero and footer too.
export function Wordmark({ className = "", compact = false }: { className?: string; compact?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <Image
        src="/logo.webp"
        alt=""
        width={1656}
        height={525}
        priority
        unoptimized
        className="h-11 w-auto shrink-0"
      />
      <span className="font-sans text-[13px] font-semibold tracking-[0.22em] whitespace-nowrap max-[420px]:sr-only">
        ASHTON{compact ? "" : " INNOVATIONS"}
      </span>
    </span>
  );
}
