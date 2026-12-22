import { memo } from "react";
import christmasTreeBg from "@/assets/christmas-tree-bg.jpg";

/**
 * Custom vector Santa cap — sits neatly over the header brand mark.
 */
export function SantaHat({ className = "size-7" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 56"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient id="santa-velvet" x1="12" y1="8" x2="48" y2="42" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#fb7185" />
          <stop offset="35%" stopColor="#e11d48" />
          <stop offset="100%" stopColor="#881337" />
        </linearGradient>
        <linearGradient id="santa-fur" x1="8" y1="36" x2="50" y2="48" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#cbd5e1" />
        </linearGradient>
        <radialGradient id="santa-pom" cx="0.35" cy="0.35" r="0.65">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#cbd5e1" />
        </radialGradient>
      </defs>

      <path
        d="M11 39C12 22 22 10 36 10C45 10 51 15 54 22C50 20 45 21 42 25C41 28 42 33 44 37L11 39Z"
        fill="url(#santa-velvet)"
      />
      <path
        d="M17 34C18 22 25 14 35 13C38 12.7 41 13.5 43 15C34 15 26 22 23 34H17Z"
        fill="#ffffff"
        fillOpacity="0.16"
      />
      <rect x="7" y="35" width="40" height="11" rx="5.5" fill="url(#santa-fur)" />
      <rect x="9" y="36.5" width="36" height="3" rx="1.5" fill="#ffffff" fillOpacity="0.7" />
      <circle cx="54" cy="24" r="6.5" fill="url(#santa-pom)" />
      <circle cx="52.5" cy="22.2" r="2.2" fill="#ffffff" fillOpacity="0.85" />
    </svg>
  );
}

type SnowflakeSpec = {
  left: string;
  size: number;
  duration: string;
  delay: string;
  opacity: number;
  drift: string;
};

const SNOWFLAKES: SnowflakeSpec[] = [
  { left: "4%", size: 2.5, duration: "15s", delay: "-2s", opacity: 0.35, drift: "22px" },
  { left: "9%", size: 3.5, duration: "19s", delay: "-11s", opacity: 0.45, drift: "-18px" },
  { left: "15%", size: 2, duration: "14s", delay: "-6s", opacity: 0.28, drift: "16px" },
  { left: "21%", size: 3, duration: "21s", delay: "-14s", opacity: 0.42, drift: "-24px" },
  { left: "27%", size: 2.5, duration: "16s", delay: "-4s", opacity: 0.32, drift: "26px" },
  { left: "34%", size: 4, duration: "23s", delay: "-9s", opacity: 0.5, drift: "-20px" },
  { left: "41%", size: 2, duration: "13s", delay: "-1s", opacity: 0.26, drift: "14px" },
  { left: "48%", size: 3, duration: "18s", delay: "-12s", opacity: 0.38, drift: "-28px" },
  { left: "55%", size: 2.5, duration: "17s", delay: "-7s", opacity: 0.34, drift: "20px" },
  { left: "62%", size: 3.5, duration: "22s", delay: "-16s", opacity: 0.46, drift: "-16px" },
  { left: "69%", size: 2, duration: "15s", delay: "-5s", opacity: 0.3, drift: "24px" },
  { left: "75%", size: 4, duration: "20s", delay: "-10s", opacity: 0.5, drift: "-22px" },
  { left: "82%", size: 2.5, duration: "16s", delay: "-3s", opacity: 0.35, drift: "18px" },
  { left: "89%", size: 3, duration: "19s", delay: "-13s", opacity: 0.42, drift: "-26px" },
  { left: "95%", size: 2.5, duration: "17s", delay: "-6s", opacity: 0.34, drift: "14px" },
];

const Snowfall = memo(function Snowfall() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[1] overflow-hidden select-none">
      {SNOWFLAKES.map((flake, idx) => (
        <span
          key={idx}
          className="snow-flake absolute -top-4 rounded-full bg-sky-100"
          style={
            {
              left: flake.left,
              width: `${flake.size}px`,
              height: `${flake.size}px`,
              opacity: flake.opacity,
              animationDuration: flake.duration,
              animationDelay: flake.delay,
              boxShadow: flake.size >= 3.5 ? "0 0 8px rgba(186, 230, 253, 0.5)" : "none",
              "--snow-drift": flake.drift,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
});

/**
 * Shared dark winter / Christmas atmosphere rendered behind all pages.
 * Uses a real dark atmospheric Christmas tree image blended into pitch black,
 * subtle radial lighting, architectural grid, and lightweight CSS snowfall.
 */
export function WinterBackdrop({ showGrid = true }: { showGrid?: boolean }) {
  return (
    <>
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none bg-[#050608]">
        {/* Anime-style dark winter Christmas tree blended seamlessly into pure black */}
        <img
          src={christmasTreeBg}
          alt=""
          className="absolute inset-0 h-full w-full object-cover object-center opacity-50 mix-blend-lighten"
          style={{
            maskImage: "radial-gradient(ellipse 86% 86% at 50% 52%, black 30%, transparent 86%)",
            WebkitMaskImage: "radial-gradient(ellipse 86% 86% at 50% 52%, black 30%, transparent 86%)",
          }}
        />

        {/* Subtle crimson & frost ambient washes */}
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 h-[480px] w-[980px] rounded-[50%] bg-[radial-gradient(circle,rgba(186,230,253,0.06),transparent_65%)] blur-3xl" />
        <div className="absolute top-32 -left-40 size-[460px] rounded-[50%] bg-[radial-gradient(circle,rgba(225,29,72,0.07),transparent_62%)] blur-3xl" />

        {showGrid && <div className="absolute inset-0 grid-bg opacity-45" />}

        {/* Dark vignette for effortless text contrast */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#050608]/85 via-[#050608]/45 to-[#050608]/35" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#050608] via-[#050608]/80 to-transparent" />
      </div>

      <Snowfall />
    </>
  );
}
