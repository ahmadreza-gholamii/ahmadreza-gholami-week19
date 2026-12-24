import { StrictMode } from "react";
import "@fontsource-variable/inter";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { Toaster } from "react-hot-toast";
import { AuthProvider } from "./context/AuthContext";
import { UiProvider } from "./context/UiContext";
import { LanguageProvider } from "./context/LanguageContext";
import App from "./App";
import { queryClient } from "./config/queryClient";
import "./index.css";
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <UiProvider>
          <LanguageProvider>
            <AuthProvider>
              <App />
              <Toaster
                position="top-center"
                toastOptions={{ duration: 3000 }}
              />
            </AuthProvider>
          </LanguageProvider>
        </UiProvider>
      </BrowserRouter>
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  </StrictMode>,
);
