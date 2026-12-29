import { useLayoutEffect } from "react";
import { foldStack } from "../components/foldStack.js";

const TUCK = 60; // px of a covered card kept under the next one, so its cut edge never shows

// Folds the matching rows inside `ref` into a stack as the page scrolls. This
// only measures and sets variables; "folding stack" in styles.css does the rest.
export function useFoldingStack(ref, selector, off) {
  useLayoutEffect(() => {
    if (off) return undefined;
    const rows = [...ref.current.querySelectorAll(selector)];
    let heights;
    let stack;
    let shifts = rows.map(() => 0);

    const update = () => {
      const tops = rows.map((row, i) => row.getBoundingClientRect().top - shifts[i]);
      const folds = rows.map((_, i) => {
        if (i === rows.length - 1) return 0;
        const travel = stack.tops[i] + heights[i] - stack.tops[i + 1];
        return Math.min(1, Math.max(0, 1 - (tops[i + 1] - stack.tops[i + 1]) / travel));
      });
      shifts = folds.map((fold, i) => fold * (stack.rests[i] - stack.tops[i]));
      rows.forEach((row, i) => {
        const covered = folds[i] > 0 ? tops[i] + shifts[i] + heights[i] - tops[i + 1] - TUCK : 0;
        row.style.setProperty("--fold", folds[i]);
        row.style.setProperty("--depth", folds.slice(i).reduce((sum, fold) => sum + fold, 0));
        row.style.setProperty("--shift", `${shifts[i]}px`);
        row.style.setProperty("--cut", `${Math.max(-8, covered)}px`);
      });
    };

    const measure = () => {
      heights = rows.map((row) => row.offsetHeight);
      stack = foldStack(heights, window.innerHeight);
      rows.forEach((row, i) => {
        row.style.setProperty("--top", `${stack.tops[i]}px`);
        row.style.setProperty("--below", `${stack.below[i]}px`);
        row.style.setProperty("--above", `${stack.above[i]}px`);
      });
      update();
    };

    measure();
    const observer = new ResizeObserver(measure);
    rows.forEach((row) => observer.observe(row));
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", update);
    };
  }, [ref, selector, off]);
}
