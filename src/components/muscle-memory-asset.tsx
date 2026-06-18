"use client";

import { useState } from "react";

export function MuscleMemoryAsset() {
  const [hoverKey, setHoverKey] = useState(0);

  const handleHover = () => setHoverKey((k) => k + 1);

  const keys = [
    { label: "J", cx: 90, cy: 10 },
    { label: "K", cx: 155, cy: 52 },
    { label: "E", cx: 90, cy: 94 },
    { label: "R", cx: 25, cy: 52 },
  ];

  return (
    <div
      className="relative flex items-center justify-center h-full w-full cursor-pointer"
      onMouseEnter={handleHover}
    >
      <svg width="180" height="104" viewBox="0 0 180 104" fill="none">
        {/* orbit ring */}
        <circle
          cx="90"
          cy="52"
          r="38"
          stroke="var(--muted-foreground)"
          strokeWidth="1"
          strokeOpacity="0.15"
          fill="none"
        />

        {/* connecting lines */}
        {keys.map((key) => (
          <line
            key={`line-${hoverKey}-${key.label}`}
            x1="90"
            y1="52"
            x2={key.cx}
            y2={key.cy}
            stroke="var(--muted-foreground)"
            strokeWidth="1"
            strokeOpacity="0.15"
          />
        ))}

        {/* brain */}
        <g transform="translate(90, 52) scale(1.4)">
          <path
            d="M0-16 C-8-16-14-10-14-2 C-20 0-24 6-24 12 C-24 20-18 26-10 28 C-8 36 0 40 8 40"
            stroke="var(--muted-foreground)"
            strokeWidth="1.5"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M0-16 C8-16 14-10 14-2 C20 0 24 6 24 12 C24 20 18 26 10 28 C8 36 0 40-8 40"
            stroke="var(--muted-foreground)"
            strokeWidth="1.5"
            strokeLinecap="round"
            fill="none"
          />
          <line
            x1="0"
            y1="-14"
            x2="0"
            y2="38"
            stroke="var(--muted-foreground)"
            strokeWidth="1"
            strokeOpacity="0.4"
          />
          <path
            d="M-6-4 C-10-4-12-1-10 2"
            stroke="var(--muted-foreground)"
            strokeWidth="1"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M6-4 C10-4 12-1 10 2"
            stroke="var(--muted-foreground)"
            strokeWidth="1"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M-4 10 C-2 12 2 12 4 10"
            stroke="var(--muted-foreground)"
            strokeWidth="1"
            strokeLinecap="round"
            fill="none"
          />
        </g>

        {/* keycaps */}
        {keys.map((key, i) => (
          <g key={`key-${hoverKey}-${key.label}`}>
            <rect
              x={key.cx - 13}
              y={key.cy - 10}
              width="26"
              height="20"
              rx="5"
              stroke="var(--muted-foreground)"
              strokeWidth="1.5"
              fill="none"
            />
            <text
              x={key.cx}
              y={key.cy + 4}
              textAnchor="middle"
              fill="var(--muted-foreground)"
              fontSize="11"
              fontFamily="monospace"
            >
              {key.label}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}
