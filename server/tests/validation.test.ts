import test from "node:test";
import assert from "node:assert/strict";
import {
  isBcryptPasswordWithinLimit,
  isHttpUrl,
  parseBoundedInteger
} from "../src/utils/validation.js";

test("pagination parser uses defaults and accepts valid positive integers", () => {
  assert.equal(parseBoundedInteger(undefined, 1, 100_000), 1);
  assert.equal(parseBoundedInteger("25", 1, 100_000), 25);
  assert.equal(parseBoundedInteger("50", 20, 50), 50);
});

test("pagination parser rejects malformed, fractional and out-of-range values", () => {
  for (const value of ["0", "-1", "1.5", "1e3", "100001", "", "NaN"]) {
    assert.equal(parseBoundedInteger(value, 1, 100_000), null, `reject ${value}`);
  }
  assert.equal(parseBoundedInteger(["1", "2"], 1, 100_000), null);
  assert.equal(parseBoundedInteger(2, 1, 100_000), null);
});

test("media URL validator accepts HTTP and HTTPS only", () => {
  assert.equal(isHttpUrl("https://cdn.example.com/audio.mp3"), true);
  assert.equal(isHttpUrl("http://localhost:4000/cover.png"), true);
  assert.equal(isHttpUrl("ftp://cdn.example.com/audio.mp3"), false);
  assert.equal(isHttpUrl("data:audio/mpeg;base64,AAAA"), false);
  assert.equal(isHttpUrl("javascript:alert(1)"), false);
  assert.equal(isHttpUrl("not a URL"), false);
  assert.equal(isHttpUrl("https://user:password@example.com/audio.mp3"), false);
});

test("bcrypt password validation uses UTF-8 bytes, not character count", () => {
  assert.equal(isBcryptPasswordWithinLimit("a".repeat(72)), true);
  assert.equal(isBcryptPasswordWithinLimit("a".repeat(73)), false);
  assert.equal(isBcryptPasswordWithinLimit("😀".repeat(18)), true);
  assert.equal(isBcryptPasswordWithinLimit("😀".repeat(19)), false);
  assert.equal(isBcryptPasswordWithinLimit("a".repeat(71) + "é"), false);
});
