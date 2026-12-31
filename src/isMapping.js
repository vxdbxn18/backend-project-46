const isMapping = (value) => value !== null && typeof value === "object" && !Array.isArray(value);

export default isMapping;
