import { StrictMode } from "react";
import { hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { ErrorBoundary } from "./app/components/ErrorBoundary";
import { GlobalCanvasProvider } from "./app/hooks/useGlobalCanvas";
import { ThemeStateProvider } from "./app/hooks/useTheme";
import { App } from "./components/features/app/App";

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
