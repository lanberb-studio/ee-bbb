import { type LoaderFunctionArgs, RouterContextProvider } from "react-router";
import { describe, expect, it } from "vitest";
import { apiFetchContext } from "../../_/utils/apiFetchContext";
import { blogListLoader } from "./blogListLoader";

describe("blogListLoader", () => {
  it("APIが失敗したら、エラーにする", async () => {
    const context = new RouterContextProvider();
    context.set(apiFetchContext, async () => new Response(null, { status: 500 }));

    await expect(blogListLoader({ context } as unknown as LoaderFunctionArgs)).rejects.toThrow("500");
  });
});
