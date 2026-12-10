import { forwardRef } from "react";
import type { HTMLAttributes } from "react";
import "./MapChips.css";

export interface MapChipsProps {
  /** Chip labels */
  chips: string[];
  /** Selected index */
  selected?: number;
  /** Selection handler */
  onSelect?: (index: number) => void;
  /** Additional class name */
  className?: string;
}

export const MapChips = forwardRef<HTMLDivElement, MapChipsProps>(function MapChips(
  { chips, selected = 0, onSelect, className, ...rest },
  ref,
) {
  return (
    <div ref={ref} className={`ds-map-chips ${className || ""}`} data-testid="ds-map-chips" {...rest}>
      {chips.map((chip, index) => (
        <button
          key={chip}
          type="button"
          className={`ds-map-chips__chip ${index === selected ? "ds-map-chips__chip--selected" : ""}`}
          onClick={() => onSelect?.(index)}
          data-testid={`chip-${index}`}
        >
          {chip}
        </button>
      ))}
    </div>
  );
});
