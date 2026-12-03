import { useState } from "react";
import "./ProjectShelf.css";

const COLORS = [
  { light: "#f4a58a", dark: "#b4533a", height: 300 },
  { light: "#a99be0", dark: "#5b4aa8", height: 340 },
  { light: "#f09ab0", dark: "#a8405f", height: 320 },
  { light: "#7fcdb8", dark: "#2f7f6c", height: 310 },
  { light: "#8fb4f0", dark: "#3d62ad", height: 330 },
];

const IconExternalLink = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor"
       strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    <polyline points="15 3 21 3 21 9" />
    <line x1="10" y1="14" x2="21" y2="3" />
  </svg>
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
        {projects.map((proj, idx) => {
          const c = COLORS[idx % COLORS.length];
          const open = active === proj.id;

          return (
            <div
              key={proj.id}
              role="button"
              tabIndex={0}
              aria-expanded={open}
              className={`book ${open ? "open" : ""} ${pinned === proj.id ? "pinned" : ""}`}
              style={{
                "--c-light": c.light,
                "--c-dark": c.dark,
                "--h": `${c.height}px`,
              }}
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
                <span className="book-num">{String(idx + 1).padStart(2, "0")}</span>
                <span className="book-spine-title">{proj.title}</span>
                <span className="book-bar" />
              </div>

              {/* Open content */}
              <div className="book-content">
                <span className="book-num">{String(idx + 1).padStart(2, "0")}</span>
                <h3 className="book-title">{proj.title}</h3>
                <p className="book-desc">{proj.description}</p>

                <div className="book-tech">
                  {proj.tech.map((t) => (
                    <span key={t} className="book-chip">{t}</span>
                  ))}
                </div>

                <div className="book-links">
                  <a href={proj.github} target="_blank" rel="noreferrer"
                     onClick={(e) => e.stopPropagation()}>
                    GitHub <IconExternalLink />
                  </a>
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
          );
        })}
      </div>
      <div className="shelf-board" />
    </div>
  );
}