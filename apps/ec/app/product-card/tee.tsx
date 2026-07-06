import type { ReactNode } from "react";

export function Tee({ print }: { print: ReactNode }) {
  return (
    <svg
      viewBox="0 0 200 220"
      className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.04]"
      role="img"
      aria-hidden="true"
    >
      <path
        d="M63 22 L83 14 C88 26 112 26 117 14 L137 22 L173 46 L159 78 L140 66 L140 196 Q100 203 60 196 L60 66 L41 78 L27 46 Z"
        fill="#ffffff"
        stroke="#d4d4d8"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M83 14 C88 26 112 26 117 14"
        fill="none"
        stroke="#d4d4d8"
        strokeWidth="1.5"
      />
      <path
        d="M62 188 Q100 195 138 188"
        fill="none"
        stroke="#e4e4e7"
        strokeWidth="1"
        strokeDasharray="3 3"
      />
      <path d="M45 74 L59 64" stroke="#e4e4e7" strokeWidth="1" strokeDasharray="3 3" />
      <path d="M155 74 L141 64" stroke="#e4e4e7" strokeWidth="1" strokeDasharray="3 3" />
      {print}
    </svg>
  );
}

function PixelRainPrint() {
  const pixels: Array<[number, number, number, string?]> = [
    [76, 58, 0.9],
    [76, 70, 0.35],
    [87, 64, 0.6],
    [87, 82, 0.9],
    [98, 56, 0.25],
    [98, 74, 1, "var(--accent)"],
    [98, 92, 0.7],
    [109, 66, 0.85],
    [109, 88, 0.3],
    [120, 60, 0.5],
    [120, 78, 0.9],
  ];
  return (
    <g>
      {pixels.map(([x, y, opacity, fill]) => (
        <rect
          key={`${x}-${y}`}
          x={x}
          y={y}
          width="5"
          height="5"
          fill={fill ?? "#18181b"}
          opacity={fill ? 1 : opacity}
        />
      ))}
      <text
        x="100"
        y="112"
        textAnchor="middle"
        fontFamily="var(--font-geist-mono)"
        fontSize="4.5"
        letterSpacing="1.5"
        fill="#18181b"
      >
        HARUSAME.DEV
      </text>
    </g>
  );
}

function PromptPrint() {
  return (
    <g fontFamily="var(--font-geist-mono)">
      <rect
        x="73"
        y="56"
        width="54"
        height="36"
        rx="3"
        fill="#ffffff"
        stroke="#18181b"
        strokeWidth="1.2"
      />
      <line x1="73" y1="66" x2="127" y2="66" stroke="#18181b" strokeWidth="1" />
      <circle cx="79.5" cy="61" r="1.4" fill="#18181b" />
      <circle cx="85" cy="61" r="1.4" fill="#a1a1aa" />
      <circle cx="90.5" cy="61" r="1.4" fill="var(--accent)" />
      <text x="78" y="77.5" fontSize="5.8" fill="#18181b">
        $ harusame
      </text>
      <rect x="78" y="81" width="3.8" height="6.5" fill="var(--accent)" />
      <text
        x="100"
        y="104"
        textAnchor="middle"
        fontSize="4.5"
        letterSpacing="1.5"
        fill="#71717a"
      >
        harusame.dev
      </text>
    </g>
  );
}

function KanjiPrint() {
  return (
    <g>
      <line
        x1="100"
        y1="50"
        x2="100"
        y2="112"
        stroke="#d4d4d8"
        strokeWidth="0.8"
      />
      <text
        x="87"
        y="77"
        textAnchor="middle"
        fontSize="26"
        fontWeight="600"
        fill="#18181b"
      >
        春
      </text>
      <text
        x="113"
        y="103"
        textAnchor="middle"
        fontSize="26"
        fontWeight="600"
        fill="#18181b"
      >
        雨
      </text>
      <rect x="97.5" y="79" width="5" height="5" fill="var(--accent)" />
      <text
        x="100"
        y="124"
        textAnchor="middle"
        fontFamily="var(--font-geist-mono)"
        fontSize="4.5"
        letterSpacing="1"
        fill="#71717a"
      >
        harusame.dev
      </text>
    </g>
  );
}

export const prints: Record<string, ReactNode> = {
  "HRSM-001": <PixelRainPrint />,
  "HRSM-002": <PromptPrint />,
  "HRSM-003": <KanjiPrint />,
};
