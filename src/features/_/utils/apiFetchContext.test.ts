import { RouterContextProvider } from "react-router";
import { afterEach, describe, expect, it, vi } from "vitest";
import { apiFetchContext } from "./apiFetchContext";

describe("apiFetchContext", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("差し替えなければ、HTTPで呼ぶ", async () => {
    const response = new Response();
    const fetchSpy = vi.spyOn(globalThis, "fetch").mockResolvedValue(response);

    expect(await new RouterContextProvider().get(apiFetchContext)("/api/blogs")).toBe(response);
    expect(fetchSpy).toHaveBeenCalledWith("/api/blogs", undefined);
  });
});
