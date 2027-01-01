import { expect, it } from "vitest";
import { createFacade } from ".";
import { state } from "./state";

it("ステッカーの画像を、オープニングの開始時の状態で追加する", () => {
  const image = {} as HTMLImageElement;
  const { setter } = createFacade({} as CanvasRenderingContext2D);

  setter.addOpeningAnimationImage({ image, x: 10, y: 20 });

  expect(state.images).toEqual([{ image, x: 10, y: 20, scale: 1.2, opacity: 0 }]);
});
