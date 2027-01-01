import { renderToReadableStream } from "react-dom/server";
import { StaticRouter } from "react-router";
import { GlobalCanvasProvider } from "../features/_/hooks/useGlobalCanvas";
import { ThemeStateProvider } from "../features/_/hooks/useTheme";
import { App } from "../features/app/App";

export const renderPage = async (req: Request, env: Env): Promise<Response> => {
  const url = new URL(req.url);

  let bootstrapModules: string[];
  let bootstrapScriptContent: string | undefined;
  const manifestRes = await env.ASSETS.fetch(new URL("/.vite/manifest.json", url));
  if (manifestRes.ok) {
    const manifest = (await manifestRes.json()) as Record<string, { file: string }>;
    bootstrapModules = [`/${manifest["src/core/client.tsx"].file}`];
  } else {
    // dev mode: Vite dev serverがクライアントコードを配信
    // React Refresh preamble: モジュール評価前にグローバル変数を設定する
    // bootstrapScriptContent は通常の<script>を生成するため、module scriptsより先に実行される
    bootstrapScriptContent =
      "window.$RefreshReg$ = () => {};window.$RefreshSig$ = () => (type) => type;window.__vite_plugin_react_preamble_installed__ = true;";
    bootstrapModules = ["/@vite/client", "/src/core/client.tsx"];
  }

  const app = await renderToReadableStream(
    <ThemeStateProvider>
      <GlobalCanvasProvider>
        <StaticRouter location={url.pathname}>
          <App />
        </StaticRouter>
      </GlobalCanvasProvider>
    </ThemeStateProvider>,
    { bootstrapModules, bootstrapScriptContent },
  );

  return new Response(app, {
    headers: {
      "content-type": "text/html;charset=UTF-8",
    },
    status: 200,
  });
};
