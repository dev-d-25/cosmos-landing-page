"use client";

export function MailSparkleAsset() {
  return (
    <div className="relative flex items-center justify-center h-full w-full">
      <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
        {/* envelope */}
        <rect
          x="10"
          y="24"
          width="52"
          height="36"
          rx="4"
          stroke="var(--muted-foreground)"
          strokeWidth="2.5"
          fill="none"
        />
        {/* flap */}
        <path
          d="M10 28 L36 50 L62 28"
          stroke="var(--muted-foreground)"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        {/* sparkle */}
        <path
          d="M62 20 L64 14 L66 20 L72 22 L66 24 L64 30 L62 24 L56 22 Z"
          stroke="#F4A361"
          strokeWidth="2"
          strokeLinejoin="round"
          fill="none"
        />
      </svg>
    </div>
  );
}
