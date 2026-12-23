import type { ReactNode } from "react";
import type { Product, VisualIcon } from "@/data/products";

/**
 * صورة المنتج مرسومة بالكامل بـ SVG و CSS — بدون أي ملفات صور خارجية.
 * كل منتج له أيقونة خطية بسيطة فوق تدرّج لوني ونقشة دوائر خفيفة.
 *
 * Product imagery drawn entirely with SVG/CSS — no external image files.
 * Each product gets a simple line icon over a gradient with a dot pattern.
 */

const iconPaths: Record<VisualIcon, ReactNode> = {
  headphones: (
    <>
      <path d="M14 42v-8a18 18 0 0 1 36 0v8" />
      <rect x="10" y="40" width="10" height="16" rx="4" />
      <rect x="44" y="40" width="10" height="16" rx="4" />
      <path d="M50 56a8 8 0 0 1-8 6h-6" />
    </>
  ),
  watch: (
    <>
      <path d="M26 6h12l-2 12H28L26 6Z" />
      <path d="M28 46h8l2 12H26l2-12Z" />
      <rect x="20" y="18" width="24" height="28" rx="7" />
      <path d="M32 26v7l5 3" />
    </>
  ),
  speaker: (
    <>
      <rect x="20" y="8" width="24" height="48" rx="8" />
      <circle cx="32" cy="40" r="8" />
      <circle cx="32" cy="40" r="2.5" />
      <circle cx="32" cy="18" r="3" />
    </>
  ),
  keyboard: (
    <>
      <rect x="6" y="20" width="52" height="24" rx="5" />
      <path d="M13 28h4M22 28h4M31 28h4M40 28h4M49 28h2M13 36h4M22 36h20M47 36h4" />
    </>
  ),
  lamp: (
    <>
      <path d="M24 10h16l6 16H18l6-16Z" />
      <path d="M32 26v22" />
      <path d="M20 56h24M32 48v8" />
      <path d="M14 34l-3 4M50 34l3 4" />
    </>
  ),
  kettle: (
    <>
      <path d="M22 24h20l3 30a4 4 0 0 1-4 4H23a4 4 0 0 1-4-4l3-30Z" />
      <path d="M42 30l10-6-2 12" />
      <path d="M22 32c-6 0-9-4-8-9" />
      <path d="M26 24v-4h12v4" />
    </>
  ),
  chair: (
    <>
      <path d="M20 8v24" />
      <path d="M20 32h26a6 6 0 0 1 6 6v2H20" />
      <path d="M24 40v14M48 40v14" />
      <path d="M20 18h14" />
    </>
  ),
  bottle: (
    <>
      <path d="M27 6h10v8l4 6v34a6 6 0 0 1-6 6h-6a6 6 0 0 1-6-6V20l4-6V6Z" />
      <path d="M23 34h18" />
    </>
  ),
  cream: (
    <>
      <rect x="14" y="26" width="36" height="28" rx="6" />
      <path d="M18 26v-6a4 4 0 0 1 4-4h20a4 4 0 0 1 4 4v6" />
      <path d="M24 40h16" />
    </>
  ),
  perfume: (
    <>
      <rect x="26" y="6" width="12" height="10" rx="2" />
      <path d="M29 16h6v6h-6z" />
      <rect x="18" y="22" width="28" height="34" rx="5" />
      <circle cx="32" cy="39" r="6" />
    </>
  ),
  mat: (
    <>
      <circle cx="22" cy="44" r="12" />
      <circle cx="22" cy="44" r="5" />
      <path d="M22 32h32v24H34" />
    </>
  ),
  dumbbell: (
    <>
      <path d="M22 32h20" />
      <rect x="8" y="20" width="7" height="24" rx="2" />
      <rect x="49" y="20" width="7" height="24" rx="2" />
      <rect x="16" y="14" width="7" height="36" rx="2" />
      <rect x="41" y="14" width="7" height="36" rx="2" />
    </>
  ),
  bag: (
    <>
      <path d="M18 58V26a14 14 0 0 1 28 0v32" />
      <path d="M14 58h36" />
      <rect x="24" y="38" width="16" height="14" rx="4" />
      <path d="M26 14a6 6 0 0 1 12 0" />
    </>
  ),
  shoes: (
    <>
      <path d="M8 44c10 0 16-2 22-8l6-7c4 5 10 8 20 9v8a4 4 0 0 1-4 4H12a4 4 0 0 1-4-4v-2Z" />
      <path d="M8 50h48M30 36l4 3M36 31l4 3" />
    </>
  ),
  sunglasses: (
    <>
      <circle cx="20" cy="36" r="11" />
      <circle cx="46" cy="36" r="11" />
      <path d="M31 32c2-2 4-2 6 0M9 32L6 22M57 32l3-10" />
    </>
  ),
  wallet: (
    <>
      <rect x="8" y="16" width="48" height="34" rx="6" />
      <path d="M8 26h48" />
      <circle cx="46" cy="39" r="3" />
    </>
  ),
};

interface ProductVisualProps {
  product: Product;
  /** Gallery variant: shifts the pattern and icon scale for a "second angle". */
  variant?: number;
  className?: string;
}

export default function ProductVisual({ product, variant = 0, className = "" }: ProductVisualProps) {
  const [from, to] = product.visual.gradient;
  const patternId = `dots-${product.id}-${variant}`;
  const scale = variant === 1 ? 1.25 : variant === 2 ? 0.8 : 1;
  const rotate = variant === 2 ? -8 : 0;

  return (
    <svg
      viewBox="0 0 320 240"
      role="img"
      aria-label={`رسم توضيحي تجريبي لمنتج ${product.name}`}
      className={className}
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id={`bg-${product.id}-${variant}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={from} />
          <stop offset="100%" stopColor={to} />
        </linearGradient>
        <pattern id={patternId} width="26" height="26" patternUnits="userSpaceOnUse">
          <circle cx="3" cy="3" r="2" fill="#ffffff" opacity="0.14" />
        </pattern>
      </defs>
      <rect width="320" height="240" fill={`url(#bg-${product.id}-${variant})`} />
      <rect width="320" height="240" fill={`url(#${patternId})`} />
      <circle cx="262" cy="34" r="70" fill="#ffffff" opacity="0.08" />
      <circle cx="40" cy="216" r="54" fill="#ffffff" opacity="0.08" />
      <g
        transform={`translate(160 120) rotate(${rotate}) scale(${scale}) translate(-32 -32)`}
        fill="none"
        stroke="#ffffff"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.95"
      >
        {iconPaths[product.visual.icon]}
      </g>
    </svg>
  );
}
