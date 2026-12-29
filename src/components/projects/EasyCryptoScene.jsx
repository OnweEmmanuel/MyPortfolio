import { useRef, useState } from "react";
import { demoAnnouncements } from "../../data.js";
import Circuits from "../hero/Circuits.jsx";
import { shouldShow } from "./announcement.js";
import DemoWindow from "./DemoWindow.jsx";
import SceneCopy from "./SceneCopy.jsx";

// A working version of the dismiss-and-resurface announcement.
function AnnouncementDemo() {
  const [latestId, setLatestId] = useState(1);
  const [dismissedId, setDismissedId] = useState(null);
  const publishRef = useRef(null);
  const open = shouldShow(latestId, dismissedId);
  const message = demoAnnouncements[(latestId - 1) % demoAnnouncements.length];

  const dismiss = () => {
    setDismissedId(latestId);
    // The button that had focus is about to disappear.
    publishRef.current.focus({ preventScroll: true });
  };

  let status = "New here, so you see it once.";
  if (!open) status = "Dismissed. It stays gone until there's something new.";
  else if (latestId > 1) status = "Something new, so it's back.";

  return (
    <DemoWindow title="dashboard">
      <div className="ann-stage">
        <div className="ann-page" aria-hidden="true">
          <i></i>
          <i></i>
          <i></i>
          <i></i>
        </div>
        {open && (
          <div key={latestId} className="ann-dialog" role="dialog" aria-labelledby="ann-title" aria-describedby="ann-text">
            <h4 id="ann-title">{message.title}</h4>
            <p id="ann-text">{message.text}</p>
            <button type="button" className="demo-button" onClick={dismiss}>
              Got it
            </button>
          </div>
        )}
      </div>
      <div className="ann-controls">
        <p role="status">{status}</p>
        <button ref={publishRef} type="button" className="demo-button is-outline" onClick={() => setLatestId((id) => id + 1)}>
          Publish new announcement
        </button>
      </div>
    </DemoWindow>
  );
}

export default function EasyCryptoScene({ project }) {
  return (
    <section className="scene tone-orange demo-scene" aria-label={project.title}>
      <Circuits />
      <SceneCopy project={project} headline={["Designed once.", "Still in production."]} />
      <AnnouncementDemo />
    </section>
  );
}
