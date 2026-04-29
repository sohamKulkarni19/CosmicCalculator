const SCIENTIFIC_FUNCTIONS = new Set(["sin", "cos", "tan", "log", "ln", "sqrt"]);
const SCIENTIFIC_CONSTANTS = {
  pi: Math.PI,
  e: Math.E,
};
const MAX_FACTORIAL_INPUT = 170;

function normalizeOperators(expression = "") {
  return expression
    .replace(/\u00f7/g, "/")
    .replace(/\u00d7/g, "*")
    .replace(/\u2212/g, "-")
    .replace(/\s+/g, "");
}

function formatNumber(value) {
  if (!Number.isFinite(value)) {
    return "Error";
  }

  return `${Number.parseFloat(value.toFixed(12))}`;
}

function tokenize(expression) {
  const tokens = [];
  let index = 0;

  while (index < expression.length) {
    const char = expression[index];

    if (/\d|\./.test(char)) {
      let value = char;
      index += 1;

      while (index < expression.length && /[\d.]/.test(expression[index])) {
        value += expression[index];
        index += 1;
      }

      if (!/^\d+(\.\d+)?$|^\.\d+$|^\d+\.$/.test(value)) {
        throw new Error("Invalid number format.");
      }

      tokens.push({
        type: "number",
        value: Number(value),
      });
      continue;
    }

    if (/[a-z]/i.test(char)) {
      let value = char;
      index += 1;

      while (index < expression.length && /[a-z]/i.test(expression[index])) {
        value += expression[index];
        index += 1;
      }

      tokens.push({
        type: "identifier",
        value: value.toLowerCase(),
      });
      continue;
    }

    if ("+-*/^!%()".includes(char)) {
      tokens.push({
        type: char === "(" || char === ")" ? "paren" : "operator",
        value: char,
      });
      index += 1;
      continue;
    }

    throw new Error("Unsupported character.");
  }

  return tokens;
}

function calculateFactorial(value) {
  if (value < 0 || !Number.isInteger(value)) {
    throw new Error("Factorial only supports non-negative integers.");
  }

  if (value > MAX_FACTORIAL_INPUT) {
    throw new Error("Factorial is too large.");
  }

  let result = 1;

  for (let index = 2; index <= value; index += 1) {
    result *= index;
  }

  return result;
}

function applyScientificFunction(name, value) {
  switch (name) {
    case "sin":
      return Math.sin(value);
    case "cos":
      return Math.cos(value);
    case "tan":
      return Math.tan(value);
    case "log":
      return Math.log10(value);
    case "ln":
      return Math.log(value);
    case "sqrt":
      return Math.sqrt(value);
    default:
      throw new Error("Unknown function.");
  }
}

function parseExpression(tokens, allowScientific) {
  let position = 0;

  const peek = () => tokens[position];
  const advance = () => {
    const token = tokens[position];
    position += 1;
    return token;
  };

  const matchOperator = (value) => {
    const token = peek();
    if (token?.type === "operator" && token.value === value) {
      advance();
      return true;
    }

    return false;
  };

  const matchParen = (value) => {
    const token = peek();
    if (token?.type === "paren" && token.value === value) {
      advance();
      return true;
    }

    return false;
  };

  const parsePrimary = () => {
    const token = peek();

    if (!token) {
      throw new Error("Unexpected end of expression.");
    }

    if (token.type === "number") {
      advance();
      return token.value;
    }

    if (token.type === "identifier") {
      if (!allowScientific) {
        throw new Error("Scientific tokens are not allowed.");
      }

      advance();

      if (token.value in SCIENTIFIC_CONSTANTS) {
        return SCIENTIFIC_CONSTANTS[token.value];
      }

      if (!SCIENTIFIC_FUNCTIONS.has(token.value) || !matchParen("(")) {
        throw new Error("Invalid function call.");
      }

      const argument = parseAdditive();

      if (!matchParen(")")) {
        throw new Error("Missing closing parenthesis.");
      }

      return applyScientificFunction(token.value, argument);
    }

    if (matchParen("(")) {
      const value = parseAdditive();

      if (!matchParen(")")) {
        throw new Error("Missing closing parenthesis.");
      }

      return value;
    }

    throw new Error("Unexpected token.");
  };

  const parsePostfix = () => {
    let value = parsePrimary();

    while (true) {
      if (matchOperator("!")) {
        if (!allowScientific) {
          throw new Error("Factorial is not allowed.");
        }
        value = calculateFactorial(value);
        continue;
      }

      if (matchOperator("%")) {
        value /= 100;
        continue;
      }

      break;
    }

    return value;
  };

  const parsePower = () => {
    let value = parsePostfix();

    if (matchOperator("^")) {
      if (!allowScientific) {
        throw new Error("Exponents are not allowed.");
      }

      value **= parseUnary();
    }

    return value;
  };

  const parseUnary = () => {
    if (matchOperator("+")) {
      return parseUnary();
    }

    if (matchOperator("-")) {
      return -parseUnary();
    }

    return parsePower();
  };

  const parseMultiplicative = () => {
    let value = parseUnary();

    while (true) {
      if (matchOperator("*")) {
        value *= parseUnary();
        continue;
      }

      if (matchOperator("/")) {
        value /= parseUnary();
        continue;
      }

      break;
    }

    return value;
  };

  const parseAdditive = () => {
    let value = parseMultiplicative();

    while (true) {
      if (matchOperator("+")) {
        value += parseMultiplicative();
        continue;
      }

      if (matchOperator("-")) {
        value -= parseMultiplicative();
        continue;
      }

      break;
    }

    return value;
  };

  const result = parseAdditive();

  if (position !== tokens.length) {
    throw new Error("Unexpected trailing tokens.");
  }

  return result;
}

function evaluateExpression(expression, allowScientific) {
  const normalized = normalizeOperators(expression);

  if (!normalized) {
    return "0";
  }

  try {
    const tokens = tokenize(normalized);
    const result = parseExpression(tokens, allowScientific);
    return formatNumber(result);
  } catch {
    return "Error";
  }
}

export function evaluateStandardExpression(expression) {
  return evaluateExpression(expression, false);
}

export function evaluateScientificExpression(expression) {
  return evaluateExpression(expression, true);
}
