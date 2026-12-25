import { useId } from "react";


const Logo = ({ size = 34 }: { size?: number }) => {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const gradId = `ma-grad-${uid}`;
  const maskId = `ma-mask-${uid}`;
  return (
    <svg
      width={size}
      height={size}
      viewBox="34 22 132 142"
      role="img"
      aria-label="Mohammad Ammar logo"
      style={{ display: "block", flexShrink: 0 }}
    >
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#7c3aed" />
          <stop offset="100%" stopColor="#d946ef" />
        </linearGradient>
        <mask id={maskId}>
          <rect width="200" height="200" fill="black" />
          <polyline
            points="49,151 49,49 100,99 151,49 151,151"
            fill="none"
            stroke="white"
            strokeWidth="17"
            strokeLinejoin="round"
          />
          {/* knockout so the A weaves over the M */}
          <polyline
            points="71,151 100,37 129,151"
            fill="none"
            stroke="black"
            strokeWidth="26"
            strokeLinejoin="round"
          />
          <polygon points="82,117 100,52 118,117" fill="black" />
        </mask>
      </defs>
      <rect width="200" height="200" fill={`url(#${gradId})`} mask={`url(#${maskId})`} />
      <polyline
        points="71,151 100,37 129,151"
        fill="none"
        stroke={`url(#${gradId})`}
        strokeWidth="15"
        strokeLinejoin="round"
      />
      <line x1="84" y1="117" x2="116" y2="117" stroke={`url(#${gradId})`} strokeWidth="8" />
    </svg>
  );
};

export default Logo;
