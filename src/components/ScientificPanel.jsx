const tips = [
  "Use `pi` and `e` for constants.",
  "Square roots auto-open with `sqrt(`.",
  "Use `^` for powers and `!` for factorial.",
  "Trig functions use radians for consistent JavaScript math.",
];

export function ScientificPanel() {
  return (
    <section className="glass-panel support-panel">
      <header className="panel-header">
        <div>
          <p className="eyebrow">Function Guide</p>
          <h3>Science Bay</h3>
        </div>
      </header>

      <div className="tip-stack">
        {tips.map((tip) => (
          <article key={tip} className="tip-card">
            <span className="tip-glow" />
            <p>{tip}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
