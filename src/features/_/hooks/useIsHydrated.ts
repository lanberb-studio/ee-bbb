import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/** ハイドレーションが終わるまでは、サーバーと同じ `false` を返す */
export const useIsHydrated = (): boolean =>
  useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
