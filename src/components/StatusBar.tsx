"use client";

import { useEffect, useState } from "react";

export default function StatusBar({ className = "" }: { className?: string }) {
  const [time, setTime] = useState("14:30");

  useEffect(() => {
    const now = new Date();
    setTime(
      now.getHours().toString().padStart(2, "0") +
        ":" +
        now.getMinutes().toString().padStart(2, "0")
    );
  }, []);

  return (
    <div className={`phone-status-bar ${className}`}>
      <span>{time}</span>
      <div className="flex items-center gap-1">
        <span className="material-symbols-outlined text-[16px]">signal_cellular_alt</span>
        <span className="material-symbols-outlined text-[16px]">wifi</span>
        <span className="material-symbols-outlined text-[16px]">battery_full</span>
      </div>
    </div>
  );
}
