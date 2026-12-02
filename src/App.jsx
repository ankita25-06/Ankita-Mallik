import React, { useState, useEffect, useRef } from "react";
import "./App.css";

// Inline SVG Icons
const IconMail = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="16" x="2" y="4" rx="2"/>
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
  </svg>
);

const IconLinkedin = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
    <rect width="4" height="12" x="2" y="9"/>
    <circle cx="4" cy="4" r="2"/>
  </svg>
);

const IconGithub = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/>
    <path d="M9 18c-4.51 2-5-2-7-2"/>
  </svg>
);

const IconExternalLink = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
    <polyline points="15 3 21 3 21 9"/>
    <line x1="10" y1="14" x2="21" y2="3"/>
  </svg>
);

const IconMoon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>
  </svg>
);

const IconSun = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="4"/>
    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M18.36 5.64l1.41-1.41"/>
  </svg>
);

const IconArrowLeft = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="19" y1="12" x2="5" y2="12"/>
    <polyline points="12 19 5 12 12 5"/>
  </svg>
);

const IconMenu = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="3" y1="6" x2="21" y2="6"/>
    <line x1="3" y1="12" x2="21" y2="12"/>
    <line x1="3" y1="18" x2="21" y2="18"/>
  </svg>
);

const IconClose = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="6" x2="6" y2="18"/>
    <line x1="6" y1="6" x2="18" y2="18"/>
  </svg>
);

const clamp01 = (v) => Math.min(1, Math.max(0, v));

const GRID_SIZE = 56; // must match --grid-size in App.css

const NAV_LINKS = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "internships", label: "Internships" },
  { id: "contact", label: "Contact" }
];

const PORTFOLIO_LETTERS = [
  { char: "P", scale: 1.15, tilt: -9, yOffset: -6 },
  { char: "o", scale: 1.0,  tilt: 7,  yOffset: 8 },
  { char: "r", scale: 1.1,  tilt: -6, yOffset: -8 },
  { char: "t", scale: 1.2,  tilt: 9,  yOffset: 4 },
  { char: "f", scale: 1.2,  tilt: -7, yOffset: -5 },
  { char: "o", scale: 0.95, tilt: 8,  yOffset: 9 },
  { char: "l", scale: 1.15, tilt: -5, yOffset: -3 },
  { char: "i", scale: 1.05, tilt: 5,  yOffset: 5 },
  { char: "o", scale: 1.1,  tilt: -9, yOffset: -5 }
];

// One wave period = 600 units; the path repeats 4 times (2400 wide) so a -50% slide loops seamlessly
const WAVE_PATH = "M0 100 Q150 30 300 100 T600 100 T900 100 T1200 100 T1500 100 T1800 100 T2100 100 T2400 100";

const SKILLS = [
  { name: "React", blurb: "Building fast, responsive interfaces with hooks, components and clean state." },
  { name: "C / C++", blurb: "Problem solving and data structures with a strong grip on fundamentals." },
  { name: "JavaScript", blurb: "Modern ES6+ for interactive, dynamic web experiences." },
  { name: "Python", blurb: "Machine learning, data work and quick automation with Pandas and Scikit-Learn." },
  { name: "QA Testing", blurb: "Hunting edge cases, debugging runtime errors and verifying every release." },
  { name: "Git & GitHub", blurb: "Version control, branching and collaborating on shared codebases." }
];

const TYPE_PHRASES = [
  "Let's build something great together.",
  "Have a project in mind? Say hello.",
  "Open for internships & collaborations."
];

const WAVE_LAYERS = [
  { cls: "wave-a", opacity: 0.85, width: 2.5 },
  { cls: "wave-b", opacity: 0.55, width: 2 },
  { cls: "wave-c", opacity: 0.35, width: 1.5 }
];

// Custom dot cursor (mouse / trackpad only)
function CursorDot() {
  const dotRef = useRef(null);

  useEffect(() => {
    const finePointer =
      window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!finePointer) return;

    const dot = dotRef.current;
    if (!dot) return;

    document.body.classList.add("has-custom-cursor");

    const onMove = (e) => {
      dot.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      dot.classList.add("visible");
    };

    const onOver = (e) => {
      const target = e.target;
      if (!(target instanceof Element)) return;
      dot.classList.toggle("is-text", !!target.closest("input, textarea"));
      dot.classList.toggle(
        "is-link",
        !!target.closest("a, button, [role='button'], .flip-card-perspective, .internship-banner")
      );
    };

    const onDown = () => dot.classList.add("is-down");
    const onUp = () => dot.classList.remove("is-down");
    const onLeave = () => dot.classList.remove("visible");

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerover", onOver, { passive: true });
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("pointerup", onUp);
    document.documentElement.addEventListener("mouseleave", onLeave);

    return () => {
      document.body.classList.remove("has-custom-cursor");
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onOver);
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("pointerup", onUp);
      document.documentElement.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <div ref={dotRef} className="cursor-dot" aria-hidden="true">
      <span className="cursor-dot-core" />
    </div>
  );
}

export default function App() {
  const [darkMode, setDarkMode] = useState(false); // light by default
  const [currentPage, setCurrentPage] = useState("home");
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [flippedCard, setFlippedCard] = useState(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [pendingSection, setPendingSection] = useState(null);
  const [activeSkill, setActiveSkill] = useState(0);
  const [skillsPaused, setSkillsPaused] = useState(false);
  const [typed, setTyped] = useState("");
  const [typeIdx, setTypeIdx] = useState(0);
  const [typeDeleting, setTypeDeleting] = useState(false);

  const heroSceneRef = useRef(null);
  const gridRef = useRef(null);
  const lastPointerRef = useRef("mouse");
  const projectsRowRef = useRef(null);
  const cellRef = useRef(null);
  const themeClass = darkMode ? "dark" : "light";

  const scrollProjects = (dir) => {
    const row = projectsRowRef.current;
    if (row) row.scrollBy({ left: dir * 320, behavior: "smooth" });
  };

  const goToPage = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const scrollToId = (id) => {
    if (id === "top") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  // Header links: scroll on the home page, or go home first from other pages
  const goToSection = (id) => {
    setMenuOpen(false);
    if (currentPage !== "home") {
      setPendingSection(id);
      setCurrentPage("home");
      return;
    }
    scrollToId(id);
  };

  // Hover grid: reveal grid lines around the cursor and light up the square under it
  const handleHeroPointerMove = (e) => {
    const grid = gridRef.current;
    if (!grid) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    grid.style.setProperty("--mx", `${x}px`);
    grid.style.setProperty("--my", `${y}px`);
    grid.classList.add("active");

    if (cellRef.current) {
      const cx = Math.floor(x / GRID_SIZE) * GRID_SIZE;
      const cy = Math.floor(y / GRID_SIZE) * GRID_SIZE;
      cellRef.current.style.transform = `translate(${cx}px, ${cy}px)`;
    }
  };

  const handleHeroPointerLeave = () => {
    if (gridRef.current) gridRef.current.classList.remove("active");
  };

  useEffect(() => {
    if (currentPage === "home" && pendingSection) {
      const timer = setTimeout(() => {
        scrollToId(pendingSection);
        setPendingSection(null);
      }, 60);
      return () => clearTimeout(timer);
    }
  }, [currentPage, pendingSection]);

  // Contact typewriter: types a line, pauses, deletes, then moves to the next one
  useEffect(() => {
    if (currentPage !== "home") return;

    const full = TYPE_PHRASES[typeIdx];
    const reduce =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setTyped(full);
      return;
    }

    let timer;
    if (!typeDeleting && typed === full) {
      timer = setTimeout(() => setTypeDeleting(true), 1800);
    } else if (typeDeleting && typed === "") {
      timer = setTimeout(() => {
        setTypeDeleting(false);
        setTypeIdx((i) => (i + 1) % TYPE_PHRASES.length);
      }, 400);
    } else {
      timer = setTimeout(
        () => setTyped(typeDeleting ? full.slice(0, typed.length - 1) : full.slice(0, typed.length + 1)),
        typeDeleting ? 35 : 70
      );
    }
    return () => clearTimeout(timer);
  }, [currentPage, typed, typeDeleting, typeIdx]);

  // Skills slideshow: auto-advance every few seconds (pauses on hover)
  useEffect(() => {
    if (currentPage !== "home" || skillsPaused) return;

    const reduce =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const id = setInterval(() => {
      setActiveSkill((i) => (i + 1) % SKILLS.length);
    }, 2800);
    return () => clearInterval(id);
  }, [currentPage, skillsPaused]);

  useEffect(() => {
    if (currentPage !== "home") {
      setScrollProgress(0);
      return;
    }

    const prefersReducedMotion =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) {
      setScrollProgress(0);
      return;
    }

    let rafId = null;

    const updateScroll = () => {
      rafId = null;
      const el = heroSceneRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const total = Math.max(rect.height - window.innerHeight, 1);
      const scrolled = Math.min(Math.max(-rect.top, 0), total);
      setScrollProgress(scrolled / total);
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateScroll);
      }
    };

    updateScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [currentPage]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsSubmitting(true);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify({
          access_key: import.meta.env.VITE_WEB3FORMS_KEY || "YOUR_WEB3FORMS_ACCESS_KEY_HERE",
          name: formData.name,
          email: formData.email,
          message: formData.message,
          subject: `New Portfolio Message from ${formData.name}`
        })
      });

      const result = await response.json();
      if (result.success) {
        setSubmitted(true);
        setFormData({ name: "", email: "", message: "" });
        setTimeout(() => setSubmitted(false), 5000);
      } else {
        alert("Something went wrong. Please try again.");
      }
    } catch (err) {
      alert("Error sending message. Please check your internet connection.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const profileData = {
    name: "Ankita Mallik",
    yearBadge: "'26",
    greeting: "Hello!",
    tagline: "Hope you enjoy my portfolio!",
    aboutShort:
      "I'm Ankita, a Computer Science & Engineering student at IIIT Bhubaneswar. Right now I'm working as a Software Engineering Intern on web deployment, QA testing and WordPress migrations, and building Zenith, an agentic AI study planner.",
    about:
      "I am a Computer Science & Engineering student passionate about building intelligent, practical web and AI solutions. My journey spans full-stack web development, machine learning, and multi-agent AI systems. Currently, as a Software Engineering Intern, I work on production web deployment, debugging, custom WordPress migrations, QA testing, and building scalable web applications for real-world clients. On the project front, I am actively engineering Zenith—an Agentic AI system designed to craft personalized master study plans for students—alongside ML projects like FelineHub and interactive AI game arenas.",
    aboutExtended:
      "I enjoy debugging within core logic, testing edge cases thoroughly, and building web and AI products that feel crisp, responsive, and intentional.",
    education: [
      {
        institution: "IIIT Bhubaneswar",
        degree: "Bachelor of Technology in Computer Science and Engineering",
        period: "2025 – 2029",
        details: "Focusing on Data Structures & Algorithms, Web Engineering, and Multi-Agent AI systems"
      }
    ],
    experiences: [
      {
        period: "2026 – Present",
        title: "Software Engineering Intern",
        company: "Paid Internship",
        description:
          "Handling production client websites, custom WordPress conversions, QA testing, debugging runtime errors, and building cloud-deployed team applications."
      },
      {
        period: "2025 – 2026",
        title: "Web Development Lead",
        company: "Campus Projects",
        description:
          "Designed and built some basic projects and tried to make my coding skills better by doing LeetCode regulary."
      }
    ],
    internshipsList: [
      {
        id: "intern-1",
        role: "Software Engineering & QA Testing Intern",
        company: "Paid Internship",
        period: "2026 – Present",
        description:
          "Engaged in full-stack web development, client site production deployments, core WordPress migrations, and rigorous quality assurance testing.",
        keyTasks: [
          "Executed full site conversions and custom WordPress migrations with zero downtime.",
          "Conducted comprehensive QA testing, debugging, and quality checks to identify and resolve execution bugs.",
          "Diagnosed and resolved complex frontend styling discrepancies and responsive layout errors.",
          "Integrated custom HTML5, CSS3, and JavaScript landing pages for client platforms.",
          "Managed GitHub codebases and collaborated on Cloudflare Worker application setups."
        ],
        certificateUrl: ""
      }
    ],
    projects: [
      {
        id: "zenith",
        title: "Zenith",
        description:
          "A modern web application and design project featuring optimized frontend structures, custom animations, and seamless navigation layouts.",
        tech: ["React", "JavaScript", "Tailwind CSS", "Vite"],
        github: "https://github.com/ankita25-06/Zenith",
        live: ""
      },
      {
        id: "felinehub",
        title: "FelineHub",
        description:
          "An interactive AI health co-pilot and feline care web platform featuring symptom checking, health tracking dashboards, and responsive modern UI components.",
        tech: ["React", "Vite", "Lucide React", "Tailwind CSS"],
        github: "https://github.com/ankita25-06/Felinehub",
        live: "https://felinehub.vercel.app/"
      },
      {
        id: "ptcg",
        title: "AI Arena Battle Field",
        description:
          "An AI-powered arena battle simulator between Pokémons featuring interactive visual elements and dynamic point systems.",
        tech: ["JavaScript", "React", "Tailwind CSS", "Vite"],
        github: "https://github.com/ankita25-06/PTCG-game",
        live: "https://ptcg-game-blush.vercel.app/"
      }
    ],
    contacts: {
      email: "https://mail.google.com/mail/?view=cm&fs=1&to=mallikankitapriyadarsini@gmail.com&su=Hello%20Ankita",
      phone: "tel:+918984519558",
      linkedin: "https://linkedin.com/in/ankita-mallik-22164738a",
      github: "https://github.com/ankita25-06"
    }
  };

  // Scroll-driven values (p goes 0 -> 1 across the pinned hero)
  const p = scrollProgress;
  const headlineOpacity = clamp01(1 - p * 2);
  const headlineY = -p * 22;
  const portraitY = p * 40;
  const portraitOpacity = clamp01(1 - (p - 0.3) * 1.6);
  const bgY = p * 14;

  return (
    <div className={`app-container moon-theme fullscreen-shell ${themeClass}`}>
      <CursorDot />

      <div className={`portfolio-card moon-card fullscreen-card ${themeClass}`}>
        {/* ==================== HEADER / NAVIGATION ==================== */}
        <header className="site-header">
          <div className="site-header-inner">
            <button type="button" className="site-brand" onClick={() => goToSection("top")}>
              {profileData.name}
            </button>

            <nav className={`site-nav ${menuOpen ? "open" : ""}`} aria-label="Main navigation">
              {NAV_LINKS.map((link) => (
                <button
                  key={link.id}
                  type="button"
                  className="site-nav-link"
                  onClick={() => goToSection(link.id)}
                >
                  {link.label}
                </button>
              ))}
            </nav>

            <div className="site-header-actions">
              <button
                type="button"
                onClick={() => setDarkMode(!darkMode)}
                className={`theme-toggle-btn moon-toggle ${themeClass}`}
                title="Toggle Theme"
              >
                {darkMode ? <IconSun /> : <IconMoon />}
              </button>
              <button
                type="button"
                className="menu-btn"
                onClick={() => setMenuOpen(!menuOpen)}
                aria-label="Toggle menu"
                aria-expanded={menuOpen}
              >
                {menuOpen ? <IconClose /> : <IconMenu />}
              </button>
            </div>
          </div>
        </header>

        {/* ==================== PAGE 1: HOME ==================== */}
        {currentPage === "home" && (
          <div>
            {/* PINNED HERO */}
            <section ref={heroSceneRef} className="moon-scroll-track" aria-label="Portfolio Hero">
              <div
                className="moon-sticky-stage"
                onPointerMove={handleHeroPointerMove}
                onPointerLeave={handleHeroPointerLeave}
              >
                <div className="moon-scene-one">
                  <div
                    className="moon-hero-bg-layer"
                    style={{ transform: `translate3d(0, ${bgY}vh, 0)` }}
                    aria-hidden="true"
                  />

                  {/* Hover grid */}
                  <div ref={gridRef} className="moon-hero-grid" aria-hidden="true">
                    <div ref={cellRef} className="moon-hero-grid-cell" />
                  </div>

                  <div
                    className="moon-hero-headline-wrap"
                    style={{ opacity: headlineOpacity, transform: `translate3d(0, ${headlineY}vh, 0)` }}
                  >
                    <div className="moon-hero-wordmark-row">
                      <h1 className="moon-hero-wordmark" aria-label="Portfolio">
                        {PORTFOLIO_LETTERS.map((item, idx) => (
                          <span
                            key={idx}
                            className="moon-hero-letter"
                            style={{
                              transform: `translateY(${item.yOffset}px) rotate(${item.tilt}deg) scale(${item.scale})`
                            }}
                          >
                            {item.char}
                          </span>
                        ))}
                      </h1>
                      <span className="moon-hero-year">{profileData.yearBadge}</span>
                    </div>
                    <div className="moon-hero-subrow">
                      <p className="moon-hero-name">{profileData.name}</p>
                    </div>
                  </div>

                  <div
                    className="moon-hero-portrait-wrap"
                    style={{ opacity: portraitOpacity, transform: `translate3d(0, ${portraitY}vh, 0)` }}
                  >
                    <img
                      src="/hero_page.png"
                      alt={`${profileData.name} portrait`}
                      className="moon-hero-portrait"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = "/about_page.jpeg";
                      }}
                    />
                  </div>
                </div>
              </div>
            </section>

            {/* ABOUT & EDUCATION */}
            <div id="about" className="hero-grid moon-content-start fullscreen-section nav-target">
              <div className={`avatar-frame tall-about-frame moon-avatar-frame ${themeClass}`}>
                <img
                  src="/about_page.jpeg"
                  alt="Ankita Mallik"
                  className="avatar-img"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = "/hero_page.png";
                  }}
                />
              </div>

              <div>
                <div className="hero-title-row">
                  <h2 className="hero-title moon-heading">{profileData.greeting}</h2>
                  <span className="wave-emoji">👋</span>
                </div>

                <p className={`hero-about ${themeClass}`}>{profileData.aboutShort}</p>
                <p className={`hero-tagline ${themeClass}`}>{profileData.tagline}</p>

                <div style={{ marginBottom: "24px" }}>
                  <button
                    type="button"
                    onClick={() => goToPage("about")}
                    className={`submit-btn moon-btn-accent ${themeClass}`}
                    style={{ cursor: "pointer" }}
                  >
                    Open About Page →
                  </button>
                </div>

                {/* Education */}
                <div className="education-block">
                  <h2 className="section-title moon-section-title">Education</h2>
                  {profileData.education.map((edu, idx) => (
                    <div key={idx} className="education-item">
                      <div className="education-header">
                        {edu.institution}{" "}
                        <span className={`education-degree ${themeClass}`}>| {edu.degree}</span>
                      </div>
                      <div className={`education-period ${themeClass}`}>{edu.period}</div>
                      <p className={`education-details ${themeClass}`}>{edu.details}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* SKILLS (slideshow) & EXPERIENCE side by side */}
            <div id="skills" className={`middle-grid fullscreen-section nav-target ${themeClass}`}>
              <div>
                <h2 className="section-title moon-section-title">Skills</h2>
                <div
                  className="skills-slideshow"
                  onMouseEnter={() => setSkillsPaused(true)}
                  onMouseLeave={() => setSkillsPaused(false)}
                >
                  <div className="skills-slides">
                    {SKILLS.map((skill, i) => (
                      <div
                        key={skill.name}
                        className={`skill-slide moon-skill-card ${i === activeSkill ? "active" : ""}`}
                        aria-hidden={i !== activeSkill}
                      >
                        <span className="skill-slide-count">
                          0{i + 1} / 0{SKILLS.length}
                        </span>
                        <h3 className="skill-slide-name">{skill.name}</h3>
                        <p className="skill-slide-blurb">{skill.blurb}</p>
                      </div>
                    ))}
                  </div>
                  <div className="skills-dots">
                    {SKILLS.map((skill, i) => (
                      <button
                        key={skill.name}
                        type="button"
                        aria-label={`Show ${skill.name}`}
                        className={`skills-dot ${i === activeSkill ? "active" : ""}`}
                        onClick={() => setActiveSkill(i)}
                      />
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <h2 className="section-title moon-section-title">Experience</h2>
                <div className="experience-list">
                  {profileData.experiences.map((exp, idx) => (
                    <div key={idx} className="experience-item">
                      <div className={`experience-dot moon-dot ${themeClass}`} />
                      <div className={`experience-period ${themeClass}`}>{exp.period}</div>
                      <div className="experience-title">
                        {exp.title} – <span>{exp.company}</span>
                      </div>
                      <div className={`experience-desc ${themeClass}`}>{exp.description}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* PROJECTS SECTION — horizontal card row */}
            <div id="projects" className={`projects-section fullscreen-section nav-target ${themeClass}`}>
              <div className="projects-head">
                <h2 className="section-title moon-section-title" style={{ marginBottom: 0 }}>Projects</h2>
                <div className="projects-nav">
                  <button type="button" className="projects-nav-btn" onClick={() => scrollProjects(-1)} aria-label="Previous projects">
                    <IconArrowLeft />
                  </button>
                  <button type="button" className="projects-nav-btn" onClick={() => scrollProjects(1)} aria-label="Next projects">
                    <span style={{ display: "inline-flex", transform: "rotate(180deg)" }}><IconArrowLeft /></span>
                  </button>
                </div>
              </div>

              <div ref={projectsRowRef} className="projects-row">
                {profileData.projects.map((proj, idx) => {
                  const isFlipped = flippedCard === proj.id;

                  return (
                    <div
                      key={proj.id}
                      tabIndex={0}
                      onPointerDown={(e) => { lastPointerRef.current = e.pointerType; }}
                      onPointerEnter={(e) => { if (e.pointerType === "mouse") setFlippedCard(proj.id); }}
                      onPointerLeave={(e) => { if (e.pointerType === "mouse") setFlippedCard(null); }}
                      onClick={() => {
                        // mouse users flip by hovering; tap/touch/pen toggles the flip
                        if (lastPointerRef.current === "mouse") return;
                        setFlippedCard((f) => (f === proj.id ? null : proj.id));
                      }}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setFlippedCard((f) => (f === proj.id ? null : proj.id));
                        }
                      }}
                      className="flip-card-perspective"
                    >
                      <div className={`flip-card-inner ${isFlipped ? "flipped" : ""}`}>
                        {/* Front */}
                        <div className="card-front">
                          <div className="card-num" aria-hidden="true">{String(idx + 1).padStart(2, "0")}</div>
                          <div className="card-front-body">
                            <h3 className="card-title">{proj.title}</h3>
                            <p className="card-desc">{proj.description}</p>
                          </div>

                          <div>
                            <div className="badge-wrap">
                              {proj.tech.map((t, i) => (
                                <span key={i} className="tech-badge">{t}</span>
                              ))}
                            </div>

                            <div className="card-actions">
                              <a href={proj.github} target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()} className="link-btn">
                                GitHub <IconExternalLink />
                              </a>
                              {proj.live && (
                                <a href={proj.live} target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()} className="link-btn demo-light">
                                  Live Demo <IconExternalLink />
                                </a>
                              )}
                            </div>
                            <span className="hover-hint">Hover or tap to flip</span>
                          </div>
                        </div>

                        {/* Back: live website, or "working project" */}
                        <div className="card-back">
                          {proj.live ? (
                            <div className="card-back-live">
                              <h4 className="card-back-title">{proj.title}</h4>
                              <div className="iframe-container">
                                <iframe src={proj.live} title={`${proj.title} Preview`} className="preview-iframe" scrolling="no" loading="lazy" />
                              </div>
                              <a href={proj.live} target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()} className="visit-site-btn moon-btn-accent">
                                Open Live Site <IconExternalLink />
                              </a>
                            </div>
                          ) : (
                            <div className="card-back-wip">
                              <div className="wip-icon">🛠️</div>
                              <h4 className="card-back-title">{proj.title}</h4>
                              <span className="wip-badge">Working Project</span>
                              <p className="wip-text">This one is still being built. The live site will be up soon!</p>
                              <a href={proj.github} target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()} className="visit-site-btn moon-btn-accent">
                                View Source <IconExternalLink />
                              </a>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* INTERNSHIP SECTION (FIRST PAGE BANNER) */}
            <div id="internships" className={`projects-section fullscreen-section nav-target ${themeClass}`}>
              <h2 className="section-title moon-section-title">Internships</h2>
              <div
                onClick={() => goToPage("internship")}
                className={`internship-banner moon-banner ${themeClass}`}
              >
                <div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span className={`internship-tag moon-tag ${themeClass}`}>Professional Experience</span>
                    <span className={`badge-count moon-pill ${themeClass}`}>View Details & Certificates 🚀</span>
                  </div>
                  <h3 className="internship-headline">Internships</h3>
                  <p className={`hero-about ${themeClass}`} style={{ marginTop: "8px" }}>
                    Click here to view my internships and completion certificates.
                  </p>
                </div>

                <div className={`internship-cta moon-cta ${themeClass}`}>
                  View Internships Details Page →
                </div>
              </div>
            </div>

            {/* CONTACT — split card with typewriter line */}
            <div id="contact" className={`contact-section fullscreen-section nav-target ${themeClass}`}>
              <div className="contact-card">
                <div className="contact-left">
                  <span className="contact-eyebrow">Contact</span>
                  <p className="contact-type" aria-label={TYPE_PHRASES[typeIdx]}>
                    <span>{typed}</span>
                    <span className="type-cursor" aria-hidden="true" />
                  </p>
                  <div className="contact-dots" aria-hidden="true">
                    <span /><span /><span />
                  </div>
                </div>

                <div className="contact-right">
                  <div className="contact-head">
                    <h2 className="contact-title">Get in Touch</h2>
                    <span className="contact-year">{profileData.yearBadge}</span>
                  </div>
                  <p className="contact-sub">Send me a message</p>

                  {submitted ? (
                    <div className="success-alert">Thank you for reaching out! Your message has been delivered to my inbox.</div>
                  ) : (
                    <form onSubmit={handleSubmit} className="contact-form">
                      <label className="contact-label" htmlFor="c-name">Name</label>
                      <input
                        id="c-name"
                        type="text"
                        placeholder="Your Name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        required
                        className={`form-input ${themeClass}`}
                      />
                      <label className="contact-label" htmlFor="c-email">Email</label>
                      <input
                        id="c-email"
                        type="email"
                        placeholder="Your Email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        required
                        className={`form-input ${themeClass}`}
                      />
                      <label className="contact-label" htmlFor="c-message">Message</label>
                      <textarea
                        id="c-message"
                        placeholder="Your Message"
                        rows="4"
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        required
                        className={`form-textarea ${themeClass}`}
                      />
                      <button type="submit" disabled={isSubmitting} className={`submit-btn moon-btn-accent ${themeClass}`}>
                        {isSubmitting ? "Sending..." : "Send Message"}
                      </button>
                    </form>
                  )}

                  <p className="contact-mail-line">
                    Prefer email?{" "}
                    <a href={profileData.contacts.email} target="_blank" rel="noreferrer" className="contact-mail-link">
                      <IconMail /> mallikankitapriyadarsini@gmail.com
                    </a>
                  </p>
                </div>
              </div>
            </div>

            {/* FOOTER SOCIAL LINKS */}
            <div className={`social-row fullscreen-section ${themeClass}`}>
              <a href={profileData.contacts.email} target="_blank" rel="noreferrer" title="Email" className={`social-circle moon-social ${themeClass}`}><IconMail /></a>
              <a href={profileData.contacts.linkedin} target="_blank" rel="noreferrer" title="LinkedIn" className={`social-circle moon-social ${themeClass}`}><IconLinkedin /></a>
              <a href={profileData.contacts.github} target="_blank" rel="noreferrer" title="GitHub" className={`social-circle moon-social ${themeClass}`}><IconGithub /></a>
            </div>
          </div>
        )}

        {/* ==================== PAGE 2: DEDICATED ABOUT PAGE ==================== */}
        {currentPage === "about" && (
          <div className="fullscreen-section page-offset">
            <button
              type="button"
              onClick={() => goToPage("home")}
              className={`back-btn ${themeClass}`}
            >
              <IconArrowLeft /> Back to Main Portfolio
            </button>

            <div className="hero-grid" style={{ marginTop: "8px" }}>
              <div className={`avatar-frame tall-about-frame moon-avatar-frame ${themeClass}`}>
                <img
                  src="/about_page.jpeg"
                  alt="Ankita Mallik"
                  className="avatar-img"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = "/hero_page.png";
                  }}
                />
              </div>

              <div className={`internship-header-card moon-card-surface ${themeClass}`} style={{ marginBottom: 0 }}>
                <span className={`internship-tag moon-tag ${themeClass}`}>About</span>
                <h1 className="hero-title moon-heading" style={{ fontSize: "2.4rem", margin: "8px 0 16px 0" }}>
                  {profileData.name}
                </h1>
                <p className={`hero-about ${themeClass}`} style={{ lineHeight: "1.75", fontSize: "1rem" }}>
                  {profileData.about}
                </p>
                <p className={`hero-about ${themeClass}`} style={{ lineHeight: "1.75", fontSize: "1rem" }}>
                  {profileData.aboutExtended}
                </p>

                <div className="education-block">
                  <h2 className="section-title moon-section-title">Education</h2>
                  {profileData.education.map((edu, idx) => (
                    <div key={idx} className="education-item">
                      <div className="education-header">
                        {edu.institution}{" "}
                        <span className={`education-degree ${themeClass}`}>| {edu.degree}</span>
                      </div>
                      <div className={`education-period ${themeClass}`}>{edu.period}</div>
                      <p className={`education-details ${themeClass}`}>{edu.details}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div style={{ textAlign: "center", paddingTop: "20px" }} className={`social-row ${themeClass}`}>
              <button
                type="button"
                onClick={() => goToPage("home")}
                className={`submit-btn moon-btn-accent ${themeClass}`}
                style={{ cursor: "pointer", display: "inline-flex", alignItems: "center", gap: "8px" }}
              >
                <IconArrowLeft /> Return to Main Portfolio
              </button>
            </div>
          </div>
        )}

        {/* ==================== PAGE 3: DEDICATED INTERNSHIP PAGE ==================== */}
        {currentPage === "internship" && (
          <div className="fullscreen-section page-offset">
            <button
              type="button"
              onClick={() => goToPage("home")}
              className={`back-btn ${themeClass}`}
            >
              <IconArrowLeft /> Back to Main Portfolio
            </button>

            <div className={`internship-header-card moon-card-surface ${themeClass}`}>
              <h1 className="hero-title moon-heading" style={{ fontSize: "2.2rem", margin: "0 0 8px 0" }}>Internships</h1>
              <p className={`hero-about ${themeClass}`} style={{ lineHeight: "1.7", fontSize: "1rem", margin: 0 }}>
                Here is the complete record of the internships I have completed, detailing my roles, responsibilities, technical work, and certificates.
              </p>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "24px", marginBottom: "40px" }}>
              {profileData.internshipsList.map((item) => (
                <div
                  key={item.id}
                  className={`internship-header-card moon-card-surface ${themeClass}`}
                  style={{ margin: 0, display: "flex", flexDirection: "column", gap: "16px" }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "12px" }}>
                    <div>
                      <span className={`internship-tag moon-tag ${themeClass}`}>{item.period}</span>
                      <h2 style={{ fontSize: "1.4rem", fontWeight: "800", marginTop: "4px" }}>{item.role}</h2>
                    </div>
                    {item.certificateUrl ? (
                      <a href={item.certificateUrl} target="_blank" rel="noreferrer" className="submit-btn moon-btn-accent" style={{ textDecoration: "none", fontSize: "0.85rem", padding: "10px 16px" }}>
                        View Certificate <IconExternalLink />
                      </a>
                    ) : (
                      <span style={{ fontSize: "0.8rem", color: "#9ca3af", fontStyle: "italic" }}>Certificate coming soon</span>
                    )}
                  </div>

                  <p className={`hero-about ${themeClass}`} style={{ lineHeight: "1.6", margin: 0 }}>
                    {item.description}
                  </p>

                  <div>
                    <h4 style={{ fontSize: "0.95rem", fontWeight: "700", marginBottom: "8px" }}>Key Responsibilities & What I Did:</h4>
                    <ul style={{ paddingLeft: "20px", display: "flex", flexDirection: "column", gap: "6px" }}>
                      {item.keyTasks.map((task, idx) => (
                        <li key={idx} className={`hero-about ${themeClass}`} style={{ fontSize: "0.9rem", lineHeight: "1.5" }}>
                          {task}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>

            <div style={{ textAlign: "center", paddingTop: "20px" }} className={`social-row ${themeClass}`}>
              <button
                type="button"
                onClick={() => goToPage("home")}
                className={`submit-btn moon-btn-accent ${themeClass}`}
                style={{ cursor: "pointer", display: "inline-flex", alignItems: "center", gap: "8px" }}
              >
                <IconArrowLeft /> Return to Main Portfolio
              </button>
            </div>
          </div>
        )}

        {/* ==================== FOOTER WITH WAVES ==================== */}
        <footer className="site-footer">
          <div className="footer-waves" aria-hidden="true">
            {WAVE_LAYERS.map((layer) => (
              <svg
                key={layer.cls}
                className={`footer-wave ${layer.cls}`}
                viewBox="0 0 2400 200"
                preserveAspectRatio="none"
              >
                <path
                  d={WAVE_PATH}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={layer.width}
                  strokeOpacity={layer.opacity}
                  vectorEffect="non-scaling-stroke"
                />
              </svg>
            ))}
          </div>
          <div className="footer-content">
            <div className="footer-top">
              <nav className="footer-links" aria-label="Footer navigation">
                {NAV_LINKS.map((link) => (
                  <button
                    key={link.id}
                    type="button"
                    className="footer-link"
                    onClick={() => goToSection(link.id)}
                  >
                    {link.label}
                  </button>
                ))}
              </nav>
              <button type="button" className="back-to-top" onClick={() => scrollToId("top")}>
                ↑ Back to top
              </button>
            </div>
            <p className="footer-name">{profileData.name}</p>
            <p className="footer-note">Thanks for visiting my portfolio ✨</p>
            <p className="footer-copy">© 2026 {profileData.name}. All rights reserved.</p>
          </div>
        </footer>
      </div>
    </div>
  );
}