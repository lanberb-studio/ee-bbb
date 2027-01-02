import { afterEach, describe, expect, it, vi } from "vitest";
import { MediaQuery, PrefersReducedMotion } from "../../../components/styles/media";
import { themeKeyMap } from "../../../components/styles/theme";
import {
  caluculateFirstLineStart,
  caluculateLineStartArray,
  getCenterizePosition,
  getMobileFullWidthWithMargin,
  getSurfaceColor,
  isMobile,
  isPrefersReducedMotion,
} from "./utils";

/** `matchedQuery` だけに一致するブラウザ */
const stubBrowser = (matchedQuery?: string) => {
  vi.stubGlobal("window", {
    matchMedia: (query: string) => ({ matches: query === matchedQuery }),
    getComputedStyle: () => ({ getPropertyValue: (key: string) => ` value of ${key} ` }),
  });
  vi.stubGlobal("document", { documentElement: { clientWidth: 390 } });
};

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("getCenterizePosition", () => {
  it("中央に置く位置を返す", () => {
    expect(getCenterizePosition({ width: 100, height: 80 }, { width: 20, height: 40 })).toEqual({ x: 40, y: 20 });
  });
});

describe("isMobile", () => {
  it("スマホ幅のときだけ true を返す", () => {
    expect(isMobile()).toBe(false);
    stubBrowser();
    expect(isMobile()).toBe(false);
    stubBrowser(MediaQuery.sp);
    expect(isMobile()).toBe(true);
  });
});

describe("isPrefersReducedMotion", () => {
  it("動きを減らす設定のときだけ true を返す", () => {
    expect(isPrefersReducedMotion()).toBe(false);
    stubBrowser();
    expect(isPrefersReducedMotion()).toBe(false);
    stubBrowser(PrefersReducedMotion);
    expect(isPrefersReducedMotion()).toBe(true);
  });
});

describe("getMobileFullWidthWithMargin", () => {
  it("スマホ幅では、画面幅から左右の余白を引いた値を返す", () => {
    stubBrowser(MediaQuery.sp);
    expect(getMobileFullWidthWithMargin(640)).toBe(358);
    expect(getMobileFullWidthWithMargin(640, 20)).toBe(350);
  });

  it("スマホ幅でなければ、渡した幅を返す", () => {
    stubBrowser();
    expect(getMobileFullWidthWithMargin(640)).toBe(640);
  });
});

describe("getSurfaceColor", () => {
  const themeState = { theme: themeKeyMap.light, mode: "light", change: () => {} } as const;

  it("テーマのCSS変数の値を返す", () => {
    stubBrowser();
    expect(getSurfaceColor("primary", themeState)).toBe("value of --theme-light-color-surface-primary");
  });

  it("サーバーでは空文字を返す", () => {
    expect(getSurfaceColor("primary", themeState)).toBe("");
  });
});

describe("グリッド線の位置", () => {
  it("最初の線の位置を返す", () => {
    expect(caluculateFirstLineStart(100, 3, 40, 5)).toBe(15);
  });

  it("すべての線の位置を返す", () => {
    expect(caluculateLineStartArray(10, 3, 40)).toEqual([10, 50, 90]);
  });
});
