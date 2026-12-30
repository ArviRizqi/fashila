"use client";
import { useEffect, useState } from "react";

export function useReady() {
  const [ready, set] = useState(false);
  useEffect(() => set(true), []);
  return ready;
}
