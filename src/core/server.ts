import { RouterContextProvider } from "react-router";
import { apiFetchContext } from "../features/_/utils/apiFetchContext";
import { handleRequestListBlog } from "../features/blog/api/blog";
import { renderPage } from "./renderer";

const handleApi = (path: string, req: Request) =>
  path === "/api/blogs" ? handleRequestListBlog(req) : new Response("Not Found", { status: 404 });

export default {
  async fetch(req, env, _ctx): Promise<Response> {
    const url = new URL(req.url);
    if (url.pathname.startsWith("/api/")) return handleApi(url.pathname, req);
    const context = new RouterContextProvider();
    context.set(apiFetchContext, async (input) => handleApi(String(input), req));
    return renderPage(req, env, context);
  },
} satisfies ExportedHandler<Env>;
