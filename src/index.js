import { readFileSync } from "node:fs";
import { extname, resolve } from "node:path";
import parse from "./parsers.js";
import buildDiff from "./buildDiff.js";
import stylish from "./formatters/stylish.js";

const readConfig = (filepath) => {
  const absolutePath = resolve(filepath);
  const format = extname(absolutePath).slice(1).toLowerCase();
  return parse(readFileSync(absolutePath, "utf8"), format);
};

const genDiff = (firstPath, secondPath) => {
  const diff = buildDiff(readConfig(firstPath), readConfig(secondPath));
  return stylish(diff);
};

export default genDiff;
