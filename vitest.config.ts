import mdx from "@mdx-js/rollup";
import { defineConfig } from "vitest/config";

// WorkersとReactのプラグインを読み込まないよう、vite.config.ts とは分ける
export default defineConfig({
  plugins: [{ enforce: "pre", ...mdx({ jsxImportSource: "@emotion/react" }) }],
  test: {
    include: ["src/**/*.test.ts"],
    coverage: {
      enabled: true,
      provider: "v8",
      include: ["src/{core,features}/**/*.ts"],
      exclude: [
        "**/*.test.ts",
        "**/*.d.ts",
        // フックのテストは必須にしない
        "**/hooks/**",
        // Canvasに絵を描く部分。座標や慣性の計算は対象に含む
        "src/features/_/canvas-engines/render.ts",
      ],
      thresholds: { 100: true },
    },
  },
});
