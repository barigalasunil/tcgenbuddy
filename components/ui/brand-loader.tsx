/**
 * BrandLoader — animated TCGen-Buddy logo for loading states.
 *
 * Self-contained: the keyframes are inlined, so no Tailwind/CSS config is needed.
 * Respects `prefers-reduced-motion`.
 *
 * Usage:
 *   <BrandLoader />                                   // inline, 96px
 *   <BrandLoader size={160} label="Generating test cases…" />
 *   <BrandLoader fullScreen label="Starting TCGen-Buddy…" />
 */
import type { CSSProperties } from "react";

export interface BrandLoaderProps {
  /** Pixel size of the animated logo. Default 96. */
  size?: number;
  /** Optional caption shown under the logo (also used as the accessible label). */
  label?: string;
  /** Cover the whole viewport with a blurred backdrop. */
  fullScreen?: boolean;
  className?: string;
}

const CSS = `
.tcg-glow  { animation: tcg-glow 2.4s ease-in-out infinite; transform-box: fill-box; transform-origin: center; }
.tcg-track { opacity: .14; }
.tcg-orbit { transform-origin: 100px 100px; animation: tcg-spin 1.6s linear infinite; }
.tcg-mark  { transform-box: fill-box; transform-origin: center; animation: tcg-float 2.4s ease-in-out infinite; }
.tcg-tick  { stroke-dasharray: 1; animation: tcg-draw 2.4s cubic-bezier(.6,.05,.3,1) infinite; }
.tcg-spark { transform-box: fill-box; transform-origin: center; animation: tcg-twinkle 2.4s ease-in-out infinite; }
.tcg-spark2{ transform-box: fill-box; transform-origin: center; animation: tcg-twinkle 2.4s ease-in-out .5s infinite; }
@keyframes tcg-spin    { to { transform: rotate(360deg); } }
@keyframes tcg-glow    { 0%,100% { opacity: .55; transform: scale(.92); } 50% { opacity: 1; transform: scale(1.06); } }
@keyframes tcg-float   { 0%,100% { transform: translateY(1.5px) scale(.985); } 50% { transform: translateY(-2px) scale(1.02); } }
@keyframes tcg-draw    { 0% { stroke-dashoffset: 1; opacity: 0; } 6% { stroke-dashoffset: 1; opacity: 1; }
                         42% { stroke-dashoffset: 0; } 86% { stroke-dashoffset: 0; opacity: 1; } 100% { stroke-dashoffset: 0; opacity: 0; } }
@keyframes tcg-twinkle { 0%,100% { transform: scale(.55) rotate(0deg); opacity: .5; } 50% { transform: scale(1.2) rotate(90deg); opacity: 1; } }
@media (prefers-reduced-motion: reduce) {
  .tcg-glow,.tcg-orbit,.tcg-mark,.tcg-tick,.tcg-spark,.tcg-spark2 { animation: none; }
  .tcg-tick { stroke-dashoffset: 0; }
}
`;

const BUBBLE =
  "M34 8H94A26 26 0 0 1 120 34V78A26 26 0 0 1 94 104H64L40 122V104H34A26 26 0 0 1 8 78V34A26 26 0 0 1 34 8Z";

export function BrandLoader({ size = 96, label, fullScreen = false, className }: BrandLoaderProps) {
  const wrapper: CSSProperties = fullScreen
    ? {
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 16,
        background: "rgba(7, 11, 26, 0.82)",
        backdropFilter: "blur(8px)",
        WebkitBackdropFilter: "blur(8px)",
      }
    : { display: "inline-flex", flexDirection: "column", alignItems: "center", gap: 12 };

  return (
    <div role="status" aria-live="polite" aria-label={label ?? "Loading"} className={className} style={wrapper}>
      <style>{CSS}</style>
      <svg width={size} height={size} viewBox="0 0 200 200" aria-hidden="true">
        <defs>
          <linearGradient id="tcg-lg" x1="8" y1="8" x2="120" y2="122" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#8B5CF6" />
            <stop offset=".55" stopColor="#3B82F6" />
            <stop offset="1" stopColor="#22D3EE" />
          </linearGradient>
          <linearGradient id="tcg-lh" x1="0" y1="8" x2="0" y2="104" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#fff" stopOpacity=".30" />
            <stop offset=".55" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="tcg-lr" x1="12" y1="100" x2="188" y2="100" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#8B5CF6" />
            <stop offset="1" stopColor="#22D3EE" />
          </linearGradient>
          <radialGradient id="tcg-glowg" cx="100" cy="100" r="80" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#6D7CFF" stopOpacity=".45" />
            <stop offset="1" stopColor="#6D7CFF" stopOpacity="0" />
          </radialGradient>
        </defs>

        <circle className="tcg-glow" cx="100" cy="100" r="80" fill="url(#tcg-glowg)" />
        <circle className="tcg-track" cx="100" cy="100" r="88" fill="none" stroke="#8B9BFF" strokeWidth="4" />
        <circle
          className="tcg-orbit"
          cx="100"
          cy="100"
          r="88"
          fill="none"
          stroke="url(#tcg-lr)"
          strokeWidth="4.5"
          strokeLinecap="round"
          strokeDasharray="150 403"
        />

        <g transform="translate(36 34)">
          <g className="tcg-mark">
            <path d={BUBBLE} fill="url(#tcg-lg)" />
            <path d={BUBBLE} fill="url(#tcg-lh)" />
            <polyline
              className="tcg-tick"
              pathLength={1}
              points="32,62 51,81 82,46"
              fill="none"
              stroke="#fff"
              strokeWidth="11"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path className="tcg-spark" d="M98 17Q98 30 111 30Q98 30 98 43Q98 30 85 30Q98 30 98 17Z" fill="#fff" />
            <path
              className="tcg-spark2"
              d="M109 51Q109 57 115 57Q109 57 109 63Q109 57 103 57Q109 57 109 51Z"
              fill="#fff"
              fillOpacity=".85"
            />
          </g>
        </g>
      </svg>

      {label ? (
        <span
          style={{
            fontFamily: "ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Inter, sans-serif",
            fontSize: 14,
            fontWeight: 500,
            letterSpacing: ".01em",
            color: fullScreen ? "#C7D0FF" : "inherit",
          }}
        >
          {label}
        </span>
      ) : null}
    </div>
  );
}

export default BrandLoader;
