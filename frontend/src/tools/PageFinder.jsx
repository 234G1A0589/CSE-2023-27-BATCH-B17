import { useRef, useState } from "react";
import { FiArrowUpRight, FiSearch, FiStar } from "react-icons/fi";

export default function PageFinder({ pages, pins, togglePin, go }) {
  const [text, setText] = useState("");
  const [selection, setSelection] = useState(0);
  const list = useRef(null);
  const query = text.trim().toLowerCase();
  const matches = pages.filter(page => (page.label + " " + page.section).toLowerCase().includes(query));
  const pinned = pins.map(path => matches.find(page => page.path === path)).filter(Boolean);
  const results = [...pinned, ...matches.filter(page => !pins.includes(page.path))];

  function handleKey(event) {
    if (!results.length) return;
    if (event.key === "Enter") {
      event.preventDefault();
      go(results[selection].path);
    }
    if (["ArrowDown", "ArrowUp"].includes(event.key)) {
      event.preventDefault();
      const next = (selection + (event.key === "ArrowDown" ? 1 : -1) + results.length) % results.length;
      setSelection(next);
      list.current.querySelectorAll("[data-page]")[next].scrollIntoView({ block: "nearest" });
    }
  }

  return (
    <div className="qt-panel">
      <label className="qt-search">
        <FiSearch size={18} />
        <input type="search" aria-label="Search portal pages" autoFocus value={text} autoComplete="off"
          placeholder="Search pages in your portal" onKeyDown={handleKey}
          onChange={event => { setText(event.target.value); setSelection(0); list.current.scrollTop = 0; }} />
      </label>
      <div className="qt-list codepulse-sidebar-scroll" ref={list}>
        {!results.length && <p className="qt-empty">No matching pages. Try a shorter search.</p>}
        {results.map((item, index) => {
          const Icon = item.icon;
          const saved = pins.includes(item.path);
          return (
            <div key={item.path}>
              {index === 0 && saved && <h3 className="qt-label">Pinned</h3>}
              {index === pinned.length && <h3 className="qt-label">{query ? "Matches" : "Portal pages"}</h3>}
              <div className={"qt-choice" + (selection === index ? " qt-selected" : "")}
                data-page="" onMouseMove={() => setSelection(index)}>
                <button className="qt-page" onClick={() => go(item.path)}
                  onFocus={() => setSelection(index)} aria-label={"Open " + item.label}>
                  <span className="qt-icon"><Icon size={17} /></span>
                  <span className="qt-name">{item.label}</span>
                  <FiArrowUpRight className="qt-arrow" />
                </button>
                <button className="qt-action" aria-label={(saved ? "Unpin " : "Pin ") + item.label}
                  aria-pressed={saved} title={saved ? "Unpin page" : "Pin to top"}
                  onClick={() => { togglePin(item.path); setSelection(0); list.current.scrollTop = 0; }}>
                  <FiStar size={17} fill={saved ? "currentColor" : "none"} />
                </button>
              </div>
            </div>
          );
        })}
      </div>
      <p className="qt-note">Star a page to pin it. Use ↑ ↓ to select and Enter to open.</p>
    </div>
  );
}
