import { afterEach, describe, expect, it, vi } from "vitest";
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

const MANIFEST_PATH = "/.vite/manifest.json";

describe("server", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.restoreAllMocks();
  });

  it("ブログ一覧のAPIを返す", async () => {
    const response = await request("/api/blogs");
    expect(response.status).toBe(200);
    expect(await response.json()).toHaveProperty("blogs");
  });

  it("無いAPIは404を返す", async () => {
    const response = await request("/api/unknown");
    expect(response.status).toBe(404);
    expect(response.headers.get("content-type")).not.toContain("text/html");
  });

  it("ページは、loaderで取ったデータを描画したHTMLを返す", async () => {
    const fetchSpy = vi.spyOn(globalThis, "fetch");
    const response = await request("/blog");
    const html = await response.text();

    expect(response.status).toBe(200);
    expect(response.headers.get("content-type")).toBe("text/html;charset=UTF-8");
    expect(html).toContain("フロントエンドカンファレンス東京のデザイナーをやっている</h3>");
    expect(html).toContain("window.__staticRouterHydrationData = ");
    // APIはHTTPを通さず、同じWorkerの中で呼ぶ
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it("無いページは404を返す", async () => {
    const response = await request("/unknown");
    expect(response.status).toBe(404);
  });

  it("開発時は、ソースのclient.tsxを読み込む", async () => {
    const response = await request("/");
    expect(await response.text()).toContain('src="/src/core/client.tsx"');
  });

  it("本番では、manifestにあるJSとCSSを読み込む", async () => {
    vi.stubEnv("DEV", false);
    const response = await request("/", {
      [MANIFEST_PATH]: JSON.stringify({
        "src/core/client.tsx": { file: "assets/client.js", css: ["assets/client.css"], imports: ["_shared.js"] },
        "_shared.js": { file: "assets/shared.js", css: ["assets/shared.css"] },
      }),
    });
    const [head, body] = (await response.text()).split("</head>");
    expect(body).toContain('src="/assets/client.js"');
    expect(head).toMatch(/<link[^>]+rel="stylesheet"[^>]+href="\/assets\/client\.css"/);
    expect(head).toMatch(/<link[^>]+rel="stylesheet"[^>]+href="\/assets\/shared\.css"/);
  });

  it("本番でmanifestを読めないときは、500を返す", async () => {
    vi.stubEnv("DEV", false);
    vi.spyOn(console, "error").mockImplementation(() => {});
    const response = await request("/");
    expect(response.status).toBe(500);
  });
});
