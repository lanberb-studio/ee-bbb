// @vitest-environment happy-dom
import { act } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { renderHook } from "./renderHook";
import { useDataFetch } from "./useDataFetch";

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("useDataFetch", () => {
  it("取得したデータを返す", async () => {
    const fetchMock = vi.fn().mockResolvedValue(Response.json({ id: 1 }));
    vi.stubGlobal("fetch", fetchMock);

    const { result } = await renderHook(useDataFetch, "/api/blogs");

    expect(fetchMock).toHaveBeenCalledWith("/api/blogs");
    expect(result.current).toEqual({ data: { id: 1 }, error: null });
  });

  it("失敗したらエラーを返す", async () => {
    const error = new Error("network");
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(error));

    const { result } = await renderHook(useDataFetch, "/api/blogs");

    expect(result.current).toEqual({ data: null, error });
  });

  it.each([
    { name: "成功", response: () => Promise.resolve(Response.json("old")) },
    { name: "失敗", response: () => Promise.reject(new Error("old")) },
  ])("URLが変わった後に届いた古い応答（$name）は使わない", async ({ response }) => {
    let settle = () => {};
    const oldResponse = new Promise<void>((resolve) => {
      settle = resolve;
    }).then(response);
    vi.stubGlobal("fetch", vi.fn().mockReturnValueOnce(oldResponse).mockResolvedValueOnce(Response.json("new")));

    const { result, rerender } = await renderHook(useDataFetch, "/old");
    await rerender("/new");
    await act(async () => settle());

    expect(result.current).toEqual({ data: "new", error: null });
  });
});
