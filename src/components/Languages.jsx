import { languages } from "../data.js";
import BlockHead from "./BlockHead.jsx";
import Reveal from "./Reveal.jsx";

function LangArt({ theme }) {
  if (theme === "english") {
    return (
      <svg viewBox="0 0 150 120">
        <rect className="bubble bubble-back" x="46" y="8" width="88" height="42" rx="16" />
        <path className="bubble-tail" d="M116 50 L130 64 L110 50 Z" />
        <rect className="bubble bubble-main" x="6" y="40" width="96" height="48" rx="18" />
        <path className="bubble-tail" d="M28 88 L20 106 L46 88 Z" />
        <circle className="bubble-dot" cx="32" cy="64" r="4" />
        <circle className="bubble-dot" cx="50" cy="64" r="4" />
        <circle className="bubble-dot" cx="68" cy="64" r="4" />
      </svg>
    );
  }

  if (theme === "yoruba") {
    return (
      <svg viewBox="0 0 160 140">
        <g fill="none" stroke="currentColor" strokeLinecap="round">
          <circle cx="80" cy="70" r="58" strokeWidth="2.5" />
          <circle cx="80" cy="70" r="46" strokeWidth="9" strokeDasharray="3 9" />
          <circle cx="80" cy="70" r="30" strokeWidth="2.5" />
          <path d="M80 28 L110 70 L80 112 L50 70 Z" strokeWidth="2.5" />
          <path d="M80 0 V20 M80 120 V140 M10 70 H30 M130 70 H150" strokeWidth="2.5" />
        </g>
        <circle cx="80" cy="70" r="7" fill="currentColor" />
      </svg>
    );
  }

  if (theme === "yala") {
    return (
      <svg viewBox="0 0 170 130">
        <circle cx="120" cy="38" r="25" fill="currentColor" opacity="0.9" />
        <g fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
          <path d="M4 82 Q24 68 44 82 T84 82 T124 82 T164 82" />
          <path d="M4 99 Q24 85 44 99 T84 99 T124 99 T164 99" opacity="0.62" />
          <path d="M4 116 Q24 102 44 116 T84 116 T124 116 T164 116" opacity="0.32" />
        </g>
      </svg>
    );
  }

  if (theme === "japanese") {
    return (
      <svg viewBox="0 0 180 140">
        <g fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" opacity="0.55">
          <path d="M8 122 Q26 110 44 122 T80 122 T116 122 T152 122 T188 122" />
          <path d="M8 134 Q26 122 44 134 T80 134 T116 134 T152 134 T188 134" opacity="0.5" />
        </g>
        <g className="straw-hat">
          <path d="M67 72 Q69 28 102 26 Q135 24 139 70 Q104 60 67 72 Z" fill="currentColor" stroke="#132a45" strokeWidth="3" />
          <ellipse cx="103" cy="74" rx="58" ry="17" fill="currentColor" stroke="#132a45" strokeWidth="3" />
          <path d="M70 59 Q103 47 137 58 L138 69 Q103 57 68 70 Z" fill="var(--lang-soft)" stroke="#132a45" strokeWidth="2.5" />
        </g>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 150 150">
      <path
        d="M75 8 C92 40 120 48 114 86 C110 113 92 132 75 142 C58 132 40 113 36 86 C30 48 58 40 75 8 Z"
        fill="currentColor"
        opacity="0.9"
      />
      <path
        d="M75 46 C86 64 98 74 94 97 C91 113 84 123 75 130 C66 123 59 113 56 97 C52 74 64 64 75 46 Z"
        fill="var(--lang-soft)"
        opacity="0.92"
      />
      <path
        d="M75 78 C80 89 85 95 83 107 C81 116 78 121 75 125 C72 121 69 116 67 107 C65 95 70 89 75 78 Z"
        fill="#ffffff"
        opacity="0.92"
      />
    </svg>
  );
}

export default function Languages() {
  return (
    <section className="block languages" id="languages">
      <div className="wrap">
        <BlockHead title="Languages" cmd="locale -a" cmdClassName="yellow" />
        <div className="lang-grid">
          {languages.map((language, i) => (
            <Reveal
              key={language.name}
              as="article"
              className={`lang-card lang-${language.theme}`}
              delay={(i % 3) * 0.08}
            >
              <div className="lang-head">
                <span className="lang-tag">{language.tag}</span>
                <span className="lang-level">{language.level}</span>
              </div>
              <div className="lang-art" aria-hidden="true">
                <LangArt theme={language.theme} />
              </div>
              <span className="lang-ghost" aria-hidden="true">
                {language.word}
              </span>
              <div className="lang-copy">
                <h3>{language.name}</h3>
                <p className="lang-note">{language.note}</p>
                <ul className="lang-tokens">
                  {language.tokens.map((token) => (
                    <li key={token}>{token}</li>
                  ))}
                </ul>
                {language.numbers && (
                  <ol className="lang-numbers" aria-label="Numbers 1 to 10 in German">
                    {language.numbers.map((word, n) => (
                      <li key={word}>
                        <span>{n + 1}</span>
                        {word}
                      </li>
                    ))}
                  </ol>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
