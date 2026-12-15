import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    // Sobe o servidor de produção do Next.js antes dos testes e o desliga no fim
    globalSetup: "./tests/global-setup.js",
    include: ["tests/**/*.test.js"],
    testTimeout: 15_000,
  },
});
