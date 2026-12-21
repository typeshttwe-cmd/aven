import type { Ingredient, Layer } from "./menu";

const colors: Record<Ingredient, string> = {
  espresso: "#4a2415",
  lapte: "#f3dfc1",
  spumă: "#ffffff",
  apă: "#bfe0ea",
  ovăz: "#e6c998",
  ciocolată: "#6d3320",
  ceai: "#e0a02c",
  gheață: "#dff1f6",
};

const FULL_CUP = 10;
const TOP = 8;
const BOTTOM = 92;

type CupProps = { id: string; layers: Layer[]; className?: string };

export function Cup({ id, layers, className }: CupProps) {
  const unit = (BOTTOM - TOP) / FULL_CUP;
  const placed = layers.map((layer, index) => {
    const below = layers
      .slice(0, index)
      .reduce((sum, item) => sum + item.parts, 0);
    const height = layer.parts * unit;
    return { ...layer, height, y: BOTTOM - below * unit - height };
  });

  return (
    <svg viewBox="0 0 128 95" className={className} aria-hidden="true">
      <clipPath id={id}>
        <path d="M8 8h84l-7 66a20 20 0 0 1-20 18H35a20 20 0 0 1-20-18z" />
      </clipPath>
      <path
        d="M90 24h12a18 18 0 0 1 0 36H86"
        fill="none"
        stroke="#2a1711"
        strokeWidth="6"
      />
      <g clipPath={`url(#${id})`}>
        <rect width="100" height="100" fill="#fff" opacity="0.35" />
        {placed.map((layer) => (
          <rect
            key={layer.ingredient}
            y={layer.y}
            width="100"
            height={layer.height + 0.5}
            fill={colors[layer.ingredient]}
          />
        ))}
      </g>
      <path
        d="M8 8h84l-7 66a20 20 0 0 1-20 18H35a20 20 0 0 1-20-18z"
        fill="none"
        stroke="#2a1711"
        strokeWidth="6"
        strokeLinejoin="round"
      />
    </svg>
  );
}
