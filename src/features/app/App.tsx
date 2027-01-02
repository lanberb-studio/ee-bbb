import { Global } from "@emotion/react";
import type { FC } from "react";
import { Outlet } from "react-router";
import { createGlobalStyles } from "../../components/styles/globalStyles";
import { Canvas } from "../_/components/Canvas";
import { SvgResourceArea } from "../_/components/SvgResourceArea";
import { GlobalCanvasProvider } from "../_/hooks/useGlobalCanvas";
import { ThemeStateProvider } from "../_/hooks/useTheme";
import { FootprintModal } from "../footprint/components/FootprintModal";
import { Navigation } from "./components/Navigation";

export const App: FC = () => {
  return (
    <ThemeStateProvider>
      <GlobalCanvasProvider>
        <html lang="ja">
          <head>
            <meta charSet="UTF-8" />
            <meta name="viewport" content="width=device-width, initial-scale=1.0" />
            <link rel="icon" href="/favicon.ico" />
            <link rel="preconnect" href="https://fonts.googleapis.com" />
            <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
            <link
              rel="stylesheet"
              href="https://fonts.googleapis.com/css2?family=Rock+Salt&display=swap&text=%22Extend Expression, Bit by Bit.Nao Sasaki / Lanberb, A Creative Developer based in Tokyo.%22© 2026"
            />
            <link
              rel="stylesheet"
              href="https://fonts.googleapis.com/css2?family=Roboto:ital,wght@0,100..900;1,100..900&family=Zen+Old+Mincho&display=swap"
            />
            <title>EE-BBB.©</title>
          </head>
          <body>
            <div>
              <Global styles={createGlobalStyles} />
              <Canvas />
              <Navigation />
              <FootprintModal />

              <Outlet />
            </div>
            <SvgResourceArea />
          </body>
        </html>
      </GlobalCanvasProvider>
    </ThemeStateProvider>
  );
};
