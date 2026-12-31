import isMapping from "../isMapping.js";

const indent = (depth) => "    ".repeat(depth);
const block = (lines, depth) => ["{", ...lines, `${indent(depth)}}`].join("\n");

const formatValue = (value, depth) => {
  if (Array.isArray(value)) return JSON.stringify(value);
  if (!isMapping(value)) return String(value);

  const lines = Object.entries(value).map(
    ([key, item]) => `${indent(depth + 1)}${key}: ${formatValue(item, depth + 1)}`,
  );
  return block(lines, depth);
};

const stylish = (diff, depth = 0) => {
  const lines = diff.flatMap((node) => {
    const prefix = (sign) => `${indent(depth)}  ${sign} ${node.key}: `;
    const line = (sign, value) => prefix(sign) + formatValue(value, depth + 1);

    switch (node.type) {
      case "nested":
        return [prefix(" ") + stylish(node.children, depth + 1)];
      case "added":
        return [line("+", node.value)];
      case "removed":
        return [line("-", node.value)];
      case "unchanged":
        return [line(" ", node.value)];
      case "changed":
        return [line("-", node.oldValue), line("+", node.newValue)];
      default:
        throw new Error(`Unknown difference type: ${node.type}`);
    }
  });
  return block(lines, depth);
};

export default stylish;
