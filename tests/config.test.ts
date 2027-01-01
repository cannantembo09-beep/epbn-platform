import assert from "node:assert/strict";
import { test } from "node:test";
import { getPort } from "../src/config.js";

test("PORT defaults to 3000", () => {
  assert.equal(getPort(undefined), 3000);
});

test("PORT accepts valid TCP ports", () => {
  assert.equal(getPort("1"), 1);
  assert.equal(getPort("8080"), 8080);
  assert.equal(getPort("65535"), 65535);
});

test("PORT rejects invalid values", () => {
  for (const value of ["", "0", "65536", "3.5", "-1", "abc"]) {
    assert.throws(() => getPort(value), /PORT must be an integer/);
  }
});
