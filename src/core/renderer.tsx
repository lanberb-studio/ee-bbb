import type { FC, PropsWithChildren } from "react";
import { preinit } from "react-dom";
import { renderToReadableStream } from "react-dom/server";
import {
  createStaticHandler,
  createStaticRouter,
  type RouterContextProvider,
  StaticRouterProvider,
} from "react-router";
import { routes } from "./routes";

const CLIENT_ENTRY = "src/core/client.tsx";

interface ClientAssets {
  script: string;
  styles: string[];
}

type Manifest = Record<string, { file: string; css?: string[]; imports?: string[] }>;

const staticHandler = createStaticHandler(routes);

/** 読み込むJS・CSSのパスを返す */
const getClientAssets = async (request: Request, env: Env): Promise<ClientAssets> => {
  // 開発時のCSSは、ViteがJSから差し込む
  if (import.meta.env.DEV) {
    return { script: `/${CLIENT_ENTRY}`, styles: [] };
  }

  const response = await env.ASSETS.fetch(new URL("/.vite/manifest.json", request.url));
  if (!response.ok) {
    throw new Error(`manifestを読めません: ${response.status}`);
  }
  const manifest = await response.json<Manifest>();

  // 入口から静的に読み込まれるファイルをたどり、CSSを集める
  const keys = new Set([CLIENT_ENTRY]);
  const styles = new Set<string>();
  for (const key of keys) {
    for (const file of manifest[key].css ?? []) styles.add(`/${file}`);
    for (const imported of manifest[key].imports ?? []) keys.add(imported);
  }
  return { script: `/${manifest[CLIENT_ENTRY].file}`, styles: [...styles] };
};

/** CSSのタグを <head> に出す */
const Styles: FC<PropsWithChildren<{ hrefs: string[] }>> = ({ hrefs, children }) => {
  for (const href of hrefs) preinit(href, { as: "style" });
  return children;
};

export const renderPage = async (
  request: Request,
  env: Env,
  requestContext: RouterContextProvider,
): Promise<Response> => {
  const context = await staticHandler.query(request, { requestContext });
  if (context instanceof Response) return context;
  if (context.errors != null) throw Object.values(context.errors)[0];

  const { script, styles } = await getClientAssets(request, env);
  const { loaderData, actionData, errors } = context;

  const stream = await renderToReadableStream(
    <Styles hrefs={styles}>
      <StaticRouterProvider
        router={createStaticRouter(staticHandler.dataRoutes, context)}
        context={context}
        hydrate={false}
      />
    </Styles>,
    {
      // createBrowserRouter がこの変数を読む。データに "</script>" があってもタグが閉じないようにする
      bootstrapScriptContent: `window.__staticRouterHydrationData = ${JSON.stringify({ loaderData, actionData, errors }).replaceAll("<", "\\u003c")};`,
      bootstrapModules: [script],
    },
  );
  await stream.allReady;

  return new Response(stream, {
    headers: { "content-type": "text/html;charset=UTF-8" },
    status: context.statusCode,
  });
};
