import { readFileSync } from "node:fs";
import { join, relative } from "node:path";
import { expect, test } from "vitest";
import genDiff from "../src/index.js";

const fixture = (name) => join(import.meta.dirname, "..", "__fixtures__", name);
const expected = (name) => readFileSync(fixture(name), "utf8").trimEnd();
const first = fixture("file1.json");
const second = fixture("file2.json");

test.each([
  ["json", "json"],
  ["yml", "yaml"],
  ["json", "yaml"],
  ["yml", "json"],
])("compares flat %s and %s files in alphabetical order", (left, right) => {
  const before = fixture(`file1.${left}`);
  const after = fixture(`file2.${right}`);
  expect(genDiff(before, after)).toBe(expected("flat.txt"));
});

const nestedPairs = [
  ["before.json", "after.json"],
  ["before.yml", "after.yaml"],
  ["before.json", "after.yaml"],
];

test.each(nestedPairs)("compares nested %s and %s", (left, right) => {
  expect(genDiff(fixture(left), fixture(right))).toBe(expected("stylish.txt"));
});

test.each(nestedPairs)("describes changes in %s and %s as plain text", (left, right) => {
  expect(genDiff(fixture(left), fixture(right), "plain")).toBe(expected("plain.txt"));
});

test.each(nestedPairs)("returns a JSON tree for %s and %s", (left, right) => {
  const result = genDiff(fixture(left), fixture(right), "json");
  expect(JSON.parse(result)).toStrictEqual(JSON.parse(expected("diff.json")));
});

test.each(nestedPairs)("supports explicit stylish output for %s and %s", (left, right) => {
  expect(genDiff(fixture(left), fixture(right), "stylish")).toBe(expected("stylish.txt"));
});

test("uses stylish by default", () => {
  expect(genDiff(first, second, "stylish")).toBe(genDiff(first, second));
});

test("omits identical subtrees from plain output", () => {
  expect(genDiff(fixture("before.json"), fixture("before.yml"), "plain")).toBe("");
});

test("includes the unsupported output format in the error", () => {
  expect(() => genDiff(first, second, "xml")).toThrow(/xml/);
});

test("resolves paths from the current working directory", () => {
  expect(genDiff(relative(process.cwd(), first), second)).toBe(expected("flat.txt"));
});

test("compares empty configurations", () => {
  const empty = fixture("empty.json");
  expect(genDiff(empty, empty)).toBe("{\n}");
});

test("distinguishes scalar types, missing keys and arrays", () => {
  expect(genDiff(fixture("edge1.json"), fixture("edge2.json"))).toBe(expected("edge.txt"));
});

test("requires a mapping at the root", () => {
  expect(() => genDiff(fixture("invalid-root.json"), second)).toThrow(/expected an object/i);
});

test("rejects unsupported file extensions", () => {
  expect(() => genDiff(first, fixture("flat.txt"))).toThrow(/unsupported input format/i);
});
