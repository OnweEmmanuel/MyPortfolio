import { useEffect, useRef, useState } from "react";
import { demoCompanies } from "../../data.js";
import { filterCompanies } from "./companySearch.js";
import DemoWindow from "./DemoWindow.jsx";
import SceneCopy from "./SceneCopy.jsx";

const WAIT_MS = 300; // same pause as the Angular sample in the hero

// A working company search: results after a short pause, full keyboard use.
function CompanySearchDemo() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState(null); // null = list closed
  const [active, setActive] = useState(0);
  const [company, setCompany] = useState(null);
  const timer = useRef(0);
  const open = results !== null && results.length > 0;

  useEffect(() => () => clearTimeout(timer.current), []);

  const search = (value) => {
    setQuery(value);
    clearTimeout(timer.current);
    if (value.trim().length < 2) {
      setResults(null);
      return;
    }
    timer.current = setTimeout(() => {
      setResults(filterCompanies(demoCompanies, value));
      setActive(0);
    }, WAIT_MS);
  };

  const select = (picked) => {
    clearTimeout(timer.current);
    setCompany(picked);
    setQuery(picked.name);
    setResults(null);
  };

  const close = () => {
    clearTimeout(timer.current);
    setResults(null);
  };

  const handleKeyDown = (event) => {
    if (event.key === "Escape" && query) {
      event.stopPropagation();
      search("");
    }
    if (!open) return;
    if (event.key === "ArrowDown") setActive((active + 1) % results.length);
    else if (event.key === "ArrowUp") setActive((active - 1 + results.length) % results.length);
    else if (event.key === "Enter") select(results[active]);
    else return;
    event.preventDefault();
  };

  return (
    <DemoWindow title="company search">
      <label className="co-label" htmlFor="co-search">
        Search by name or number. Try "example" or "0004".
      </label>
      <div className="co-field">
        <input
          id="co-search"
          type="text"
          role="combobox"
          aria-expanded={open}
          aria-controls="co-list"
          aria-autocomplete="list"
          aria-activedescendant={open ? `co-${active}` : undefined}
          autoComplete="off"
          spellCheck="false"
          placeholder="Company name"
          value={query}
          onChange={(event) => search(event.target.value)}
          onKeyDown={handleKeyDown}
          onBlur={close}
        />
        <ul id="co-list" className="co-list" role="listbox" aria-label="Companies" hidden={!open}>
          {open &&
            results.map((item, i) => (
              <li
                key={item.number}
                id={`co-${i}`}
                role="option"
                aria-selected={i === active}
                onPointerDown={(event) => event.preventDefault()}
                onPointerMove={() => setActive(i)}
                onClick={() => select(item)}
              >
                <span>{item.name}</span>
                <small>{item.number}</small>
              </li>
            ))}
        </ul>
      </div>
      <p className="co-empty" role="status">
        {results?.length === 0 && "No companies found"}
      </p>
      <dl className="co-record">
        <div>
          <dt>company</dt>
          <dd>{company?.name ?? "None selected"}</dd>
        </div>
        <div>
          <dt>number</dt>
          <dd>{company?.number ?? "–"}</dd>
        </div>
        <div>
          <dt>status</dt>
          <dd>{company?.status ?? "–"}</dd>
        </div>
        <div>
          <dt>last changed by</dt>
          <dd>{company?.source ?? "–"}</dd>
        </div>
      </dl>
    </DemoWindow>
  );
}

export default function InfoDocsScene({ project }) {
  return (
    <section className="scene tone-pale demo-scene" aria-label={project.title}>
      <SceneCopy project={project} headline={["159,000 companies.", "One clean record."]} />
      <CompanySearchDemo />
    </section>
  );
}
