import { useState } from "react";
import { CalculatorPanel } from "../components/CalculatorPanel";
import { ConverterPanel } from "../components/ConverterPanel";
import { CosmicBackdrop } from "../components/CosmicBackdrop";
import { ModeSwitcher } from "../components/ModeSwitcher";
import { ProgrammerPanel } from "../components/ProgrammerPanel";
import { ScientificPanel } from "../components/ScientificPanel";
import { conversionCategories } from "../data/conversions";
import {
  evaluateScientificExpression,
  evaluateStandardExpression,
} from "../utils/calculator";
import { formatProgrammerValue } from "../utils/programmer";

const SYMBOLS = {
  plusMinus: "\u00b1",
  divide: "\u00f7",
  multiply: "\u00d7",
  backspace: "\u232b",
  pi: "\u03c0",
  sqrt: "\u221a",
  square: "x\u00b2",
  power: "x\u02b8",
};

const modes = [
  {
    id: "standard",
    label: "Standard",
    tagline: "Quick arithmetic in orbit",
  },
  {
    id: "scientific",
    label: "Scientific",
    tagline: "Functions for deep-space math",
  },
  {
    id: "conversions",
    label: "Conversions",
    tagline: "Translate units across the galaxy",
  },
  {
    id: "programmer",
    label: "Programmer",
    tagline: "Bitwise tools and base systems",
  },
];

const standardButtons = [
  ["C", SYMBOLS.plusMinus, "%", SYMBOLS.divide],
  ["7", "8", "9", SYMBOLS.multiply],
  ["4", "5", "6", "-"],
  ["1", "2", "3", "+"],
  ["0", ".", SYMBOLS.backspace, "="],
];

const scientificButtons = [
  ["sin", "cos", "tan", SYMBOLS.pi, "e"],
  ["ln", "log", SYMBOLS.sqrt, SYMBOLS.square, SYMBOLS.power],
  ["(", ")", "!", "%", "C"],
  ["7", "8", "9", SYMBOLS.divide, SYMBOLS.backspace],
  ["4", "5", "6", SYMBOLS.multiply, "-"],
  ["1", "2", "3", "+", "="],
  ["0", ".", SYMBOLS.plusMinus],
];

const tokenMap = {
  [SYMBOLS.multiply]: "*",
  [SYMBOLS.divide]: "/",
  [SYMBOLS.sqrt]: "sqrt(",
  [SYMBOLS.square]: "^2",
  [SYMBOLS.power]: "^",
  [SYMBOLS.pi]: "pi",
  sin: "sin(",
  cos: "cos(",
  tan: "tan(",
  ln: "ln(",
  log: "log(",
};

function isOperator(value) {
  return ["+", "-", "*", "/", "^"].includes(value);
}

function canApplyPostfix(expression) {
  return /(\d|\)|pi|e)$/.test(expression);
}

function needsImplicitMultiplyBeforeAtomicToken(expression) {
  return /(\d|\)|pi|e|!|%)$/.test(expression);
}

function needsImplicitMultiplyBeforeNumericToken(expression) {
  return /(\)|pi|e|!|%)$/.test(expression);
}

function countParentheses(expression) {
  return {
    open: (expression.match(/\(/g) ?? []).length,
    close: (expression.match(/\)/g) ?? []).length,
  };
}

function getCurrentNumericSegment(expression) {
  const match = expression.match(/(?:^|[+\-*/^(])(\d*\.?\d*)$/);
  return match ? match[1] : "";
}

function formatExpressionForDisplay(expression) {
  return expression
    .replace(/\*/g, ` ${SYMBOLS.multiply} `)
    .replace(/\//g, ` ${SYMBOLS.divide} `)
    .replace(/pi/g, SYMBOLS.pi)
    .replace(/sqrt\(/g, `${SYMBOLS.sqrt}(`);
}

function appendToken(current, token) {
  if (/^\d$/.test(token)) {
    if (current === "0") {
      return token;
    }

    if (needsImplicitMultiplyBeforeNumericToken(current)) {
      return `${current}*${token}`;
    }

    return `${current}${token}`;
  }

  if (token === ".") {
    const segment = getCurrentNumericSegment(current);

    if (segment.includes(".")) {
      return current;
    }

    if (current === "0" || isOperator(current.at(-1)) || current.endsWith("(")) {
      return `${current === "0" ? "" : current}0.`;
    }

    return `${current}.`;
  }

  if (isOperator(token)) {
    if (current === "0" && token !== "-") {
      return current;
    }

    if (isOperator(current.at(-1))) {
      return `${current.slice(0, -1)}${token}`;
    }

    if (current.endsWith("(") && token !== "-") {
      return current;
    }

    return `${current}${token}`;
  }

  if (token === "(") {
    if (current === "0") {
      return "(";
    }

    return needsImplicitMultiplyBeforeAtomicToken(current)
      ? `${current}*(`
      : `${current}(`;
  }

  if (token === ")") {
    const { open, close } = countParentheses(current);

    if (open <= close || isOperator(current.at(-1)) || current.endsWith("(")) {
      return current;
    }

    return `${current})`;
  }

  if (token === "%" || token === "!") {
    return canApplyPostfix(current) ? `${current}${token}` : current;
  }

  if (token === "^2") {
    return canApplyPostfix(current) ? `${current}^2` : current;
  }

  if (token === "^") {
    return canApplyPostfix(current) ? `${current}^` : current;
  }

  if (["pi", "e", "sin(", "cos(", "tan(", "ln(", "log(", "sqrt("].includes(token)) {
    if (current === "0") {
      return token;
    }

    return needsImplicitMultiplyBeforeAtomicToken(current)
      ? `${current}*${token}`
      : `${current}${token}`;
  }

  return current;
}

function handleDelete(current) {
  const groupedTokens = ["sqrt(", "sin(", "cos(", "tan(", "log(", "ln(", "pi", "^2"];

  for (const token of groupedTokens) {
    if (current.endsWith(token)) {
      const next = current.slice(0, -token.length);
      return next || "0";
    }
  }

  return current.length > 1 ? current.slice(0, -1) : "0";
}

function toggleLeadingSign(current) {
  if (current === "0") {
    return current;
  }

  return current.startsWith("-") ? current.slice(1) : `-${current}`;
}

function App() {
  const [activeMode, setActiveMode] = useState("standard");
  const [standardExpression, setStandardExpression] = useState("0");
  const [standardResult, setStandardResult] = useState("0");
  const [scientificExpression, setScientificExpression] = useState("0");
  const [scientificResult, setScientificResult] = useState("0");
  const [conversionCategory, setConversionCategory] = useState(
    conversionCategories[0].id,
  );
  const [conversionValue, setConversionValue] = useState("1");
  const [conversionUnit, setConversionUnit] = useState(
    conversionCategories[0].units[0].id,
  );
  const [programmerState, setProgrammerState] = useState({
    primary: "255",
    secondary: "15",
    operator: "AND",
    base: "DEC",
    shift: "1",
  });

  const activeMeta = modes.find((mode) => mode.id === activeMode) ?? modes[0];

  const programmerSummary = formatProgrammerValue(
    programmerState.primary,
    programmerState.base,
    programmerState.secondary,
    programmerState.operator,
    programmerState.shift,
  );

  const handleStandardInput = (value) => {
    setStandardExpression((current) => {
      if (value === "C") {
        setStandardResult("0");
        return "0";
      }

      if (value === SYMBOLS.backspace) {
        const next = handleDelete(current);
        setStandardResult(next);
        return next;
      }

      if (value === "=") {
        const result = evaluateStandardExpression(current);
        setStandardResult(result);
        return result === "Error" ? current : result;
      }

      if (value === SYMBOLS.plusMinus) {
        const next = toggleLeadingSign(current);
        setStandardResult(next);
        return next;
      }

      const next = appendToken(current, tokenMap[value] ?? value);
      setStandardResult(next);
      return next;
    });
  };

  const handleScientificInput = (value) => {
    setScientificExpression((current) => {
      if (value === "C") {
        setScientificResult("0");
        return "0";
      }

      if (value === SYMBOLS.backspace) {
        const next = handleDelete(current);
        setScientificResult(next);
        return next;
      }

      if (value === "=") {
        const result = evaluateScientificExpression(current);
        setScientificResult(result);
        return result === "Error" ? current : result;
      }

      if (value === SYMBOLS.plusMinus) {
        const next = toggleLeadingSign(current);
        setScientificResult(next);
        return next;
      }

      const next = appendToken(current, tokenMap[value] ?? value);
      setScientificResult(next);
      return next;
    });
  };

  return (
    <div className="app-shell">
      <CosmicBackdrop />
      <main className="app-frame">
        <section className="hero-panel">
          <div className="hero-copy-block">
            <p className="eyebrow">Nebula Control Center</p>
            <h1>Galaxy Calculator</h1>
            <p className="hero-copy">
              Navigate standard arithmetic, scientific functions, unit conversions,
              and programmer utilities in one immersive command deck.
            </p>
          </div>

          <div className="hero-stats">
            <article>
              <span>04</span>
              <p>Calculation modes</p>
            </article>
            <article>
              <span>32-bit</span>
              <p>Programmer bitwise engine</p>
            </article>
            <article>
              <span>07</span>
              <p>Conversion categories ready</p>
            </article>
          </div>
        </section>

        <section className="workspace-panel">
          <header className="workspace-header">
            <div>
              <p className="eyebrow">Active Module</p>
              <h2>{activeMeta.label}</h2>
              <p>{activeMeta.tagline}</p>
            </div>
            <ModeSwitcher
              modes={modes}
              activeMode={activeMode}
              onChange={setActiveMode}
            />
          </header>

          <div className="panel-grid">
            {(activeMode === "standard" || activeMode === "scientific") && (
              <CalculatorPanel
                title={activeMode === "standard" ? "Orbital Arithmetic" : "Stellar Functions"}
                subtitle={
                  activeMode === "standard"
                    ? "Fast calculations with a cinematic interface."
                    : "Trig, logs, powers, roots, and constants for advanced work."
                }
                expression={formatExpressionForDisplay(
                  activeMode === "standard"
                    ? standardExpression
                    : scientificExpression,
                )}
                result={
                  activeMode === "standard" ? standardResult : scientificResult
                }
                buttons={
                  activeMode === "standard"
                    ? standardButtons
                    : scientificButtons
                }
                onPress={
                  activeMode === "standard"
                    ? handleStandardInput
                    : handleScientificInput
                }
                accent={activeMode}
              />
            )}

            {activeMode === "scientific" && <ScientificPanel />}

            {activeMode === "conversions" && (
              <ConverterPanel
                categories={conversionCategories}
                category={conversionCategory}
                value={conversionValue}
                unit={conversionUnit}
                onCategoryChange={(nextCategory) => {
                  const selected =
                    conversionCategories.find((entry) => entry.id === nextCategory) ??
                    conversionCategories[0];
                  setConversionCategory(selected.id);
                  setConversionUnit(selected.units[0].id);
                }}
                onValueChange={setConversionValue}
                onUnitChange={setConversionUnit}
              />
            )}

            {activeMode === "programmer" && (
              <ProgrammerPanel
                state={programmerState}
                onChange={setProgrammerState}
                summary={programmerSummary}
              />
            )}
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
