"use client";

import React, { createContext, useContext, useState, useCallback } from "react";

interface ToastContextType {
  showToast: (message: string, iconName?: string) => void;
}

const ToastContext = createContext<ToastContextType>({ showToast: () => {} });

export function useToast() {
  return useContext(ToastContext);
}

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toast, setToast] = useState<{ message: string; icon: string } | null>(null);
  const [visible, setVisible] = useState(false);

  const showToast = useCallback((message: string, iconName: string = "info") => {
    setToast({ message, icon: iconName });
    setVisible(true);
    setTimeout(() => {
      setVisible(false);
      setTimeout(() => setToast(null), 300);
    }, 2000);
  }, []);

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      {toast && (
        <div
          className={`fixed top-[15%] left-1/2 -translate-x-1/2 bg-black/70 backdrop-blur-md text-white px-5 py-3 rounded-full flex items-center gap-2 shadow-2xl z-[9999] transition-all duration-300 ${
            visible ? "opacity-100 scale-100" : "opacity-0 scale-95"
          }`}
        >
          <span className="material-symbols-outlined text-[18px]">{toast.icon}</span>
          <span className="text-xs font-bold tracking-wide">{toast.message}</span>
        </div>
      )}
    </ToastContext.Provider>
  );
}
