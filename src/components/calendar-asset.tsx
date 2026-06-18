"use client";

export function CalendarAsset() {
  return (
    <div className="relative flex items-center justify-center h-full w-full">
      <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
        {/* calendar body */}
        <rect
          x="12"
          y="20"
          width="50"
          height="44"
          rx="4"
          stroke="var(--muted-foreground)"
          strokeWidth="2.5"
          fill="none"
        />
        {/* top bar */}
        <line
          x1="12"
          y1="32"
          x2="62"
          y2="32"
          stroke="var(--muted-foreground)"
          strokeWidth="2"
        />
        {/* rings */}
        <line
          x1="24"
          y1="14"
          x2="24"
          y2="24"
          stroke="var(--muted-foreground)"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <line
          x1="36"
          y1="14"
          x2="36"
          y2="24"
          stroke="var(--muted-foreground)"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <line
          x1="48"
          y1="14"
          x2="48"
          y2="24"
          stroke="var(--muted-foreground)"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        {/* grid dots */}
        {[0, 1, 2, 3].map((row) =>
          [0, 1, 2, 3].map((col) => (
            <rect
              key={`${row}-${col}`}
              x={20 + col * 10}
              y={38 + row * 8}
              width="4"
              height="4"
              rx="0.5"
              fill="var(--muted-foreground)"
              fillOpacity="0.4"
            />
          ))
        )}
        {/* checkmark badge */}
        <circle
          cx="58"
          cy="58"
          r="12"
          stroke="#F4A361"
          strokeWidth="2.5"
          fill="none"
        />
        <path
          d="M52 58 L56 62 L64 54"
          stroke="#F4A361"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </svg>
    </div>
  );
}
