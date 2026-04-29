const BASE_RADIX = {
  BIN: 2,
  OCT: 8,
  DEC: 10,
  HEX: 16,
};

const BASE_PATTERNS = {
  BIN: /^[+-]?[01]+$/,
  OCT: /^[+-]?[0-7]+$/,
  DEC: /^[+-]?\d+$/,
  HEX: /^[+-]?[0-9a-f]+$/i,
};

function parseByBase(value, base) {
  const trimmed = value.trim();

  if (!trimmed) {
    return { value: 0, error: null };
  }

  if (!BASE_PATTERNS[base].test(trimmed)) {
    return {
      value: 0,
      error: `Invalid ${base} value`,
    };
  }

  return {
    value: Number.parseInt(trimmed, BASE_RADIX[base]),
    error: null,
  };
}

function parseShift(value) {
  const trimmed = value.trim();

  if (!trimmed) {
    return { value: 0, error: null };
  }

  if (!/^\d+$/.test(trimmed)) {
    return { value: 0, error: "Shift must be a whole number" };
  }

  const parsed = Number(trimmed);

  return {
    value: Math.min(31, Math.max(0, parsed)),
    error: null,
  };
}

function formatGroupedBinary(value) {
  const binary = (value >>> 0).toString(2).padStart(32, "0");
  return binary.replace(/(.{4})/g, "$1 ").trim();
}

function runBitwise(primary, secondary, operator, shift) {
  switch (operator) {
    case "AND":
      return primary & secondary;
    case "OR":
      return primary | secondary;
    case "XOR":
      return primary ^ secondary;
    case "NOT":
      return ~primary;
    case "<<":
      return primary << shift;
    case ">>":
      return primary >> shift;
    default:
      return primary;
  }
}

function buildErrorSummary(message) {
  return [
    { label: "Status", value: message },
    { label: "Decimal", value: "Invalid input" },
    { label: "Binary", value: "Invalid input" },
    { label: "Octal", value: "Invalid input" },
    { label: "Hex", value: "Invalid input" },
    { label: "Hint", value: "Check the selected base and operator inputs." },
  ];
}

export function formatProgrammerValue(
  primaryInput,
  base,
  secondaryInput,
  operator,
  shiftInput,
) {
  const primary = parseByBase(primaryInput, base);
  const secondary = parseByBase(secondaryInput, base);
  const shift = parseShift(shiftInput);
  const needsSecondary = !["NOT", "<<", ">>"].includes(operator);
  const needsShift = operator === "<<" || operator === ">>";

  const error =
    primary.error ||
    (needsSecondary ? secondary.error : null) ||
    (needsShift ? shift.error : null);

  if (error) {
    return buildErrorSummary(error);
  }

  const result = runBitwise(
    primary.value,
    secondary.value,
    operator,
    shift.value,
  );

  return [
    { label: "Decimal", value: `${result}` },
    { label: "Binary", value: formatGroupedBinary(result) },
    { label: "Octal", value: (result >>> 0).toString(8) },
    { label: "Hex", value: `0x${(result >>> 0).toString(16).toUpperCase()}` },
    { label: "Primary (DEC)", value: `${primary.value}` },
    {
      label: needsShift ? "Shift Amount" : "Secondary (DEC)",
      value: needsShift ? `${shift.value}` : `${secondary.value}`,
    },
  ];
}
