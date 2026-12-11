import React from "react";

interface SonaraBrandLogoProps {
  size?: number;
  className?: string;
}

/**
 * Vector emblem faithful to Sonara's Android app icon:
 * warm alabaster squircle (#F6EFE6), crescent (#CE8D88),
 * inner terracotta half-disc (#B8603C), and three charcoal soundwaves (#2F2D2B).
 */
export default function SonaraBrandLogo({
  size = 28,
  className = "",
}: SonaraBrandLogoProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 100 100"
      width={size}
      height={size}
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      <rect
        x="1"
        y="1"
        width="98"
        height="98"
        rx="22"
        fill="#F6EFE6"
        stroke="#09090B"
        strokeOpacity="0.12"
        strokeWidth="2"
      />
      <path
        d="M64.5 31 A24 24 0 1 0 71 58 C60 66 39 63 38.5 47 C38 33 50 28 64.5 31 Z"
        fill="#CE8D88"
      />
      <path d="M54 41 A7.5 7.5 0 1 0 54 56 Z" fill="#B8603C" />
      <path
        d="M12 47.5 C24 43 32 45 43 47 C54 49 62 39 71 40.5 C78 41.8 83 47.5 88 46.5"
        fill="none"
        stroke="#2F2D2B"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M12 52.5 C24 47.5 32 49.5 43 51.5 C54 53.5 62 41.5 71 43 C78 44.3 83 51 88 50"
        fill="none"
        stroke="#2F2D2B"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M12 56.8 C23 51.8 33 54.5 43 56 C54 57.5 62 46.5 71 48 C78 49.3 83 55 88 54"
        fill="none"
        stroke="#2F2D2B"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}
