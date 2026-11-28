"use client";

import { useEffect, useState } from "react";

/**
 * Low-data mode, per device: for a shared phone on a small data pack.
 *
 * When on, Setu does not download pictures or prefetch audio clips; text still loads,
 * and a clip downloads only when someone taps play. The first time, the phone's own
 * "Data Saver" setting (navigator.connection.saveData) decides the default.
 */
const KEY = "setu-low-data";
const EVENT = "setu-low-data-change";

function initial(): boolean {
  try {
    const saved = localStorage.getItem(KEY);
    if (saved === "1") return true;
    if (saved === "0") return false;
    return !!(navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
  } catch {
    return false;
  }
}

export function setLowData(on: boolean) {
  try {
    localStorage.setItem(KEY, on ? "1" : "0");
  } catch {
    /* private mode: the choice lasts for this page only */
  }
  window.dispatchEvent(new CustomEvent(EVENT, { detail: on }));
}

export function useLowData(): [boolean, (on: boolean) => void] {
  const [on, setOn] = useState(false);
  useEffect(() => {
    setOn(initial());
    const onChange = (e: Event) => setOn(!!(e as CustomEvent<boolean>).detail);
    window.addEventListener(EVENT, onChange);
    return () => window.removeEventListener(EVENT, onChange);
  }, []);
  return [on, setLowData];
}
