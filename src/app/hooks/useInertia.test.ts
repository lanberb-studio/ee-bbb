// @vitest-environment happy-dom
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { renderHook } from "./renderHook";
import { useInertia } from "./useInertia";

let frames: Map<number, () => void>;

/** 予約済みのフレームを1つ進める */
const runFrame = () => {
  const callbacks = [...frames.values()];
  frames.clear();
  for (const callback of callbacks) callback();
};

beforeEach(() => {
  frames = new Map();
  let id = 0;
  vi.stubGlobal("requestAnimationFrame", (callback: () => void) => {
    id += 1;
    frames.set(id, callback);
    return id;
  });
  vi.stubGlobal("cancelAnimationFrame", (id: number) => frames.delete(id));
});

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("useInertia", () => {
  it("フレームごとに減衰した速度を渡し、十分遅くなったら止まる", async () => {
    const { result } = await renderHook(useInertia, undefined);
    const handleMove = vi.fn();

    result.current.setInertiaVelocity(0.6, 0);
    result.current.startInertia(handleMove);
    runFrame();
    expect(handleMove).toHaveBeenLastCalledWith(0.6 * 0.94, 0);
    runFrame();
    expect(handleMove).toHaveBeenLastCalledWith(0.6 * 0.94 * 0.94, 0);
    runFrame();

    expect(handleMove).toHaveBeenCalledTimes(2);
    expect(frames.size).toBe(0);
  });

  it("途中で止められる", async () => {
    const { result } = await renderHook(useInertia, undefined);
    const handleMove = vi.fn();

    result.current.setInertiaVelocity(10, 10);
    result.current.startInertia(handleMove);
    result.current.stopInertia();
    runFrame();

    expect(handleMove).not.toHaveBeenCalled();
  });

  it("動いていないときに止めても何も起きない", async () => {
    const { result } = await renderHook(useInertia, undefined);
    expect(() => result.current.stopInertia()).not.toThrow();
  });
});
