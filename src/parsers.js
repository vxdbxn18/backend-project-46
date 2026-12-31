const parse = (data, format) => {
  if (format === "json") return JSON.parse(data);
  throw new Error(`Unsupported input format: ${format || "(no extension)"}`);
};

export default parse;
