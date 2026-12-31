const formatValue = (value) => {
  if (typeof value === "string") return `'${value}'`;
  if (value !== null && typeof value === "object") return "[complex value]";
  return String(value);
};

const describe = (diff, path = []) =>
  diff.flatMap((node) => {
    const nextPath = [...path, node.key];
    const property = `Property '${nextPath.join(".")}'`;
    switch (node.type) {
      case "nested":
        return describe(node.children, nextPath);
      case "added":
        return [`${property} was added with value: ${formatValue(node.value)}`];
      case "removed":
        return [`${property} was removed`];
      case "changed":
        return [
          `${property} was updated. From ${formatValue(node.oldValue)} to ${formatValue(node.newValue)}`,
        ];
      case "unchanged":
        return [];
      default:
        throw new Error(`Unknown difference type: ${node.type}`);
    }
  });

const plain = (diff) => describe(diff).join("\n");

export default plain;
