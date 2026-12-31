import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "node",
    include: ["__tests__/**/*.test.js"],
    coverage: {
      provider: "v8",
      include: ["src/**/*.js"],
      reporter: ["text", "lcov", "json", "clover"],
      thresholds: { lines: 90, functions: 90, statements: 90, branches: 80 },
    },
  },
});
