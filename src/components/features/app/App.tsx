import { Global } from "@emotion/react";
import type { FC } from "react";
import { Route, Routes } from "react-router";
import { Canvas } from "../../../features/_/components/Canvas";
import { SvgResourceArea } from "../../../features/_/components/SvgResourceArea";
import { Navigation } from "../../../features/app/components/Navigation";
import { BlogListPage } from "../../../features/blog/pages/BlogListPage";
import { FootprintModal } from "../../../features/footprint/components/FootprintModal";
import { TopPage } from "../../../features/top/pages/TopPage";
import { createGlobalStyles } from "../../styles/globalStyles";

export const App: FC = () => {
  return (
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

          <Routes>
            <Route path="/" element={<TopPage />} />
            <Route path="/blog" element={<BlogListPage />} />
          </Routes>
        </div>
        <SvgResourceArea />
      </body>
    </html>
  );
};
