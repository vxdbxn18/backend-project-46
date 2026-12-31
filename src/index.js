import { readFileSync } from "node:fs";
import { extname, resolve } from "node:path";
import parse from "./parsers.js";

const readConfig = (filepath) => {
  const absolutePath = resolve(filepath);
  const format = extname(absolutePath).slice(1).toLowerCase();
  return parse(readFileSync(absolutePath, "utf8"), format);
};

const genDiff = (firstPath, secondPath) => {
  const first = readConfig(firstPath);
  const second = readConfig(secondPath);
  const keys = [...new Set([...Object.keys(first), ...Object.keys(second)])].sort();
  const lines = keys.flatMap((key) => {
    if (!Object.hasOwn(first, key)) return ["  + " + key + ": " + second[key]];
    if (!Object.hasOwn(second, key)) return ["  - " + key + ": " + first[key]];
    if (first[key] === second[key]) return ["    " + key + ": " + first[key]];
    return ["  - " + key + ": " + first[key], "  + " + key + ": " + second[key]];
  });
  return ["{", ...lines, "}"].join("\n");
};

export default genDiff;
