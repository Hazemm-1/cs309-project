import { useState } from "react";
import CategoryFilter from "./CategoryFilter";
import PriceRange from "./PriceRange";

export default function Filters({ applied, priceMax, onApply, onReset }) {
  const [draft, setDraft] = useState(applied); 

  return (
    <aside className="ut-filters">
      <h5>Filters</h5>

      <CategoryFilter
        selected={draft.categories}
        onChange={(categories) => setDraft((d) => ({ ...d, categories }))}
      />

      <PriceRange
        min={draft.min}
        max={draft.max}
        limit={priceMax}
        onChange={({ min, max }) => setDraft((d) => ({ ...d, min, max }))}
      />

      <button className="ut-btn ut-btn-primary w-100 mt-3" onClick={() => onApply(draft)}>
        Apply Filters
      </button>
      <button className="ut-btn ut-btn-outline w-100 mt-2" onClick={onReset}>
        Reset
      </button>
    </aside>
  );
}