import { test } from "node:test";
import assert from "node:assert/strict";
import { capitalize, squish, slugify, titleCase, wordCount } from "../src/index.js";

test("capitalize", () => {
  assert.equal(capitalize("hello"), "Hello");
  assert.equal(capitalize(""), "");
});

test("squish", () => {
  assert.equal(squish("  a   b \n c "), "a b c");
});

test("slugify", () => {
  assert.equal(slugify("Hello, World!"), "hello-world");
  assert.equal(slugify("  Crème brûlée  "), "creme-brulee");
  assert.equal(slugify("a -- b__c"), "a-b-c");
  assert.equal(slugify(""), "");
});

test("titleCase", () => {
  assert.equal(titleCase("hello world"), "Hello World");
  assert.equal(titleCase("hELLO   wORLD"), "Hello   World");
  assert.equal(titleCase(""), "");
});

test("wordCount", () => {
  assert.equal(wordCount("one two  three"), 3);
  assert.equal(wordCount("  padded\n\tlines  "), 2);
  assert.equal(wordCount(""), 0);
  assert.equal(wordCount("   "), 0);
});
