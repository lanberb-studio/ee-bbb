import { StrictMode } from "react";
import { hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import { App } from "./components/features/app/App";
import { ErrorBoundary } from "./features/_/components/ErrorBoundary";
import { GlobalCanvasProvider } from "./features/_/hooks/useGlobalCanvas";
import { ThemeStateProvider } from "./features/_/hooks/useTheme";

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
