import styled from "@emotion/styled";
import { type CSSProperties, type FC, useCallback, useEffect, useState } from "react";
import { Button } from "../../../app/components/Button";
import { Icon, type IconName } from "../../../app/components/Icon";
import { Text } from "../../../app/components/Text";
import { useGlobalCanvas } from "../../../app/hooks/useGlobalCanvas";
import { MediaQuery } from "../../../components/styles/media";

const ITEM_SIZE = 64;
const ITEM_POSITION_OFFSET = ITEM_SIZE / 4;

const Item = styled.li`
  position: absolute;
  top: 0;
  left: 0;
  width: 0;
  height: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
  background-color: var(${({ theme }) => theme.surface.primaryInversed});
  border-radius: 100%;
  width: ${ITEM_SIZE}px;
  height: ${ITEM_SIZE}px;
  transition: translate 50ms, scale 300ms;
  translate: var(--positionX) var(--positionY);
  transform-origin: center;
  scale: var(--scale);
  pointer-events: initial;

  @media ${MediaQuery.sp} {
    transition: translate 0ms, scale 300ms;
  }
`;

interface Props {
  name: IconName;
  invisibleArea: {
    startX: number;
    startY: number;
  };
  onClick: () => void;
}

export const TopNavigationItem: FC<Props> = ({ name, invisibleArea, onClick }) => {
  const { element, movement, isDragging } = useGlobalCanvas();
  const [isVisible, setIsVisible] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleOnPointerMove = useCallback(() => {
    if (element == null || isDragging === false) return;

    // 右端を超えた場合
    const isOverRight = movement.x + invisibleArea.startX < element.clientWidth * -1;
    // 左端を超えた場合
    const isOverLeft = element.clientWidth < movement.x + invisibleArea.startX;
    // 下端を超えた場合
    const isOverBottom = movement.y + invisibleArea.startY < element.clientHeight * -1;
    // 上端を超えた場合
    const isOverTop = element.clientHeight < movement.y + invisibleArea.startY;

    const isNextVisible = isOverRight || isOverLeft || isOverBottom || isOverTop;
    if (isNextVisible) {
      const x = Math.max(
        -ITEM_POSITION_OFFSET,
        Math.min(
          movement.x + invisibleArea.startX + element.clientWidth / 2 - ITEM_SIZE / 2,
          element.clientWidth - ITEM_SIZE + ITEM_POSITION_OFFSET,
        ),
      );
      const y = Math.max(
        -ITEM_POSITION_OFFSET,
        Math.min(
          movement.y + invisibleArea.startY + element.clientHeight / 2 - ITEM_SIZE / 2,
          element.clientHeight - ITEM_SIZE + ITEM_POSITION_OFFSET,
        ),
      );
      setPosition({ x, y });
    }

    setIsVisible(isNextVisible);
  }, [element, movement, isDragging, invisibleArea]);

  /**
   * マウスイベント登録
   */
  useEffect(() => {
    element?.addEventListener("pointermove", handleOnPointerMove);
    return () => {
      element?.removeEventListener("pointermove", handleOnPointerMove);
    };
  }, [element, handleOnPointerMove]);

  return (
    <Item
      style={
        {
          "--scale": isVisible ? 1 : 0,
          "--positionX": `${position?.x}px`,
          "--positionY": `${position?.y}px`,
        } as CSSProperties
      }
    >
      <Button onClick={onClick} type="button" variant="raw">
        <Text as="span" color="primaryInversed">
          <Icon name={name} />
        </Text>
      </Button>
    </Item>
  );
};
