const conversionFormatter = new Intl.NumberFormat("en-US", {
  maximumFractionDigits: 8,
});

function formatConvertedValue(value) {
  if (!Number.isFinite(value)) {
    return "Invalid input";
  }

  return conversionFormatter.format(Number.parseFloat(value.toFixed(8)));
}

export function convertValues(category, rawValue, sourceUnitId) {
  if (!category) {
    return [];
  }

  const parsed = Number(rawValue);
  const sourceUnit = category.units.find((entry) => entry.id === sourceUnitId);

  if (!sourceUnit || Number.isNaN(parsed)) {
    return category.units.map((entry) => ({
      id: entry.id,
      label: entry.label,
      value: "Invalid input",
    }));
  }

  const baseValue = sourceUnit.toBase(parsed);

  return category.units.map((entry) => ({
    id: entry.id,
    label: entry.label,
    value: formatConvertedValue(entry.fromBase(baseValue)),
  }));
}
