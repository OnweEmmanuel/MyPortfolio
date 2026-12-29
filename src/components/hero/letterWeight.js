// Font weight for a headline letter: 600 at rest, up to 900 under the cursor.
export function letterWeight(distance, radius) {
  const closeness = Math.max(0, 1 - distance / radius);
  return Math.round(600 + 300 * closeness);
}
