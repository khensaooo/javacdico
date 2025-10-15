import { test } from "node:test";
import assert from "node:assert";
import { sum } from "./index.js";

test("sum function should add two numbers", () => {
  const result = sum(2, 3);
  assert.strictEqual(result, 5);
});

test("sum with negative numbers", () => {
  const result = sum(-1, -4);
  assert.strictEqual(result, -5);
});
