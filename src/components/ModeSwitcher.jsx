export function ModeSwitcher({ modes, activeMode, onChange }) {
  return (
    <nav className="mode-switcher" aria-label="Calculator modes">
      {modes.map((mode) => (
        <button
          key={mode.id}
          type="button"
          className={mode.id === activeMode ? "mode-chip active" : "mode-chip"}
          onClick={() => onChange(mode.id)}
        >
          <span>{mode.label}</span>
          <small>{mode.tagline}</small>
        </button>
      ))}
    </nav>
  );
}
