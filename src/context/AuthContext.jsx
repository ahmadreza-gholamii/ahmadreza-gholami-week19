import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { useNavigate } from "react-router-dom";
import { storageKeys } from "../constants/storageKeys";
import { queryClient } from "../config/queryClient";
/* eslint-disable react-refresh/only-export-components */

const AuthContext = createContext(null);

function readStoredToken() {
  const token = localStorage.getItem(storageKeys.authToken)?.trim();
  if (!token) return null;

  try {
    const parts = token.split(".");
    if (parts.length === 3) {
      const payload = JSON.parse(
        decodeURIComponent(
          atob(parts[1].replace(/-/g, "+").replace(/_/g, "/"))
            .split("")
            .map(
              (character) =>
                `%${character.charCodeAt(0).toString(16).padStart(2, "0")}`,
            )
            .join(""),
        ),
      );
      if (typeof payload.exp === "number" && payload.exp * 1000 <= Date.now()) {
        localStorage.removeItem(storageKeys.authToken);
        return null;
      }
    }
  } catch {
    // Opaque bearer tokens do not contain a decodable JWT payload.
  }

  return token;
}

// eslint-disable-next-line react/prop-types
export function AuthProvider({ children }) {
  const navigate = useNavigate();
  const unauthorizedInProgress = useRef(false);
  const [token, setToken] = useState(null);
  const [isInitialized, setIsInitialized] = useState(false);
  const isAuthenticated = Boolean(token);

  const clearSensitiveState = useCallback(() => {
    queryClient.cancelQueries();
    queryClient.clear();
    localStorage.removeItem(storageKeys.favorites);
  }, []);

  const login = useCallback((newToken) => {
    if (!newToken || typeof newToken !== "string") {
      throw new Error("A valid authentication token is required.");
    }
    const storedToken = newToken.trim();
    if (!storedToken) {
      throw new Error("A valid authentication token is required.");
    }
    queryClient.clear();
    localStorage.setItem(storageKeys.authToken, storedToken);
    unauthorizedInProgress.current = false;
    setToken(storedToken);
  }, []);

  const logout = useCallback(() => {
    unauthorizedInProgress.current = false;
    localStorage.removeItem(storageKeys.authToken);
    clearSensitiveState();
    setToken(null);
    navigate("/login", { replace: true });
  }, [clearSensitiveState, navigate]);

  useEffect(() => {
    const storedToken = readStoredToken();
    setToken(storedToken);
    setIsInitialized(true);
  }, []);

  useEffect(() => {
    const handleUnauthorized = () => {
      if (unauthorizedInProgress.current) return;
      unauthorizedInProgress.current = true;
      localStorage.removeItem(storageKeys.authToken);
      clearSensitiveState();
      setToken(null);
      navigate("/login", { replace: true });
    };

    const handleStorage = (event) => {
      if (event.key !== storageKeys.authToken) return;
      const nextToken = readStoredToken();
      if (!nextToken) {
        clearSensitiveState();
        setToken(null);
      } else {
        setToken(nextToken);
      }
    };

    window.addEventListener("auth:unauthorized", handleUnauthorized);
    window.addEventListener("storage", handleStorage);
    return () => {
      window.removeEventListener("auth:unauthorized", handleUnauthorized);
      window.removeEventListener("storage", handleStorage);
    };
  }, [clearSensitiveState, navigate]);

  return (
    <AuthContext.Provider
      value={{
        token,
        isAuthenticated,
        isInitialized,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
}
