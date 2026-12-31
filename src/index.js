import { readFileSync } from "node:fs";
import { extname, resolve } from "node:path";
import parse from "./parsers.js";
import isMapping from "./isMapping.js";
import buildDiff from "./buildDiff.js";
import format from "./formatters/index.js";

const readConfig = (filepath) => {
  const absolutePath = resolve(filepath);
  const format = extname(absolutePath).slice(1).toLowerCase();
  const config = parse(readFileSync(absolutePath, "utf8"), format);
  if (!isMapping(config)) throw new TypeError(`Expected an object in ${filepath}`);
  return config;
};

const genDiff = (firstPath, secondPath, formatName = "stylish") => {
  const diff = buildDiff(readConfig(firstPath), readConfig(secondPath));
  return format(diff, formatName);
};

export default genDiff;
