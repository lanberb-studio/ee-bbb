import { describe, expect, it } from "vitest";
import server from "./server";

/** `assets` にあるパスだけを返す静的アセット */
const request = (path: string, assets: Record<string, string> = {}) => {
  const env = {
    ASSETS: {
      fetch: async (input: Request | URL) => {
        const { pathname } = new URL(input instanceof Request ? input.url : input);
        return pathname in assets ? new Response(assets[pathname]) : new Response(null, { status: 404 });
      },
    },
  } as unknown as Env;

  return server.fetch(
    new Request(`https://example.com${path}`) as Parameters<typeof server.fetch>[0],
    env,
    {} as ExecutionContext,
  );
};

describe("server", () => {
  it("静的アセットがあればそのまま返す", async () => {
    const response = await request("/favicon.ico", { "/favicon.ico": "icon" });
    expect(await response.text()).toBe("icon");
  });

  it("ブログ一覧のAPIを返す", async () => {
    const response = await request("/api/blogs");
    expect(response.status).toBe(200);
    expect(await response.json()).toHaveProperty("blogs");
  });

  it("無いAPIは404を返す", async () => {
    const response = await request("/api/unknown");
    expect(response.status).toBe(404);
  });

  it("開発時は、ソースのclient.tsxを読み込むHTMLを返す", async () => {
    const response = await request("/");
    expect(response.status).toBe(200);
    expect(response.headers.get("content-type")).toBe("text/html;charset=UTF-8");
    expect(await response.text()).toContain('src="/src/core/client.tsx"');
  });

  it("ビルド後は、manifestにあるファイルを読み込むHTMLを返す", async () => {
    const response = await request("/", {
      "/.vite/manifest.json": JSON.stringify({ "src/core/client.tsx": { file: "assets/client.js" } }),
    });
    expect(await response.text()).toContain('src="/assets/client.js"');
  });
});
