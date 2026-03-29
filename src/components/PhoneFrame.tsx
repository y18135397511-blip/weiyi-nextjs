import React from "react";
import StatusBar from "./StatusBar";
import { ToastProvider } from "./Toast";

export default function PhoneFrame({
  children,
  screenClassName = "",
  statusBarClassName = "",
}: {
  children: React.ReactNode;
  screenClassName?: string;
  statusBarClassName?: string;
}) {
  return (
    <ToastProvider>
      <div className="phone-frame">
        <div className={`phone-screen ${screenClassName}`}>
          <StatusBar className={statusBarClassName} />
          {children}
        </div>
      </div>
    </ToastProvider>
  );
}
