// @vitest-environment happy-dom
import { act } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { renderHook } from "./renderHook";

const createCanvas = (context: object | null) => {
  const element = document.createElement("canvas");
  Object.defineProperties(element, { clientWidth: { value: 100 }, clientHeight: { value: 50 } });
  element.getContext = vi.fn().mockReturnValue(context);
  return element;
};

/** devicePixelRatio は読み込み時に決まるため、windowを差し替えてから読み込み直す */
const importUseCanvas = async (window: unknown) => {
  vi.resetModules();
  vi.stubGlobal("window", window);
  const { useCanvas } = await import("./useCanvas");
  vi.unstubAllGlobals();
  return useCanvas;
};

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("useCanvas", () => {
  it.each([
    { name: "devicePixelRatioの2倍で描画する", window: { devicePixelRatio: 3 }, ratio: 6 },
    { name: "devicePixelRatioが無ければ1とみなす", window: {}, ratio: 2 },
    { name: "サーバーではdevicePixelRatioを1とみなす", window: undefined, ratio: 2 },
  ])("$name", async ({ window, ratio }) => {
    const useCanvas = await importUseCanvas(window);
    const { result } = await renderHook(useCanvas, undefined);
    const context = { scale: vi.fn() };
    const element = createCanvas(context);

    await act(async () => result.current.canvasRef(element));

    expect(element.width).toBe(100 * ratio);
    expect(element.height).toBe(50 * ratio);
    expect(context.scale).toHaveBeenCalledWith(ratio, ratio);
    expect(result.current.element).toBe(element);
    expect(result.current.context2d).toBe(context);
  });

  it("要素が外れたときは何もしない", async () => {
    const useCanvas = await importUseCanvas({});
    const { result } = await renderHook(useCanvas, undefined);

    await act(async () => result.current.canvasRef(null));

    expect(result.current.element).toBeNull();
  });

  it("contextを取得できなくても要素は保持する", async () => {
    const useCanvas = await importUseCanvas({});
    const { result } = await renderHook(useCanvas, undefined);
    const element = createCanvas(null);

    await act(async () => result.current.canvasRef(element));

    expect(result.current.element).toBe(element);
    expect(result.current.context2d).toBeNull();
  });
});
