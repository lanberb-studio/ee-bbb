// React Refresh の準備。コンポーネントより先に読み込む
import "@vitejs/plugin-react/preamble";

import { StrictMode } from "react";
import { hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import { ErrorBoundary } from "../features/_/components/ErrorBoundary";
import { GlobalCanvasProvider } from "../features/_/hooks/useGlobalCanvas";
import { ThemeStateProvider } from "../features/_/hooks/useTheme";
import { App } from "../features/app/App";

const main = () => {
  hydrateRoot(
    document,
    <StrictMode>
      <ErrorBoundary fallback={<div>Something went wrong.</div>}>
        <ThemeStateProvider>
          <GlobalCanvasProvider>
            <BrowserRouter>
              <App />
            </BrowserRouter>
          </GlobalCanvasProvider>
        </ThemeStateProvider>
      </ErrorBoundary>
    </StrictMode>,
  );
};

main();
