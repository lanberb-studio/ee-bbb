// @vitest-environment happy-dom
import { afterEach, describe, expect, it, vi } from "vitest";
import { renderHook } from "./renderHook";
import { useListImages } from "./useListImages";

/** srcを入れると読み込みが終わる、200x100の画像 */
const stubImage = (event: "onload" | "onerror") => {
  vi.stubGlobal(
    "Image",
    class {
      width = 200;
      height = 100;
      onload = () => {};
      onerror = () => {};
      set src(_: string) {
        queueMicrotask(() => this[event]());
      }
    },
  );
};

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("useListImages", () => {
  it("縦横比を保って、指定した幅の画像を順番どおりに返す", async () => {
    stubImage("onload");
    const { result } = await renderHook(useListImages, [
      { imageUrl: "/a.png", width: 100 },
      { imageUrl: "/b.png", width: 400 },
    ]);

    expect(result.current).toMatchObject([
      { imageUrl: "/a.png", image: { width: 100, height: 50 } },
      { imageUrl: "/b.png", image: { width: 400, height: 200 } },
    ]);
  });

  it("読み込めなければエラーを記録し、空のままにする", async () => {
    stubImage("onerror");
    const consoleError = vi.spyOn(console, "error").mockImplementation(() => {});
    const { result } = await renderHook(useListImages, [{ imageUrl: "/a.png", width: 100 }]);

    expect(consoleError).toHaveBeenCalledOnce();
    expect(result.current).toEqual([]);
  });
});
