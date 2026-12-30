// @vitest-environment happy-dom
import { act } from "react";
import { describe, expect, it } from "vitest";
import { renderHook } from "./renderHook";
import { usePointer } from "./usePointer";

const dispatch = (element: HTMLElement, type: string, movement = { movementX: 0, movementY: 0 }) =>
  act(async () => {
    element.dispatchEvent(Object.assign(new Event(type), movement));
  });

describe("usePointer", () => {
  it("押している間だけ移動量を足す", async () => {
    const element = document.createElement("div");
    const { result } = await renderHook(usePointer, element);

    await dispatch(element, "pointermove", { movementX: 5, movementY: 5 });
    expect(result.current.movement).toEqual({ x: 0, y: 0 });

    await dispatch(element, "pointerdown");
    expect(result.current.isDragging).toBe(true);
    await dispatch(element, "pointermove", { movementX: 3, movementY: -2 });
    await dispatch(element, "pointermove", { movementX: 1, movementY: 1 });
    expect(result.current.movement).toEqual({ x: 4, y: -1 });

    await dispatch(element, "pointerup");
    expect(result.current.isDragging).toBe(false);
  });

  it("移動量を直接書き換えられる", async () => {
    const { result } = await renderHook(usePointer, null);
    result.current.update(10, 20);
    expect(result.current.movement).toEqual({ x: 10, y: 20 });
  });

  it("画面から外れたら反応しない", async () => {
    const element = document.createElement("div");
    const { result, unmount } = await renderHook(usePointer, element);
    await unmount();
    await dispatch(element, "pointerdown");
    expect(result.current.isDragging).toBe(false);
  });
});
