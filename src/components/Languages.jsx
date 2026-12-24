import { languages } from "../data.js";
import BlockHead from "./BlockHead.jsx";
import Reveal from "./Reveal.jsx";

export default function Languages() {
  return (
    <section className="block languages" id="languages">
      <span className="ghost-text" aria-hidden="true">
        locale
      </span>
      <div className="wrap">
        <BlockHead title="Languages" cmd="locale -a" />
        <div className="lang-grid">
          {languages.map((language, i) => (
            <Reveal key={language.name} as="article" className="lang-card" delay={(i % 3) * 0.08}>
              <div className="lang-head">
                <span className="lang-tag">{language.tag}</span>
                <span className="lang-level">{language.level}</span>
              </div>
              <div className="lang-title">
                <h3>{language.name}</h3>
                <span className="lang-hello" aria-hidden="true">
                  {language.hello}
                </span>
              </div>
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
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
