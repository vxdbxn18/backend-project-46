import stylish from "./stylish.js";
import plain from "./plain.js";

const format = (diff, name) => {
  switch (name) {
    case "stylish":
      return stylish(diff);
    case "plain":
      return plain(diff);
    default:
      throw new Error(`Unsupported output format: ${name}`);
  }
};

export default format;
