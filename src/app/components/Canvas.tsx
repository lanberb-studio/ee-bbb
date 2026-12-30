import { css } from "@emotion/react";
import styled from "@emotion/styled";
import type { FC } from "react";
import { type BaseProps, base } from "../../components/styles/mixins";
import { useGlobalCanvas } from "../hooks/useGlobalCanvas";
import { useGlobalStore } from "../hooks/useGlobalStore";

const GRABBABLE_STYLE = css`
  cursor: grab;
  &:active {
    cursor: grabbing;
  }
`;

const CanvasElement = styled.canvas<BaseProps & { isGrabbable: boolean }>`
  ${base}
  ${({ isGrabbable = false }) => isGrabbable && GRABBABLE_STYLE}
`;

export const Canvas: FC = () => {
  const { canvasRef } = useGlobalCanvas();
  const globalStore = useGlobalStore();

  return (
    <CanvasElement
      ref={canvasRef}
      isGrabbable={globalStore.isGrabbable}
      position="fixed"
      inset={0}
      width="100%"
      minHeight="100%"
    />
  );
};
