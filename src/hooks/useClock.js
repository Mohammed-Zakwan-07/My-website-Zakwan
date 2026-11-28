import { useEffect, useMemo, useState } from "react";

const TIME_ZONE = "Asia/Kolkata";

export default function useClock() {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const formatters = useMemo(
    () => ({
      time: new Intl.DateTimeFormat("en-GB", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
        timeZone: TIME_ZONE,
      }),
      date: new Intl.DateTimeFormat("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        timeZone: TIME_ZONE,
      }),
    }),
    []
  );

  return {
    time: formatters.time.format(now),
    date: formatters.date.format(now).toUpperCase(),
  };
}
