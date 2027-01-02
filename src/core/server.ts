import { Hono } from "hono";
import { RouterContextProvider } from "react-router";
import { apiFetchContext } from "../features/_/utils/apiFetchContext";
import { blogs } from "../features/blog/api/blog";
import { renderPage } from "./renderer";

const app = new Hono<{ Bindings: Env }>();

app.route("/api/blogs", blogs);
app.all("/api/*", (c) => c.notFound());

app.get("*", (c) => {
  const context = new RouterContextProvider();
  context.set(apiFetchContext, async (input, init) => app.request(input, init, c.env, c.executionCtx));
  return renderPage(c.req.raw, c.env, context);
});

export default app;
