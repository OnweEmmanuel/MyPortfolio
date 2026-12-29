import { useLayoutEffect, useState } from "react";
import { useMediaQuery } from "./useMediaQuery.js";

// The one place that decides whether the page may move. Follows the device's
// reduced-motion setting unless overridden; CSS reads it as html.motion-off.
export function useMotionOff() {
  const systemOff = useMediaQuery("(prefers-reduced-motion: reduce)");
  const [override, setOverride] = useState(null);
  const motionOff = override ?? systemOff;

  useLayoutEffect(() => {
    document.documentElement.classList.toggle("motion-off", motionOff);
  }, [motionOff]);

  return [motionOff, setOverride];
}
