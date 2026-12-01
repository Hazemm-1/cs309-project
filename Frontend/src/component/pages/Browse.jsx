import { useMemo, useState } from "react";
import { useSearchParams, useOutletContext } from "react-router";
import { getAllItems, matchesQuery } from "../../data/data";
import Filters from "../ItemList/Filters";
import ResultsHeader from "../ItemList/ResultsHeader";
import ItemsGrid from "../ItemList/ItemsGrid";

const PRICE_MAX = 1000;

export default function Browse() {
  const [params, setParams] = useSearchParams();
  const { addToCart } = useOutletContext();
  const [all] = useState(getAllItems);

  const query = params.get("q") ?? "";
  const categoriesKey = params.get("category") ?? "";
  const minParam = params.get("min");
  const maxParam = params.get("max");
  const sort = params.get("sort") ?? "newest";

  const min = minParam ? Number(minParam) : 0;
  const max = maxParam ? Number(maxParam) : Infinity;

  const updateParams = (changes) => {
    const next = new URLSearchParams(params);
    Object.entries(changes).forEach(([key, value]) => {
      const empty =
        value === null || value === "" || (Array.isArray(value) && !value.length);
      if (empty) next.delete(key);
      else next.set(key, Array.isArray(value) ? value.join(",") : value);
    });
    setParams(next);
  };

  const results = useMemo(() => {
    const cats = categoriesKey.split(",").filter(Boolean);

    const list = all.filter(
      (i) =>
        (!cats.length || cats.includes(i.category)) &&
        i.price >= min &&
        i.price <= max &&
        matchesQuery(i, query)
    );

    if (sort === "low") return list.sort((a, b) => a.price - b.price);
    if (sort === "high") return list.sort((a, b) => b.price - a.price);
    return list.sort((a, b) => b.id - a.id); 
  }, [all, query, categoriesKey, min, max, sort]);

  const appliedCategories = categoriesKey.split(",").filter(Boolean);

  return (
    <main className="ut-items">
      <Filters
        key={params.toString()} 
        applied={{ categories: appliedCategories, min, max: Math.min(max, PRICE_MAX) }}
        priceMax={PRICE_MAX}
        onApply={(f) =>
          updateParams({
            category: f.categories,
            min: f.min || null,
            max: f.max < PRICE_MAX ? f.max : null,
          })
        }
        onReset={() => updateParams({ category: null, min: null, max: null })}
      />

      <section className="ut-results">
        <ResultsHeader
          count={results.length}
          query={query}
          sort={sort}
          onSortChange={(s) => updateParams({ sort: s === "newest" ? null : s })}
        />
        <ItemsGrid items={results} onAdd={addToCart} />
      </section>
    </main>
  );
}