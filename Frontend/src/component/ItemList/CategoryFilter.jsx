import { categories } from "../../data/data";

export default function CategoryFilter({ selected, onChange }) {
  const toggle = (id) =>
    onChange(selected.includes(id) ? selected.filter((c) => c !== id) : [...selected, id]);

  return (
    <>
      <h6>Category</h6>
      {categories.map((c) => (
        <label key={c.id} className="ut-check">
          <input type="checkbox" checked={selected.includes(c.id)} onChange={() => toggle(c.id)} />
          {c.label}
        </label>
      ))}
    </>
  );
}