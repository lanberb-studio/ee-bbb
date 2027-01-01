import { defineConfig } from "vitest/config";

// WorkersとReactのプラグインを読み込まないよう、vite.config.ts とは分ける
export default defineConfig({
  test: {
    include: ["src/**/*.test.ts"],
    // 新しいディレクトリへの移行（#31・#37）でテストが入るまで、0件でも成功させる
    passWithNoTests: true,
    coverage: {
      enabled: true,
      provider: "v8",
      include: ["src/{core,app,features}/**/*.ts"],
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
