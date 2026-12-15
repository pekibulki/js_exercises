const test = require("node:test");
const assert = require("node:assert/strict");
const { spinalCase } = require("./fcc_spinalcaseconverter.js");

test("converts spaces to dashes", () => {
  assert.equal(spinalCase("This Is Spinal Tap"), "this-is-spinal-tap");
});

test("splits camelCase", () => {
  assert.equal(spinalCase("thisIsSpinalTap"), "this-is-spinal-tap");
});

test("splits camelCase and removes dashes and spaces", () => {
  assert.equal(spinalCase("thisIs_spinal tap"), "this-is-spinal-tap");
});

test("removes multiple spaces", () => {
  assert.equal(spinalCase("Hello   World"), "hello-world");
});