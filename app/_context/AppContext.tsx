import { createContext, useCallback, useContext, useMemo, useState } from "react";
import type { ReactNode } from "react";

export type ToastType = "success" | "error" | "info";

export type ToastState = {
  id: number;
  type: ToastType;
  message: string;
} | null;

type AppContextValue = {
  favoriteIds: string[];
  toggleFavorite: (id: string) => { added: boolean };
  toast: ToastState;
  showToast: (type: ToastType, message: string) => void;
};

const AppContext = createContext<AppContextValue | null>(null);

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [favoriteIds, setFavoriteIds] = useState<string[]>([]);
  const [toast, setToast] = useState<ToastState>(null);

  const toggleFavorite = useCallback((id: string) => {
    let added = false;
    setFavoriteIds((current) => {
      if (current.includes(id)) {
        return current.filter((item) => item !== id);
      }
      added = true;
      return [...current, id];
    });
    return { added };
  }, []);

  const showToast = useCallback((type: ToastType, message: string) => {
    setToast({ id: Date.now(), type, message });
    const timeout = setTimeout(() => {
      setToast(null);
    }, 2600);
    return () => clearTimeout(timeout);
  }, []);

  const value = useMemo(
    () => ({ favoriteIds, toggleFavorite, toast, showToast }),
    [favoriteIds, showToast, toast, toggleFavorite]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used within AppProvider");
  }
  return context;
};
