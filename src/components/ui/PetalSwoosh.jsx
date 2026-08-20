export function PetalSwoosh({ className = "", opacity = 0.9, id = "petal" }) {
  const gold = `${id}Gold`;
  const silver = `${id}Silver`;
  return (
    <svg
      viewBox="0 0 600 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gold} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F8D890" />
          <stop offset="45%" stopColor="#C9A227" />
          <stop offset="100%" stopColor="#8B6420" />
        </linearGradient>
        <linearGradient id={silver} x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stopColor="#9AA3B2" />
          <stop offset="100%" stopColor="#E8EAEE" />
        </linearGradient>
      </defs>
      <path
        d="M40 150 C 120 40, 260 10, 300 70 C 340 10, 480 40, 560 150 C 430 200, 170 200, 40 150 Z"
        fill={`url(#${gold})`}
        opacity={opacity}
      />
      <path
        d="M70 155 C 150 70, 250 45, 300 95 C 350 45, 450 70, 530 155 C 410 185, 190 185, 70 155 Z"
        fill="none"
        stroke={`url(#${silver})`}
        strokeWidth="3"
        opacity="0.55"
      />
    </svg>
  );
}

export function PetalMark({ className = "h-8 w-8" }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="markGold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F8D890" />
          <stop offset="50%" stopColor="#C9A227" />
          <stop offset="100%" stopColor="#8B6420" />
        </linearGradient>
      </defs>
      <path
        d="M8 44 C 16 18, 32 8, 32 26 C 32 8, 48 18, 56 44 C 42 54, 22 54, 8 44 Z"
        fill="url(#markGold)"
      />
      <path
        d="M18 42 C 24 28, 32 24, 32 34 C 32 24, 40 28, 46 42"
        stroke="#F8D890"
        strokeWidth="1.6"
        fill="none"
        opacity="0.7"
      />
    </svg>
  );
}
