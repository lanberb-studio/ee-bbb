import styled from "@emotion/styled";
import { type CSSProperties, type FC, useCallback } from "react";
import { useLocation } from "react-router";
import { MediaQuery } from "../../components/styles/media";
import {
  GLOBAL_TRANSITION_DURATION,
  type TransitionProps,
  transition,
} from "../../components/styles/mixins/transition";
import type { ThemeMode } from "../../components/styles/theme";
import { useTheme } from "../hooks/useTheme";
import { Box } from "./Box";
import { Icon } from "./Icon";
import { Link } from "./Link";
import { SegmentControl } from "./SegmentControl";
import { Stack } from "./Stack";

export const ROUTES = {
  top: "/",
  blog: "/blog",
  gallery: "/gallery",
  contact: "/contact",
  hello: "/hello",
};

const NAVIGATION_KEYS: (keyof typeof ROUTES)[] = ["top", "blog"];

const NAVIGATION_CELL_WIDTH_PC = 84;
const NAVIGATION_CELL_WIDTH_SP = 72;

const _NavigationTransitionItem = styled(Box)<TransitionProps>`
  box-shadow: 0 4px 16px 0 rgba(0, 0, 0, 0.16);
  z-index: 9999;

  ${transition};
`;

const _NavigationCell = styled(Link)`
  flex-grow: 1;
  transition: ${GLOBAL_TRANSITION_DURATION}ms;
  font-size: 14px;

  @media ${MediaQuery.sp} {
    font-size: 14px;
  }

  &[data-selected="true"] {
    color: var(${({ theme }) => theme.text.primaryInversed});
  }

  &:not([data-selected="true"]):hover {
    background-color: var(${({ theme }) => theme.surface.primaryDisabled});
  }
`;

const _NavigationCellList = styled(Stack)`
  &::before {
    transition: ${GLOBAL_TRANSITION_DURATION}ms;
    display: block;
    content: "";
    position: absolute;
    border-radius: 6px;
    left: 0;
    width: ${NAVIGATION_CELL_WIDTH_PC}px;
    height: 100%;
    transform: translateX(var(--pseudoElementPositionX));
    background-color: var(${({ theme }) => theme.surface.primaryInversed});
    box-shadow: 0 2px 8px 0 rgba(0, 0, 0, 0.32);

    @media ${MediaQuery.sp} {
      width: ${NAVIGATION_CELL_WIDTH_SP}px;
    }
  }
`;

export const Navigation: FC = () => {
  const location = useLocation();
  const theme = useTheme();

  const handleOnSelectTheme = useCallback(
    (mode: string) => {
      if (theme != null) {
        theme.change(mode as ThemeMode);
      }
    },
    [theme],
  );

  const pseudoElementPositionX = (() => {
    const index = NAVIGATION_KEYS.findIndex((route) => `/${route}` === location.pathname);
    const width =
      typeof window !== "undefined" && window.matchMedia(MediaQuery.sp).matches
        ? NAVIGATION_CELL_WIDTH_SP
        : NAVIGATION_CELL_WIDTH_PC;
    return width * Math.max(0, index);
  })();

  return (
    <_NavigationTransitionItem
      opacity={1}
      position="fixed"
      top={[
        { key: "pc", value: 64 },
        { key: "sp", value: 24 },
      ]}
      left={[
        { key: "pc", value: 64 },
        { key: "sp", value: 16 },
      ]}
      mx="auto"
    >
      <Stack wrap="nowrap" b={1} bc="primaryInversed" radius={8} width="fit-content" backgroundColor="primaryInversed">
        <_NavigationCellList
          as="nav"
          position="relative"
          alignItems="center"
          b={2}
          radius={7}
          backgroundColor="primary"
          style={
            {
              "--pseudoElementPositionX": `${pseudoElementPositionX}px`,
            } as CSSProperties
          }
        >
          {NAVIGATION_KEYS.map((key) => {
            const pathname = `/${key === "top" ? "" : key}`;
            return (
              <_NavigationCell
                key={key}
                href={ROUTES[key]}
                ta="center"
                tt="capitalize"
                width={[
                  { key: "sp", value: NAVIGATION_CELL_WIDTH_SP },
                  { key: "pc", value: NAVIGATION_CELL_WIDTH_PC },
                ]}
                radius={6}
                py={4}
                position="relative"
                color="primary"
                zIndex={1}
                display="block"
                data-selected={pathname === location.pathname}
              >
                {key}
              </_NavigationCell>
            );
          })}
        </_NavigationCellList>

        <Stack alignItems="center" gap={24} px={24}>
          {/* <SegmentControl
            name="localizeLang"
            defaultKey={i18n.lang}
            items={[<span key="ja">JA</span>, <span key="en">EN</span>]}
            onSelect={handleOnSelectLang}
          /> */}
          <SegmentControl
            name="themeMode"
            defaultKey={theme?.mode}
            items={[<Icon key="light" name="modeLight" size={16} />, <Icon key="dark" name="modeDark" size={16} />]}
            onSelect={handleOnSelectTheme}
          />
        </Stack>
      </Stack>
    </_NavigationTransitionItem>
  );
};
