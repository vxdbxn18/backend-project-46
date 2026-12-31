const formatNode = (node) => {
  const { key, type, value } = node;
  switch (type) {
    case "added":
      return [`  + ${key}: ${value}`];
    case "removed":
      return [`  - ${key}: ${value}`];
    case "unchanged":
      return [`    ${key}: ${value}`];
    case "changed":
      return [`  - ${key}: ${node.oldValue}`, `  + ${key}: ${node.newValue}`];
    default:
      throw new Error(`Unknown difference type: ${type}`);
  }
};

const stylish = (diff) => ["{", ...diff.flatMap(formatNode), "}"].join("\n");

export default stylish;
