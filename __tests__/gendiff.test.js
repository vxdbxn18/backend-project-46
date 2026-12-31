import { readFileSync } from "node:fs";
import { join, relative } from "node:path";
import { describe, expect, test } from "vitest";
import genDiff from "../src/index.js";

const fixture = (name) => join(import.meta.dirname, "..", "__fixtures__", name);
const expected = (name) => readFileSync(fixture(name), "utf8").trimEnd();
const first = fixture("before.json");
const second = fixture("after.json");

describe.each([
  ["before.json", "after.json"],
  ["before.yml", "after.yaml"],
  ["before.json", "after.yaml"],
  ["before.yml", "after.json"],
])("compare %s and %s", (left, right) => {
  const before = fixture(left);
  const after = fixture(right);

  test("uses stylish by default", () => {
    expect(genDiff(before, after)).toBe(expected("stylish.txt"));
  });

  test("supports explicit stylish output", () => {
    expect(genDiff(before, after, "stylish")).toBe(expected("stylish.txt"));
  });

  test("describes changes as plain text", () => {
    expect(genDiff(before, after, "plain")).toBe(expected("plain.txt"));
  });

  test("preserves values and node types in JSON output", () => {
    const result = genDiff(before, after, "json");
    expect(JSON.parse(result)).toStrictEqual(JSON.parse(expected("diff.json")));
  });
});

test("omits identical subtrees from plain output", () => {
  expect(genDiff(first, fixture("before.yml"), "plain")).toBe("");
});

test("includes the unsupported output format in the error", () => {
  expect(() => genDiff(first, second, "xml")).toThrow(/xml/);
});

test("resolves paths from the current working directory", () => {
  expect(genDiff(relative(process.cwd(), first), second)).toBe(expected("stylish.txt"));
});

const edge1 = fixture("edge1.json");
const edge2 = fixture("edge2.json");

test("distinguishes scalar types, missing keys and arrays", () => {
  expect(genDiff(edge1, edge2)).toBe(expected("edge.txt"));
});

test("preserves empty mappings and equal arrays in JSON output", () => {
  const diff = JSON.parse(genDiff(edge1, edge2, "json"));
  expect(diff).toContainEqual({ key: "empty", type: "nested", children: [] });
  expect(diff).toContainEqual({ key: "same", type: "unchanged", value: [1, 2] });
});

test("distinguishes strings and numbers in a nested path", () => {
  expect(genDiff(edge1, edge2, "plain")).toContain(
    "Property 'values.zero' was updated. From 0 to '0'",
  );
});

test("requires a mapping at the root", () => {
  expect(() => genDiff(fixture("diff.json"), second)).toThrow(/expected an object/i);
});

test("rejects unsupported file extensions", () => {
  expect(() => genDiff(first, fixture("plain.txt"))).toThrow(/unsupported input format/i);
});
