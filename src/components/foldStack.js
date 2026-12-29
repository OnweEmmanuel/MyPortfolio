export const STRIP = 52; // px of a folded card that stays visible
export const GAP = 96; // px between cards: the scroll each one holds still, readable, before it folds
const END = 24; // px after the last card
const FIRST_TOP = 84; // just under the nav

// Where each card of a folding stack holds still, in px from the window's top.
// `rests` is where its strip ends up, `tops` where it first holds: higher for a
// card taller than the window, so its end can be read before the next covers it.
// `below` and `above` are margins that make cards of any height let go together.
export function foldStack(heights, windowHeight) {
  const rests = heights.map((_, i) => FIRST_TOP + i * STRIP);
  const tops = heights.map((height, i) => Math.min(rests[i], windowHeight - height - 16));
  const last = heights.length - 1;
  const below = heights.map((height, i) => END + tops[last] + heights[last] - tops[i] - height);
  const above = heights.map((_, i) => (i === 0 ? 0 : GAP - below[i - 1]));
  return { rests, tops, below, above };
}
