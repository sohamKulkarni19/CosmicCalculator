function getButtonTone(button) {
  if (["+", "-", "×", "÷", "="].includes(button)) {
    return "operator";
  }

  if (["C", "⌫", "%", "±"].includes(button)) {
    return "utility";
  }

  if (["sin", "cos", "tan", "ln", "log", "√", "x²", "xʸ", "π", "e"].includes(button)) {
    return "function";
  }

  return "numeric";
}

export function CalculatorPanel({
  title,
  subtitle,
  expression,
  result,
  buttons,
  onPress,
  accent,
}) {
  return (
    <section className={`glass-panel calculator-panel ${accent}`}>
      <header className="panel-header">
        <div>
          <p className="eyebrow">Primary Console</p>
          <h3>{title}</h3>
        </div>
        <p className="panel-subtitle">{subtitle}</p>
      </header>

      <div className="display-panel">
        <p className="display-expression">{expression}</p>
        <p className="display-result">{result}</p>
      </div>

      <div className="key-grid">
        {buttons.flat().map((button) => (
          <button
            key={button}
            type="button"
            className={`key key-${getButtonTone(button)}`}
            onClick={() => onPress(button)}
          >
            {button}
          </button>
        ))}
      </div>
    </section>
  );
}
