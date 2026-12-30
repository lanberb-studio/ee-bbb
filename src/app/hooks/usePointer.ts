import { useCallback, useEffect, useRef, useState } from "react";

type State = {
  isDragging: boolean;
  movement: {
    x: number;
    y: number;
  };
  update: (x: number, y: number) => void;
};

export const usePointer = (element: HTMLElement | null): State => {
  const [isDragging, setIsDragging] = useState(false);
  const { current: movement } = useRef<{
    x: number;
    y: number;
  }>({
    x: 0,
    y: 0,
  });

  const handlePointerUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  const handlePointerDown = useCallback(() => {
    setIsDragging(true);
  }, []);

  const handlePointerMove = useCallback(
    (event: PointerEvent) => {
      if (isDragging === false) {
        return;
      }
      movement.x += event.movementX;
      movement.y += event.movementY;
    },
    [isDragging, movement],
  );

  const update = useCallback(
    (x: number, y: number) => {
      movement.x = x;
      movement.y = y;
    },
    [movement],
  );

  useEffect(() => {
    element?.addEventListener("pointerout", handlePointerUp);
    element?.addEventListener("pointerup", handlePointerUp);
    element?.addEventListener("pointerdown", handlePointerDown);
    element?.addEventListener("pointermove", handlePointerMove);

    return () => {
      element?.removeEventListener("pointerout", handlePointerUp);
      element?.removeEventListener("pointerup", handlePointerUp);
      element?.removeEventListener("pointerdown", handlePointerDown);
      element?.removeEventListener("pointermove", handlePointerMove);
    };
  }, [element, handlePointerUp, handlePointerDown, handlePointerMove]);

  return {
    isDragging,
    movement,
    update,
  };
};
