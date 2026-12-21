import { MAX_QUANTITY } from "./menu";

type QuantityProps = {
  name: string;
  value: number;
  onChange: (value: number) => void;
};

const buttonClass =
  "grid size-11 place-items-center rounded-full text-2xl leading-none transition-colors hover:bg-[#2a1711] hover:text-white disabled:pointer-events-none disabled:opacity-40";

export function Quantity({ name, value, onChange }: QuantityProps) {
  return (
    <div
      role="group"
      aria-label={`Cantitate, ${name}`}
      className="inline-flex items-center rounded-full border-2 border-[#2a1711] bg-white"
    >
      <button
        type="button"
        className={buttonClass}
        aria-label={value === 1 ? `Scoate ${name}` : `Mai puțin, ${name}`}
        onClick={() => onChange(value - 1)}
      >
        <span aria-hidden="true">−</span>
      </button>
      <span className="min-w-7 text-center font-semibold tabular-nums">
        {value}
      </span>
      <button
        type="button"
        className={buttonClass}
        aria-label={`Mai mult, ${name}`}
        disabled={value >= MAX_QUANTITY}
        onClick={() => onChange(value + 1)}
      >
        <span aria-hidden="true">+</span>
      </button>
    </div>
  );
}
