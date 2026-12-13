"use client";

import React, { useEffect, useState } from "react";

export function LiveClock() {
  const [timeStr, setTimeStr] = useState<string>("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const formatter = new Intl.DateTimeFormat("en-IN", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      });
      setTimeStr(formatter.format(now));
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex items-center gap-2 font-mono text-xs text-muted tracking-wider uppercase">
      <span>Navi Mumbai, IST</span>
      <span className="text-ink font-semibold">
        [{timeStr || "12:00:00"}]
      </span>
    </div>
  );
}
