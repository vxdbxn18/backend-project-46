import { parse as parseYaml } from "yaml";

const parse = (data, format) => {
  if (format === "json") return JSON.parse(data.replace(/^\uFEFF/, ""));
  if (format === "yaml" || format === "yml") return parseYaml(data);
  throw new Error(`Unsupported input format: ${format || "(no extension)"}`);
};

export default parse;
