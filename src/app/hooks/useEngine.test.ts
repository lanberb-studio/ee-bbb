// @vitest-environment happy-dom
import { describe, expect, it } from "vitest";
import { renderHook } from "./renderHook";
import { useEngine } from "./useEngine";

describe("useEngine", () => {
  it("contextを受け取るまではnullを返し、受け取ったらエンジンを返す", async () => {
    const { result, rerender } = await renderHook(useEngine, null as CanvasRenderingContext2D | null);
    expect(result.current).toBeNull();

    await rerender({} as CanvasRenderingContext2D);
    expect(result.current).toHaveProperty("render");
    expect(result.current).toHaveProperty("setter");
  });
});
