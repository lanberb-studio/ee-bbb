import { renderToReadableStream } from "react-dom/server";
import { StaticRouter } from "react-router";
import { GlobalCanvasProvider } from "../features/_/hooks/useGlobalCanvas";
import { ThemeStateProvider } from "../features/_/hooks/useTheme";
import { App } from "../features/app/App";

export const renderPage = async (req: Request, env: Env): Promise<Response> => {
  const url = new URL(req.url);

  let bootstrapModules: string[];
  const manifestRes = await env.ASSETS.fetch(new URL("/.vite/manifest.json", url));
  if (manifestRes.ok) {
    const manifest = (await manifestRes.json()) as Record<string, { file: string }>;
    bootstrapModules = [`/${manifest["src/core/client.tsx"].file}`];
  } else {
    bootstrapModules = ["/src/core/client.tsx"];
  }

  const app = await renderToReadableStream(
    <ThemeStateProvider>
      <GlobalCanvasProvider>
        <StaticRouter location={url.pathname}>
          <App />
        </StaticRouter>
      </GlobalCanvasProvider>
    </ThemeStateProvider>,
    { bootstrapModules },
  );

  return new Response(app, {
    headers: {
      "content-type": "text/html;charset=UTF-8",
    },
    status: 200,
  });
};
