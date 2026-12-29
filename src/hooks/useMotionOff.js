import { useLayoutEffect } from "react";
import { useMediaQuery } from "./useMediaQuery.js";

// The one place that decides whether the page may move, from the device's
// reduced-motion setting. CSS reads it as html.motion-off.
export function useMotionOff() {
  const motionOff = useMediaQuery("(prefers-reduced-motion: reduce)");

  useLayoutEffect(() => {
    document.documentElement.classList.toggle("motion-off", motionOff);
  }, [motionOff]);

  return motionOff;
}
