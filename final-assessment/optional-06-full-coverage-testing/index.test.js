import { test } from "node:test";
import assert from "node:assert";
import sum from "./index.js";

test("should return correct sum for valid positive numbers", () => {
  assert.strictEqual(sum(3, 5), 8);
});

test("should return 0 if one or both values are non-number", () => {
  assert.strictEqual(sum("3", 5), 0);
  assert.strictEqual(sum(3, "5"), 0);
  assert.strictEqual(sum("a", "b"), 0);
});

test("should return 0 if one or both numbers are negative", () => {
  assert.strictEqual(sum(-3, 5), 0);
  assert.strictEqual(sum(3, -5), 0);
  assert.strictEqual(sum(-3, -5), 0);
});

test("should return 0 if no arguments provided", () => {
  assert.strictEqual(sum(), 0);
});
