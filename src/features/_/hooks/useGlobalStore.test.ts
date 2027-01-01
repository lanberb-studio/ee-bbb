import { beforeEach, describe, expect, it } from "vitest";
import { useGlobalStore } from "./useGlobalStore";

beforeEach(() => {
  useGlobalStore.setState(useGlobalStore.getInitialState(), true);
});

describe("useGlobalStore", () => {
  it("表現強度を設定する", () => {
    useGlobalStore.getState().setExpressionLevel("high");
    expect(useGlobalStore.getState().expressionLevel).toBe("high");
  });

  it("再生済みにする", () => {
    useGlobalStore.getState().setIsPlayedOnce();
    expect(useGlobalStore.getState().isPlayedOnce).toBe(true);
  });

  it("オープニングを終了済みにする", () => {
    useGlobalStore.getState().setIsEndedOpeningAnimation();
    expect(useGlobalStore.getState().isEndedOpeningAnimation).toBe(true);
  });

  it("つかめる状態を切り替える", () => {
    useGlobalStore.getState().setIsGrabbable(true);
    expect(useGlobalStore.getState().isGrabbable).toBe(true);
    useGlobalStore.getState().setIsGrabbable(false);
    expect(useGlobalStore.getState().isGrabbable).toBe(false);
  });

  it("ステッカー作成のモーダルを開閉する", () => {
    useGlobalStore.getState().openCreateStickerModal();
    expect(useGlobalStore.getState().isOpenCreateStickerModal).toBe(true);
    useGlobalStore.getState().closeCreateStickerModal();
    expect(useGlobalStore.getState().isOpenCreateStickerModal).toBe(false);
  });
});
