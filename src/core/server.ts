import { handleRequestListBlog } from "../features/blog/api/blog";
import { renderPage } from "./renderer";

export default {
  async fetch(req, env, _ctx): Promise<Response> {
    const url = new URL(req.url);

    // 静的アセットがあればそのまま返す
    const assetRes = await env.ASSETS.fetch(req);
    if (assetRes.ok) return assetRes;

    // APIリクエスト
    if (url.pathname.startsWith("/api/")) {
      if (url.pathname === "/api/blogs") {
        return handleRequestListBlog(req);
      }
      return new Response("Not Found", { status: 404 });
    }

    return renderPage(req, env);
  },
} satisfies ExportedHandler<Env>;
