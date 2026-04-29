const operatorOptions = ["AND", "OR", "XOR", "NOT", "<<", ">>"];
const baseOptions = ["BIN", "OCT", "DEC", "HEX"];

export function ProgrammerPanel({ state, onChange, summary }) {
  const updateField = (field, value) => {
    onChange((current) => ({
      ...current,
      [field]: value,
    }));
  };

  return (
    <>
      <section className="glass-panel programmer-panel">
        <header className="panel-header">
          <div>
            <p className="eyebrow">Developer Bay</p>
            <h3>Programmer Toolkit</h3>
          </div>
          <p className="panel-subtitle">
            Enter values in any base and run bitwise operations with 32-bit formatting.
          </p>
        </header>

        <div className="programmer-controls">
          <label>
            <span>Input Base</span>
            <select
              value={state.base}
              onChange={(event) => updateField("base", event.target.value)}
            >
              {baseOptions.map((base) => (
                <option key={base} value={base}>
                  {base}
                </option>
              ))}
            </select>
          </label>

          <label>
            <span>Primary Value</span>
            <input
              type="text"
              value={state.primary}
              onChange={(event) => updateField("primary", event.target.value)}
            />
          </label>

          <label>
            <span>Operator</span>
            <select
              value={state.operator}
              onChange={(event) => updateField("operator", event.target.value)}
            >
              {operatorOptions.map((operator) => (
                <option key={operator} value={operator}>
                  {operator}
                </option>
              ))}
            </select>
          </label>

          <label>
            <span>Secondary Value</span>
            <input
              type="text"
              value={state.secondary}
              onChange={(event) => updateField("secondary", event.target.value)}
              disabled={state.operator === "NOT"}
            />
          </label>

          {(state.operator === "<<" || state.operator === ">>") && (
            <label>
              <span>Shift By</span>
              <input
                type="number"
                min="0"
                max="31"
                value={state.shift}
                onChange={(event) => updateField("shift", event.target.value)}
              />
            </label>
          )}
        </div>
      </section>

      <section className="glass-panel programmer-results">
        <header className="panel-header">
          <div>
            <p className="eyebrow">Binary Telemetry</p>
            <h3>Result Snapshot</h3>
          </div>
        </header>

        <div className="telemetry-grid">
          {summary.map((entry) => (
            <article key={entry.label} className="telemetry-card">
              <p>{entry.label}</p>
              <strong>{entry.value}</strong>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
