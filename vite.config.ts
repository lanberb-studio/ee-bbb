import { cloudflare } from "@cloudflare/vite-plugin";
import react from "@vitejs/plugin-react";
import mdx from "@mdx-js/rollup";
import { defineConfig, type Plugin } from "vite";

/** サーバー専用のファイルがブラウザ側から読み込まれたら、エラーにする */
const serverOnly = (): Plugin => ({
  name: "server-only",
  enforce: "pre",
  applyToEnvironment: (environment) => environment.name === "client",
  load: {
    filter: { id: /\/src\/(core\/(server|renderer)\.tsx?|features\/[^/]+\/server\.ts)/ },
    handler(id) {
      this.error(`サーバー専用のファイルを、ブラウザ側から読み込んでいます: ${id}`);
    },
  },
});

// https://vite.dev/config/
export default defineConfig({
  build: {
    rolldownOptions: {
      input: "./src/core/client.tsx",
    },
    manifest: true,
  },
  plugins: [
    serverOnly(),
    cloudflare(),
    /**
     * @see https://mdxjs.com/docs/getting-started/#vite
     */
    {enforce: "pre", ...mdx({
      jsxImportSource: "@emotion/react",
    })},
    react({
      jsxImportSource: "@emotion/react",
    }),
  ],
});
