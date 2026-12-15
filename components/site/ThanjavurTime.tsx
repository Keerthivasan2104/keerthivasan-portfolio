"use client";

import { useEffect, useState } from "react";

const thanjavurTime = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Kolkata",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

export function ThanjavurTime() {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const update = () => setTime(thanjavurTime.format(new Date()));

    update();
    const timer = window.setInterval(update, 1000);

    return () => window.clearInterval(timer);
  }, []);

  return <p className="tabular-nums">Thanjavur {time ?? "--:--"}</p>;
}
