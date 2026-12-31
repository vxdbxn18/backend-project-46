import { isDeepStrictEqual } from "node:util";
import isMapping from "./isMapping.js";

const buildDiff = (before, after) => {
  const keys = new Set([...Object.keys(before), ...Object.keys(after)]);
  return [...keys].toSorted().map((key) => {
    if (!Object.hasOwn(before, key)) {
      return { key, type: "added", value: after[key] };
    }
    if (!Object.hasOwn(after, key)) {
      return { key, type: "removed", value: before[key] };
    }

    const oldValue = before[key];
    const newValue = after[key];
    if (isMapping(oldValue) && isMapping(newValue)) {
      return { key, type: "nested", children: buildDiff(oldValue, newValue) };
    }
    if (isDeepStrictEqual(oldValue, newValue)) {
      return { key, type: "unchanged", value: oldValue };
    }
    return { key, type: "changed", oldValue, newValue };
  });
};

export default buildDiff;
