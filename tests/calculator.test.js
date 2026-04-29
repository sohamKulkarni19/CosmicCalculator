import test from "node:test";
import assert from "node:assert/strict";
import {
  evaluateScientificExpression,
  evaluateStandardExpression,
} from "../src/utils/calculator.js";
import { convertValues } from "../src/utils/conversions.js";
import { conversionCategories } from "../src/data/conversions.js";
import { formatProgrammerValue } from "../src/utils/programmer.js";

test("standard calculator handles arithmetic and percent safely", () => {
  assert.equal(evaluateStandardExpression("2+3*4"), "14");
  assert.equal(evaluateStandardExpression("50%"), "0.5");
  assert.equal(evaluateStandardExpression("alert(1)"), "Error");
});

test("scientific calculator evaluates functions and rejects invalid domains", () => {
  assert.equal(evaluateScientificExpression("sin(pi/2)"), "1");
  assert.equal(evaluateScientificExpression("2^3^2"), "512");
  assert.equal(evaluateScientificExpression("sqrt(16)+4!"), "28");
  assert.equal(evaluateScientificExpression("sqrt(-1)"), "Error");
  assert.equal(evaluateScientificExpression("171!"), "Error");
});

test("conversions return stable values and tolerate missing categories", () => {
  const length = conversionCategories.find((category) => category.id === "length");
  const results = convertValues(length, "1", "kilometer");
  const miles = results.find((entry) => entry.id === "mile");

  assert.equal(miles.value, "0.62137119");
  assert.deepEqual(convertValues(undefined, "1", "meter"), []);
});

test("programmer mode rejects partial invalid values instead of parsing them loosely", () => {
  const valid = formatProgrammerValue("1010", "BIN", "0011", "AND", "1");
  const invalid = formatProgrammerValue("102", "BIN", "1", "AND", "1");

  assert.equal(valid[0].value, "2");
  assert.equal(invalid[0].value, "Invalid BIN value");
});
