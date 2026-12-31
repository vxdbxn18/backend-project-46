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

test("resolves paths from the current working directory", () => {
  expect(genDiff(relative(process.cwd(), first), second)).toBe(expected("flat.txt"));
});

test("compares empty configurations", () => {
  const empty = fixture("empty.json");
  expect(genDiff(empty, empty)).toBe("{\n}");
});

test("rejects unsupported file extensions", () => {
  expect(() => genDiff(first, fixture("flat.txt"))).toThrow(/unsupported input format/i);
});
