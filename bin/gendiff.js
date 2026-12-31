#!/usr/bin/env node

import { parseArgs } from "node:util";
import metadata from "../package.json" with { type: "json" };
import genDiff from "../src/index.js";

const help = `Usage: gendiff [options] <filepath1> <filepath2>

Compares two configuration files and shows a difference.

Options:
  -V, --version        output the version number
  -f, --format <type>  output format: stylish, plain, json (default: "stylish")
  -h, --help           display help for command`;

const main = () => {
  const { values, positionals } = parseArgs({
    options: {
      help: { type: "boolean", short: "h" },
      version: { type: "boolean", short: "V" },
      format: { type: "string", short: "f", default: "stylish" },
    },
    allowPositionals: true,
  });

  if (values.help) return help;
  if (values.version) return metadata.version;
  if (positionals.length !== 2) throw new Error("Expected two file paths. Run gendiff --help.");

  const [first, second] = positionals;
  return genDiff(first, second, values.format);
};

try {
  console.log(main());
} catch (error) {
  console.error(`gendiff: ${error.message}`);
  process.exitCode = 1;
}
