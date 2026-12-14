import { Minus, Plus } from 'lucide-react';

export interface QuantitySelectorProps {
  value: number;
  onChange: (value: number) => void;
  disabled?: boolean;
  label?: string;
}

export function QuantitySelector({
  value,
  onChange,
  disabled = false,
  label = 'Quantity',
}: QuantitySelectorProps) {
  return (
    <div
      role="group"
      aria-label={label}
      className="inline-flex h-12 items-center border border-border-strong"
    >
      <button
        type="button"
        aria-label="Decrease quantity"
        disabled={disabled || value <= 1}
        onClick={() => onChange(Math.max(1, value - 1))}
        className="flex size-11 items-center justify-center text-text transition-colors hover:bg-surface-muted disabled:cursor-not-allowed disabled:text-disabled-text focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-focus"
      >
        <Minus className="size-4" aria-hidden="true" />
      </button>
      <output
        aria-live="polite"
        aria-label={`Quantity ${value}`}
        className="min-w-10 text-center text-sm font-medium tabular-nums"
      >
        {value}
      </output>
      <button
        type="button"
        aria-label="Increase quantity"
        disabled={disabled}
        onClick={() => onChange(value + 1)}
        className="flex size-11 items-center justify-center text-text transition-colors hover:bg-surface-muted disabled:cursor-not-allowed disabled:text-disabled-text focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-focus"
      >
        <Plus className="size-4" aria-hidden="true" />
      </button>
    </div>
  );
}
