import { useState, useRef, useEffect, Fragment } from "react";
import { Deco } from "./ProjectShelf";
import "./ProjectShelf.css";
import "./InternshipShelf.css";

// Moon palette books (cycle if you add more internships)
const BOOKS = [
  { bg: "#7B337E", ink: "#F5D5E0", stripe: "#F5D5E0", height: 330, shape: "round" },
  { bg: "#F5D5E0", ink: "#420D4B", stripe: "#7B337E", height: 345, shape: "flat" },
  { bg: "#6667AB", ink: "#ffffff", stripe: "#F5D5E0", height: 315, shape: "round" },
  { bg: "#420D4B", ink: "#F5D5E0", stripe: "#6667AB", height: 335, shape: "flat" },
];

// Decorative filler books
const DECOS = {
  start: [
    { w: 30, h: 240, bg: "#d9a6d6", stripe: "#7B337E", shape: "round", bands: true },
    { w: 36, h: 280, bg: "#210635", stripe: "#7B337E", shape: "flat", label: true },
  ],
  after: [
    [
      { w: 40, h: 270, bg: "#b9bbe6", stripe: "#6667AB", shape: "flat", bands: true },
      { w: 28, h: 210, bg: "#F5D5E0", stripe: "#420D4B", shape: "round" },
    ],
    [{ w: 34, h: 250, bg: "#6667AB", stripe: "#F5D5E0", shape: "flat", bands: true }],
  ],
  end: [
    { w: 26, h: 240, bg: "#420D4B", stripe: "#d9a6d6", shape: "flat", label: true },
    { w: 44, h: 190, bg: "#7B337E", stripe: "#F5D5E0", shape: "flat", lean: true },
  ],
};

export default function InternshipShelf({
  internships,
  onOpen,
  themeClass = "light",
  full = false,
}) {
  const [hovered, setHovered] = useState(null);
  const [pinned, setPinned] = useState(null);
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  // Small delay on leave so the pointer can travel from a book up to the panel
  const openFor = (id) => {
    clearTimeout(timer.current);
    setHovered(id);
  };
  const closeSoon = () => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setHovered(null), 200);
  };
  const togglePin = (id) => setPinned((p) => (p === id ? null : id));

  const activeId = hovered ?? pinned;
  const activeIdx = internships.findIndex((i) => i.id === activeId);
  const current = activeIdx >= 0 ? internships[activeIdx] : null;
  const cc = current ? BOOKS[activeIdx % BOOKS.length] : null;

  return (
    <div className={`shelf intern-shelf ${full ? "full" : ""} ${themeClass}`}>
      {/* Details panel (above the books) */}
      <div
        className={`intern-panel ${current ? "has-content" : ""}`}
        style={cc ? { "--bg": cc.bg, "--ink": cc.ink, "--stripe": cc.stripe } : undefined}
        onPointerEnter={(e) => e.pointerType === "mouse" && clearTimeout(timer.current)}
        onPointerLeave={(e) => e.pointerType === "mouse" && closeSoon()}
        aria-live="polite"
      >
        {current ? (
          <div className="intern-panel-inner" key={current.id}>
            <span className="intern-panel-tag">{current.period}</span>
            <h3 className="intern-panel-role">{current.role}</h3>
            <p className="intern-panel-company">{current.company}</p>
            <p className="intern-panel-desc">{current.description}</p>

            {current.keyTasks?.length > 0 && (
              <>
                {full && (
                  <h4 className="intern-panel-sub">Key Responsibilities & What I Did</h4>
                )}
                <ul className="intern-panel-tasks">
                  {(full ? current.keyTasks : current.keyTasks.slice(0, 3)).map((t, i) => (
                    <li key={i}>{t}</li>
                  ))}
                </ul>
              </>
            )}

            <div className="intern-panel-footer">
              {current.certificateUrl ? (
                <a
                  className="intern-panel-btn"
                  href={current.certificateUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  View Certificate ↗
                </a>
              ) : (
                <span className="intern-panel-note">Certificate coming soon</span>
              )}
              {!full && onOpen && (
                <button type="button" className="intern-panel-btn" onClick={onOpen}>
                  View full details →
                </button>
              )}
            </div>
          </div>
        ) : (
          <p className="intern-panel-hint">Hover over a book to see my internship details ✨</p>
        )}
      </div>

      {/* Books */}
      <div className="shelf-books">
        {DECOS.start.map((d, i) => (
          <Deco key={`s${i}`} d={d} />
        ))}

        {internships.map((item, idx) => {
          const c = BOOKS[idx % BOOKS.length];
          const isActive = activeId === item.id;
          const num = String(idx + 1).padStart(2, "0");

          return (
            <Fragment key={item.id}>
              <div
                role="button"
                tabIndex={0}
                aria-pressed={pinned === item.id}
                className={`book ${c.shape} ${isActive ? "lift" : ""} ${
                  pinned === item.id ? "pinned" : ""
                }`}
                style={{
                  "--bg": c.bg,
                  "--ink": c.ink,
                  "--stripe": c.stripe,
                  "--h": `${c.height}px`,
                }}
                onPointerEnter={(e) => e.pointerType === "mouse" && openFor(item.id)}
                onPointerLeave={(e) => e.pointerType === "mouse" && closeSoon()}
                onClick={() => togglePin(item.id)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    togglePin(item.id);
                  }
                }}
              >
                <div className="book-spine">
                  <span className="book-num">{num}</span>
                  <span className="book-spine-title">{item.spine || item.role}</span>
                  <div className="book-bands">
                    <span className="book-bar" />
                    <span className="book-bar thin" />
                  </div>
                </div>
              </div>

              {(DECOS.after[idx] || []).map((d, i) => (
                <Deco key={`a${idx}-${i}`} d={d} />
              ))}
            </Fragment>
          );
        })}

        {DECOS.end.map((d, i) => (
          <Deco key={`e${i}`} d={d} />
        ))}
      </div>
    </div>
  );
}