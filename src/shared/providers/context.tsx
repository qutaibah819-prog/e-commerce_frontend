'use client';
import React, { createContext, useState } from 'react';

export type AlertType = 'success' | 'error' | 'warning';

export type AlertState = {
  type: AlertType;
  message: string;
} | null;

export type AppContextType = {
  alert: AlertState;
  showAlert: (type: AlertType, message: string) => void;
  clearAlert: () => void;
  isLoading: boolean;
  setIsLoading: (loading: boolean) => void;
};

export const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider = ({ children }: { children: React.ReactNode }) => {
  const [alert, setAlert] = useState<AlertState>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const showAlert = (type: AlertType, message: string) => {
    setAlert({ type, message });
    setTimeout(() => {
      setAlert(null);
    }, 4000);
  };

  const clearAlert = () => {
    setAlert(null);
  };

  return (
    <AppContext.Provider value={{ alert, showAlert, clearAlert, isLoading, setIsLoading }}>
      {children}
    </AppContext.Provider>
  );
};
