import { useId, useRef, useState } from "react";
import { editorSnippets } from "../../data.js";

export default function CodeEditor() {
  const [index, setIndex] = useState(0);
  const [switched, setSwitched] = useState(false);
  const tabRefs = useRef([]);
  const id = useId();
  const snippet = editorSnippets[index];

  const selectTab = (nextIndex, moveFocus = false) => {
    setIndex(nextIndex);
    setSwitched(true);
    if (moveFocus) {
      tabRefs.current[nextIndex]?.focus();
    }
  };

  const handleKeyDown = (event, currentIndex) => {
    let nextIndex;
    if (event.key === "ArrowRight") nextIndex = (currentIndex + 1) % editorSnippets.length;
    if (event.key === "ArrowLeft") nextIndex = (currentIndex - 1 + editorSnippets.length) % editorSnippets.length;
    if (event.key === "Home") nextIndex = 0;
    if (event.key === "End") nextIndex = editorSnippets.length - 1;
    if (nextIndex === undefined) return;

    event.preventDefault();
    selectTab(nextIndex, true);
  };

  return (
    <div className="editor">
      <div className="editor-top">
        <div className="window-dots" aria-hidden="true">
          <i></i>
          <i></i>
          <i></i>
        </div>
        <div className="editor-tabs" role="tablist" aria-label="Technology code examples">
          {editorSnippets.map((item, i) => (
            <button
              key={item.file}
              ref={(element) => (tabRefs.current[i] = element)}
              id={`${id}-tab-${i}`}
              className={`editor-tab${i === index ? " on" : ""}`}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-controls={`${id}-panel`}
              tabIndex={i === index ? 0 : -1}
              onClick={() => selectTab(i)}
              onKeyDown={(event) => handleKeyDown(event, i)}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
      <pre
        id={`${id}-panel`}
        className="editor-code"
        role="tabpanel"
        aria-labelledby={`${id}-tab-${index}`}
        tabIndex={0}
      >
        {/* Keyed, so each example types itself out. The first waits for the window to land. */}
        <code
          key={index}
          style={{ "--start": switched ? "0s" : "1.1s" }}
          aria-label={
            snippet.note
              ? `${snippet.label}: ${snippet.note}`
              : `Representative ${snippet.label} example, simplified for display`
          }
        >
          {snippet.tokens.map(([type, text], i) => (
            <span key={i} className={`tok-${type}`} style={{ "--i": i }}>
              {text}
            </span>
          ))}
        </code>
      </pre>
      <div className="editor-status">
        <span>{snippet.file}</span>
        <span>{snippet.note ?? "representative · simplified"}</span>
      </div>
    </div>
  );
}
