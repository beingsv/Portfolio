"use client";

import { useSyncExternalStore } from "react";
import { profile } from "@/data/portfolio";

const formatter = new Intl.DateTimeFormat("en-GB", {
  timeZone: profile.timeZone,
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hour12: false,
});

function subscribe(onTick: () => void) {
  const id = window.setInterval(onTick, 1000);
  return () => window.clearInterval(id);
}

const getTime = () => formatter.format(new Date());
// The server has no idea when the page will be read; a neutral placeholder
// keeps hydration consistent and the real time appears on the first tick.
const getServerTime = () => "--:--:--";

/** Local time in the profile's time zone, ticking every second. */
export default function LiveClock() {
  const time = useSyncExternalStore(subscribe, getTime, getServerTime);
  return <span className="tabular">{time}</span>;
}
