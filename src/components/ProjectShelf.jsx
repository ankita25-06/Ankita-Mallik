import { useState, Fragment } from "react";
import "./ProjectShelf.css";

/*
  Moon palette: #F5D5E0  #6667AB  #7B337E  #420D4B  #210635
  Project books cycle through these (add more entries if you add more projects).
*/
const PROJECT_BOOKS = [
  { bg: "#6667AB", ink: "#ffffff", stripe: "#F5D5E0", height: 340, shape: "round" },
  { bg: "#F5D5E0", ink: "#420D4B", stripe: "#7B337E", height: 310, shape: "flat" },
  { bg: "#7B337E", ink: "#F5D5E0", stripe: "#F5D5E0", height: 360, shape: "round" },
  { bg: "#420D4B", ink: "#F5D5E0", stripe: "#6667AB", height: 325, shape: "flat" },
  { bg: "#b9bbe6", ink: "#210635", stripe: "#6667AB", height: 345, shape: "round" },
];

/* Decorative filler books (not clickable). Tweak freely. */
const DECOS = {
  start: [
    { w: 30, h: 230, bg: "#F5D5E0", stripe: "#6667AB", shape: "flat", bands: true },
    { w: 38, h: 270, bg: "#d9a6d6", stripe: "#7B337E", shape: "round", bands: true },
  ],
  after: [
    [{ w: 34, h: 250, bg: "#210635", stripe: "#7B337E", shape: "flat", label: true }],
    [
      { w: 42, h: 280, bg: "#6667AB", stripe: "#F5D5E0", shape: "round", bands: true },
      { w: 28, h: 215, bg: "#F5D5E0", stripe: "#420D4B", shape: "flat" },
    ],
    [{ w: 36, h: 260, bg: "#7B337E", stripe: "#F5D5E0", shape: "flat", bands: true }],
    [{ w: 32, h: 235, bg: "#b9bbe6", stripe: "#6667AB", shape: "round" }],
  ],
  end: [
    { w: 26, h: 250, bg: "#420D4B", stripe: "#d9a6d6", shape: "flat", label: true },
    { w: 44, h: 190, bg: "#7B337E", stripe: "#F5D5E0", shape: "flat", lean: true },
  ],
};

const IconExternalLink = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor"
       strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    <polyline points="15 3 21 3 21 9" />
    <line x1="10" y1="14" x2="21" y2="3" />
  </svg>
);

export const Deco = ({ d }) => (
  <div
    className={`deco-book ${d.shape} ${d.lean ? "lean" : ""}`}
    aria-hidden="true"
    style={{ "--bg": d.bg, "--stripe": d.stripe, "--w": `${d.w}px`, "--h": `${d.h}px` }}
  >
    {d.bands && (
      <>
        <span className="deco-band top" />
        <span className="deco-band top second" />
        <span className="deco-band bottom" />
      </>
    )}
    {d.label && <span className="deco-label" />}
  </div>
);

export default function ProjectShelf({ projects, themeClass = "light" }) {
  const [hovered, setHovered] = useState(null);
  const [pinned, setPinned] = useState(null);

  // A clicked (pinned) book stays open; otherwise the hovered one opens
  const active = pinned ?? hovered;
  const togglePin = (id) => setPinned((p) => (p === id ? null : id));

  return (
    <div className={`shelf ${themeClass}`}>
      <div className="shelf-books">
        {DECOS.start.map((d, i) => <Deco key={`s${i}`} d={d} />)}

        {projects.map((proj, idx) => {
          const c = PROJECT_BOOKS[idx % PROJECT_BOOKS.length];
          const open = active === proj.id;
          const num = String(idx + 1).padStart(2, "0");

          return (
            <Fragment key={proj.id}>
              <div
                role="button"
                tabIndex={0}
                aria-expanded={open}
                className={`book ${c.shape} ${open ? "open" : ""} ${pinned === proj.id ? "pinned" : ""}`}
                style={{ "--bg": c.bg, "--ink": c.ink, "--stripe": c.stripe, "--h": `${c.height}px` }}
                onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(proj.id)}
                onPointerLeave={(e) => e.pointerType === "mouse" && setHovered(null)}
                onClick={() => togglePin(proj.id)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    togglePin(proj.id);
                  }
                }}
              >
                {/* Spine */}
                <div className="book-spine">
                  <span className="book-num">{num}</span>
                  <span className="book-spine-title">{proj.title}</span>
                  <div className="book-bands">
                    <span className="book-bar" />
                    <span className="book-bar thin" />
                  </div>
                </div>

                {/* Open content */}
                <div className="book-content">
                  <span className="book-num">{num}</span>
                  <h3 className="book-title">{proj.title}</h3>
                  <p className="book-desc">{proj.description}</p>

                  <div className="book-tech">
                    {proj.tech.map((t) => (
                      <span key={t} className="book-chip">{t}</span>
                    ))}
                  </div>

                  <div className="book-links">
                    {proj.github && (
                      <a href={proj.github} target="_blank" rel="noreferrer"
                         onClick={(e) => e.stopPropagation()}>
                        GitHub <IconExternalLink />
                      </a>
                    )}
                    {proj.live ? (
                      <a href={proj.live} target="_blank" rel="noreferrer"
                         onClick={(e) => e.stopPropagation()}>
                        Live Demo <IconExternalLink />
                      </a>
                    ) : (
                      <span className="book-wip">🛠️ Working project</span>
                    )}
                  </div>
                </div>
              </div>

              {(DECOS.after[idx] || []).map((d, i) => <Deco key={`a${idx}-${i}`} d={d} />)}
            </Fragment>
          );
        })}

        {DECOS.end.map((d, i) => <Deco key={`e${i}`} d={d} />)}
      </div>
    </div>
  );
}