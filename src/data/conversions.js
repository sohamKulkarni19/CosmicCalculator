export const conversionCategories = [
  {
    id: "length",
    label: "Length",
    units: [
      { id: "meter", label: "Meters", toBase: (value) => value, fromBase: (value) => value },
      { id: "kilometer", label: "Kilometers", toBase: (value) => value * 1000, fromBase: (value) => value / 1000 },
      { id: "mile", label: "Miles", toBase: (value) => value * 1609.344, fromBase: (value) => value / 1609.344 },
      { id: "foot", label: "Feet", toBase: (value) => value * 0.3048, fromBase: (value) => value / 0.3048 },
    ],
  },
  {
    id: "weight",
    label: "Weight",
    units: [
      { id: "kilogram", label: "Kilograms", toBase: (value) => value, fromBase: (value) => value },
      { id: "gram", label: "Grams", toBase: (value) => value / 1000, fromBase: (value) => value * 1000 },
      { id: "pound", label: "Pounds", toBase: (value) => value * 0.45359237, fromBase: (value) => value / 0.45359237 },
      { id: "ounce", label: "Ounces", toBase: (value) => value * 0.028349523125, fromBase: (value) => value / 0.028349523125 },
    ],
  },
  {
    id: "temperature",
    label: "Temperature",
    units: [
      { id: "celsius", label: "Celsius", toBase: (value) => value, fromBase: (value) => value },
      { id: "fahrenheit", label: "Fahrenheit", toBase: (value) => ((value - 32) * 5) / 9, fromBase: (value) => (value * 9) / 5 + 32 },
      { id: "kelvin", label: "Kelvin", toBase: (value) => value - 273.15, fromBase: (value) => value + 273.15 },
    ],
  },
  {
    id: "area",
    label: "Area",
    units: [
      { id: "square-meter", label: "Square Meters", toBase: (value) => value, fromBase: (value) => value },
      { id: "square-kilometer", label: "Square Kilometers", toBase: (value) => value * 1_000_000, fromBase: (value) => value / 1_000_000 },
      { id: "acre", label: "Acres", toBase: (value) => value * 4046.8564224, fromBase: (value) => value / 4046.8564224 },
      { id: "square-foot", label: "Square Feet", toBase: (value) => value * 0.09290304, fromBase: (value) => value / 0.09290304 },
    ],
  },
  {
    id: "volume",
    label: "Volume",
    units: [
      { id: "liter", label: "Liters", toBase: (value) => value, fromBase: (value) => value },
      { id: "milliliter", label: "Milliliters", toBase: (value) => value / 1000, fromBase: (value) => value * 1000 },
      { id: "gallon", label: "Gallons", toBase: (value) => value * 3.785411784, fromBase: (value) => value / 3.785411784 },
      { id: "cubic-meter", label: "Cubic Meters", toBase: (value) => value * 1000, fromBase: (value) => value / 1000 },
    ],
  },
  {
    id: "speed",
    label: "Speed",
    units: [
      { id: "mps", label: "Meters / Second", toBase: (value) => value, fromBase: (value) => value },
      { id: "kph", label: "Kilometers / Hour", toBase: (value) => value / 3.6, fromBase: (value) => value * 3.6 },
      { id: "mph", label: "Miles / Hour", toBase: (value) => value * 0.44704, fromBase: (value) => value / 0.44704 },
      { id: "knot", label: "Knots", toBase: (value) => value * 0.514444, fromBase: (value) => value / 0.514444 },
    ],
  },
  {
    id: "time",
    label: "Time",
    units: [
      { id: "second", label: "Seconds", toBase: (value) => value, fromBase: (value) => value },
      { id: "minute", label: "Minutes", toBase: (value) => value * 60, fromBase: (value) => value / 60 },
      { id: "hour", label: "Hours", toBase: (value) => value * 3600, fromBase: (value) => value / 3600 },
      { id: "day", label: "Days", toBase: (value) => value * 86400, fromBase: (value) => value / 86400 },
    ],
  },
];
