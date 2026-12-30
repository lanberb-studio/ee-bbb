import { act, createElement } from "react";
import { createRoot } from "react-dom/client";

const HookContainer = ({ onRender }: { onRender: () => void }) => {
  onRender();
  return null;
};

/**
 * テスト用。フックを実際に描画し、最新の戻り値を `result.current` で返す
 */
export const renderHook = async <Props, Result>(hook: (props: Props) => Result, initialProps: Props) => {
  Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true });

  const result = {} as { current: Result };
  const root = createRoot(document.createElement("div"));
  const rerender = (props: Props) => {
    const onRender = () => {
      result.current = hook(props);
    };
    return act(async () => root.render(createElement(HookContainer, { onRender })));
  };
  const unmount = () => act(async () => root.unmount());

  await rerender(initialProps);
  return { result, rerender, unmount };
};
