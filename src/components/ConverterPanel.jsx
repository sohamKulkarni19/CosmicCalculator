import { useMemo } from "react";
import { convertValues } from "../utils/conversions";

export function ConverterPanel({
  categories,
  category,
  value,
  unit,
  onCategoryChange,
  onValueChange,
  onUnitChange,
}) {
  const selectedCategory =
    categories.find((entry) => entry.id === category) ?? categories[0];

  const results = useMemo(() => {
    return convertValues(selectedCategory, value, unit);
  }, [selectedCategory, unit, value]);

  return (
    <>
      <section className="glass-panel converter-panel">
        <header className="panel-header">
          <div>
            <p className="eyebrow">Conversion Dock</p>
            <h3>{selectedCategory.label}</h3>
          </div>
          <p className="panel-subtitle">
            Convert a value into every unit in the current category instantly.
          </p>
        </header>

        <div className="converter-controls">
          <label>
            <span>Category</span>
            <select
              value={category}
              onChange={(event) => onCategoryChange(event.target.value)}
            >
              {categories.map((entry) => (
                <option key={entry.id} value={entry.id}>
                  {entry.label}
                </option>
              ))}
            </select>
          </label>

          <label>
            <span>Value</span>
            <input
              type="number"
              value={value}
              onChange={(event) => onValueChange(event.target.value)}
            />
          </label>

          <label>
            <span>From Unit</span>
            <select value={unit} onChange={(event) => onUnitChange(event.target.value)}>
              {selectedCategory.units.map((entry) => (
                <option key={entry.id} value={entry.id}>
                  {entry.label}
                </option>
              ))}
            </select>
          </label>
        </div>
      </section>

      <section className="glass-panel conversion-results">
        <header className="panel-header">
          <div>
            <p className="eyebrow">Output Stream</p>
            <h3>Converted Values</h3>
          </div>
        </header>

        <div className="result-cards">
          {results.map((entry) => (
            <article key={entry.id} className="result-card">
              <p>{entry.label}</p>
              <strong>{entry.value}</strong>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
