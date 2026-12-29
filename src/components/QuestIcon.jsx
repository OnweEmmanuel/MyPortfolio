import { motion, useReducedMotionConfig } from "motion/react";

// Thick-outline icons for the side quests, in the same style as the theme switch.
// Each draws itself when it scrolls into view.
const ICONS = {
  target: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18ZM12 1v6M12 17v6M1 12h6M17 12h6",
  castle: "M4 21V5h4v4h2V5h4v4h2V5h4v16ZM10 21v-4a2 2 0 0 1 4 0v4",
  flag: "M5 22V3M5 4h15l-4 5 4 5H5",
  book: "M12 7C10 5 7 4.5 3 4.5V19c4 0 7 .5 9 2.5 2-2 5-2.5 9-2.5V4.5C17 4.5 14 5 12 7ZM12 7v14",
  pin: "M12 2c-2 0-3 1.5-3 3.3 0 1.7 1 2.7 1 4.2 0 2.5-3 4.5-3 8 0 2 .8 4.5 2 4.5h6c1.2 0 2-2.5 2-4.5 0-3.5-3-5.5-3-8 0-1.5 1-2.5 1-4.2C15 3.5 14 2 12 2ZM10 9.5h4",
  golf: "M11 18V2l8 4.5-8 4.5M7 16.5c-2.5.5-4 1.3-4 2.3C3 20.5 7 22 12 22s9-1.5 9-3.2c0-1-1.5-1.8-4-2.3",
};

export default function QuestIcon({ name, ref }) {
  const still = useReducedMotionConfig();
  return (
    <svg ref={ref} className="quest-icon" viewBox="0 0 24 24" aria-hidden="true">
      <motion.path
        d={ICONS[name]}
        initial={still ? false : { pathLength: 0, opacity: 0 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.3, delay: 0.25, ease: [0.6, 0, 0.2, 1], opacity: { duration: 0.01, delay: 0.25 } }}
      />
    </svg>
  );
}
