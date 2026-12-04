import React from "react";
import {
  ArrowUpRight, ArrowRight, Github, Linkedin, Mail, Phone,
  Download, Menu, X, MapPin, Moon, Sun, Layers, Server,
  Database, Code2, Wrench, Sparkles, Users, BookMarked, GitFork, Star,
} from "lucide-react";

/* ============================================================
   PROFILE
   ============================================================ */
const profile = {
  name: "Santhosh Markonda",
  shortName: "Santhosh Markonda",
  role: "Full Stack Developer",
  intro:
    "Computer Science graduate specializing in frontend and full-stack development. I build responsive, user-focused web applications with the MERN stack — and care about clean code, thoughtful interfaces, and solving real problems.",
  email: "santhoshmarkonda786@gmail.com",
  phone: "+91 8331813411",
  location: "India",
  linkedin: "https://www.linkedin.com/in/santhosh-markonda/",
  github: "https://github.com/Santhoshmarkonda",
  githubUser: "Santhoshmarkonda",
  leetcode: "https://leetcode.com/u/santhosh_2305/",
  leetcodeUser: "santhosh_2305",
  resumeDrive:
    "https://drive.google.com/file/d/1FwdAFz3WPzYkyHQeQkfhTyuiyGpGbg4t/view?usp=sharing",
  photo: "/profile.png",
};

const projects = [
  {
    name: "E-Commerce Platform",
    tagline: "Full-stack MERN shopping experience.",
    description:
      "A full-stack e-commerce application with product listings, search, category filtering, sorting, and shopping cart functionality — built on the MERN stack with REST APIs.",
    stack: ["React", "Node.js", "Express.js", "MongoDB", "REST APIs"],
    github: "https://github.com/Santhoshmarkonda/E-commerce",
    live: "https://e-commerce-msk-5946.vercel.app/",
    label: "Full Stack · MERN",
    mark: "EC",
    photo: "/projects/ecommerce.png",
  },
  {
    name: "RiseUpp",
    tagline: "Image search, made simple.",
    description:
      "A React image search application integrating the Unsplash API — with keyword search, category browsing, reusable components, and responsive layouts.",
    stack: ["React", "JavaScript", "CSS3", "Unsplash API"],
    github: "https://github.com/Santhoshmarkonda/RiseUpp-Application",
    live: "https://rise-upp-application.vercel.app/",
    label: "Frontend",
    mark: "RU",
    photo: "/projects/riseupp.png",
  },
  {
    name: "Sparkle App",
    tagline: "Home cleaning, on demand.",
    description:
      "A MERN-based home cleaning service platform where users can book cleaning services online, choose services based on their requirements, and manage their bookings.",
    stack: ["React", "Node.js", "Express.js", "MongoDB"],
    github: "https://github.com/Santhoshmarkonda/Sparkle_App",
    live: "https://sparkleapplication.vercel.app/",
    label: "Full Stack · MERN",
    mark: "SP",
    photo: "/projects/sparkle.png",
  },
];

const skillGroups = [
  {
    title: "Frontend", icon: Layers,
    items: [
      ["HTML5", "https://cdn.simpleicons.org/html5/E34F26"],
      ["CSS3", "https://cdn.simpleicons.org/css3/1572B6"],
      ["JavaScript", "https://cdn.simpleicons.org/javascript/F7DF1E"],
      ["React", "https://cdn.simpleicons.org/react/61DAFB"],
    ],
  },
  {
    title: "Backend", icon: Server,
    items: [
      ["Node.js", "https://cdn.simpleicons.org/nodedotjs/339933"],
      ["Express.js", "https://cdn.simpleicons.org/express/FFFFFF"],
    ],
  },
  {
    title: "Database", icon: Database,
    items: [
      ["MongoDB", "https://cdn.simpleicons.org/mongodb/47A248"],
      ["SQL", "https://cdn.simpleicons.org/mysql/4479A1"],
    ],
  },
  {
    title: "Languages", icon: Code2,
    items: [["Java", "https://cdn.simpleicons.org/openjdk/ED8B00"]],
  },
  {
    title: "Tools", icon: Wrench,
    items: [
      ["Git", "https://cdn.simpleicons.org/git/F05032"],
      ["GitHub", "https://cdn.simpleicons.org/github/FFFFFF"],
      ["Postman", "https://cdn.simpleicons.org/postman/FF6C37"],
    ],
  },
];

/* ============================================================
   LEETCODE GLYPH
   ============================================================ */
function LeetCodeIcon({ size = 24 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round"
      strokeLinejoin="round" aria-hidden="true">
      <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z" />
    </svg>
  );
}

/* ============================================================
   THEME HOOK
   ============================================================ */
function useTheme() {
  const [theme, setTheme] = React.useState(() => {
    if (typeof window === "undefined") return "dark";
    return localStorage.getItem("sm-theme") || "dark";
  });

  React.useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("sm-theme", theme);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", theme === "dark" ? "#060913" : "#F3F5FC");
  }, [theme]);

  const toggle = () => setTheme((t) => (t === "dark" ? "light" : "dark"));
  return { theme, toggle };
}

/* ============================================================
   SCROLL PROGRESS
   ============================================================ */
function ScrollProgress() {
  const [progress, setProgress] = React.useState(0);
  React.useEffect(() => {
    const onScroll = () => {
      const el = document.documentElement;
      const total = el.scrollHeight - el.clientHeight;
      setProgress(total > 0 ? (el.scrollTop / total) * 100 : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return <div className="scroll-progress" style={{ width: `${progress}%` }} />;
}

/* ============================================================
   AMBIENT BACKGROUND
   ============================================================ */
function AmbientBackground() {
  return (
    <div className="ambient-bg" aria-hidden="true">
      <div className="orb orb-1" />
      <div className="orb orb-2" />
      <div className="orb orb-3" />
      <div className="orb orb-4" />
      <div className="orb orb-5" />
      <div className="bg-grid" />
      <div className="bg-noise" />
    </div>
  );
}

/* ============================================================
   SECTION HEAD
   ============================================================ */
function SectionHead({ index, label, title, subtitle }) {
  return (
    <div className="section-head" data-reveal>
      <div className="section-label glass-1">
        <span className="section-index">{index}</span>
        <span className="section-rule" />
        <span className="section-title">{label}</span>
      </div>
      <h2 className="display-heading">{title}</h2>
      {subtitle && <p className="section-sub">{subtitle}</p>}
    </div>
  );
}

/* ============================================================
   PROJECT CARD
   ============================================================ */
function ProjectCard({ project }) {
  const [imgFailed, setImgFailed] = React.useState(!project.photo);
  const cardRef = React.useRef(null);

  function onMove(e) {
    const el = cardRef.current;
    if (!el || window.matchMedia("(max-width: 900px)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(1400px) rotateY(${x * 4}deg) rotateX(${-y * 4}deg) translateY(-5px)`;
    el.style.setProperty("--mx", `${(x + 0.5) * 100}%`);
    el.style.setProperty("--my", `${(y + 0.5) * 100}%`);
  }
  function onLeave() {
    if (cardRef.current) cardRef.current.style.transform = "";
  }

  return (
    <article
      ref={cardRef}
      className="project-card glass-3"
      data-reveal
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      <div className="project-glow" aria-hidden="true" />

      <div className="project-visual">
        <div className="project-visual-inner">
          {!imgFailed && project.photo && (
            <img
              src={project.photo}
              alt={`${project.name} preview`}
              loading="lazy"
              onError={() => setImgFailed(true)}
            />
          )}
          {imgFailed && (
            <div className="project-visual-fallback">
              <span className="pv-mark">{project.mark}</span>
            </div>
          )}
        </div>
        <span className="project-cat-pill glass-1">{project.label}</span>
        <div className="project-visual-overlay" aria-hidden="true" />
      </div>

      <div className="project-body">
        <header className="project-head">
          <h3 className="project-name">{project.name}</h3>
          <p className="project-tagline">{project.tagline}</p>
        </header>

        <p className="project-desc">{project.description}</p>

        <div className="tag-list">
          {project.stack.map((tag) => (
            <span key={tag} className="tag">{tag}</span>
          ))}
        </div>

        <div className="project-actions">
          <a href={project.github} target="_blank" rel="noreferrer"
            className="btn-glass btn-ghost-glass">
            <Github size={14} /> GitHub
          </a>
          {project.live ? (
            <a href={project.live} target="_blank" rel="noreferrer"
              className="btn-glass btn-ghost-glass btn-accent">
              Live Demo <ArrowUpRight size={14} />
            </a>
          ) : (
            <span className="project-unavailable">No live deployment</span>
          )}
        </div>
      </div>
    </article>
  );
}

/* ============================================================
   GITHUB STATS HOOK
   ============================================================ */
function useGitHubStats(username) {
  const [stats, setStats] = React.useState(null);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        const [userRes, contribRes] = await Promise.allSettled([
          fetch(`https://api.github.com/users/${username}`),
          fetch(
            `https://github-contributions-api.jogruber.de/v4/${username}?y=last`
          ),
        ]);

        let user = null;
        let contributions = null;

        if (userRes.status === "fulfilled" && userRes.value.ok) {
          user = await userRes.value.json();
        }
        if (contribRes.status === "fulfilled" && contribRes.value.ok) {
          const data = await contribRes.value.json();
          if (data && data.total) {
            contributions = Object.values(data.total).reduce(
              (a, b) => a + (b || 0),
              0
            );
          }
        }

        if (!cancelled && user) {
          setStats({
            publicRepos: user.public_repos ?? 0,
            followers: user.followers ?? 0,
            following: user.following ?? 0,
            contributions,
          });
        }
      } catch {
        /* silent — heatmap still renders */
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    load();
    return () => { cancelled = true; };
  }, [username]);

  return { stats, loading };
}

/* ============================================================
   GITHUB STAT BADGE
   ============================================================ */
function StatBadge({ icon: Icon, label, value, accent }) {
  return (
    <div className="stat-badge glass-1" style={accent ? { "--badge-accent": accent } : undefined}>
      <span className="stat-badge-icon"><Icon size={15} /></span>
      <span className="stat-badge-value">{value ?? "—"}</span>
      <span className="stat-badge-label">{label}</span>
    </div>
  );
}

/* ============================================================
   HOOKS
   ============================================================ */
function useReveal() {
  React.useEffect(() => {
    const els = document.querySelectorAll("[data-reveal]");
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            obs.unobserve(e.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -60px 0px" }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);
}

function useActiveSection(ids) {
  const [active, setActive] = React.useState(ids[0]);
  React.useEffect(() => {
    const sections = ids.map((id) => document.getElementById(id)).filter(Boolean);
    if (!sections.length) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: 0 }
    );
    sections.forEach((s) => obs.observe(s));
    return () => obs.disconnect();
  }, [ids]);
  return active;
}

/* ============================================================
   HERO PHOTO
   ============================================================ */
function HeroPhoto() {
  const [failed, setFailed] = React.useState(false);
  const ref = React.useRef(null);

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const onMove = (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      el.style.transform = `perspective(1000px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`;
    };
    const onLeave = () => (el.style.transform = "");
    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", onLeave);
    return () => {
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <div className="hero-photo-wrap" data-reveal>
      <div className="hero-photo-glow glow-1" aria-hidden="true" />
      <div className="hero-photo-glow glow-2" aria-hidden="true" />
      <div className="hero-photo-glow glow-3" aria-hidden="true" />

      <div className="hero-photo-ring" ref={ref}>
        <div className="hero-photo-inner glass-3">
          {!failed ? (
            <img
              src={profile.photo}
              alt="Santhosh Markonda"
              onError={() => setFailed(true)}
              draggable="false"
            />
          ) : (
            <div className="hero-photo-fallback">
              <span>SM</span>
              <small>Add /public/profile.jpg</small>
            </div>
          )}
        </div>
      </div>

      <div className="hero-photo-badge glass-2">
        <span className="status-dot" />
        <span>Available for work</span>
      </div>
    </div>
  );
}

/* ============================================================
   APP
   ============================================================ */
function App() {
  const [menuOpen, setMenuOpen] = React.useState(false);
  const [formStatus, setFormStatus] = React.useState("");
  const { theme, toggle } = useTheme();
  const { stats } = useGitHubStats(profile.githubUser);

  const navItems = ["Home", "About Me", "Skills", "Projects", "LeetCode", "Contact"];
  const sectionIds = navItems.map((n) => n.toLowerCase().replace(" ", "-"));
  const active = useActiveSection(sectionIds);
  const closeMenu = () => setMenuOpen(false);

  useReveal();

  React.useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  async function handleSubmit(e) {
    e.preventDefault();
    setFormStatus("sending");
    const form = e.target;
    const data = new FormData(form);
    try {
      const res = await fetch("https://formspree.io/f/xbgyragd", {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });
      if (res.ok) {
        setFormStatus("success");
        form.reset();
      } else setFormStatus("error");
    } catch {
      setFormStatus("error");
    }
  }

  return (
    <>
      <AmbientBackground />
      <ScrollProgress />

      {/* ================= FLOATING GLASS NAVBAR ================= */}
      <header className="nav-wrap">
        <div className={`nav-capsule glass-2 ${menuOpen ? "open" : ""}`}>
          <a className="brand" href="#home" onClick={closeMenu}>
            <span className="brand-mark">S</span>
            <span className="brand-text">Santhosh Markonda</span>
          </a>

          <nav className={menuOpen ? "nav nav-open" : "nav"}>
            {navItems.map((item) => {
              const id = item.toLowerCase().replace(" ", "-");
              return (
                <a key={item} href={`#${id}`} onClick={closeMenu}
                  className={active === id ? "active" : ""}>
                  {item}
                </a>
              );
            })}
          </nav>

          <div className="nav-actions">
            <a href={profile.resumeDrive} target="_blank" rel="noreferrer"
              className="nav-resume" onClick={closeMenu}>
              Resume <ArrowUpRight size={12} />
            </a>

            <button className="theme-toggle glass-1" onClick={toggle}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
              title={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}>
              {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
            </button>

            <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle navigation" aria-expanded={menuOpen}>
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </header>

      <main>
        {/* ================= HERO ================= */}
        <section className="hero" id="home">
          <div className="hero-inner">
            <div className="hero-left">
              <div className="hero-eyebrow glass-1" data-reveal>
                <Sparkles size={13} />
                <span className="status-dot" />
                Available for full-time roles · 2026
              </div>

              <h1 className="hero-title" data-reveal>
                Hi, I'm <span className="accent">Santhosh</span>.
                <br />
                <span className="hero-title-sub">Full Stack Developer.</span>
              </h1>

              <p className="hero-intro" data-reveal>{profile.intro}</p>

              <div className="hero-actions" data-reveal>
                <a className="btn-glass btn-solid-glass"
                  href="/resume.pdf" download="Santhosh_Markonda_Resume.pdf">
                  <Download size={16} /> Download Resume
                </a>
                <a className="btn-glass btn-outline-glass" href="#contact">
                  Contact Me <ArrowRight size={15} />
                </a>
              </div>

              <div className="hero-links" data-reveal>
                <a href={profile.github} target="_blank" rel="noreferrer" className="hero-link glass-1">
                  <Github size={15} /> GitHub
                </a>
                <a href={profile.linkedin} target="_blank" rel="noreferrer" className="hero-link glass-1">
                  <Linkedin size={15} /> LinkedIn
                </a>
                <a href={`mailto:${profile.email}`} className="hero-link glass-1">
                  <Mail size={15} /> Email
                </a>
                <span className="hero-location glass-1">
                  <MapPin size={13} /> {profile.location}
                </span>
              </div>
            </div>

            <div className="hero-right">
              <HeroPhoto />
            </div>
          </div>
        </section>

        {/* ================= ABOUT ================= */}
        <section className="section" id="about-me">
          <SectionHead index="01" label="About Me"
            title="A developer who cares about the details."
            subtitle="A short introduction to who I am, what I've studied, and where I'm heading." />

          <div className="about-grid">
            <div className="about-lead glass-3" data-reveal>
              <div className="about-lead-glow" aria-hidden="true" />
              <p>
                I'm a Computer Science graduate specializing in{" "}
                <span className="accent">Artificial Intelligence & Data Science</span>.
                I enjoy building web applications that feel fast, look clean, and
                solve real problems.
              </p>
              <p>
                My current focus is the <span className="accent">MERN stack</span> —
                React on the front, Node.js and Express on the back, MongoDB for
                storage. I'm also comfortable with SQL, Java, and REST API design.
              </p>
            </div>

            <div className="about-copy" data-reveal>
              <p>
                I started out curious about how websites work and ended up deep in
                frontend and backend development. Along the way I've built
                e-commerce platforms, service-booking apps, and search tools — each
                one teaching me something new about user experience, data flow, and
                performance.
              </p>
              <p>
                My goal is to work as a{" "}
                <span className="accent">software developer</span> on a team that
                values clean code, thoughtful interfaces, and continuous learning.
              </p>

              <div className="about-facts">
                <div className="fact-card glass-2">
                  <span className="fact-label">Focus</span>
                  <span className="fact-value">Full Stack Development</span>
                </div>
                <div className="fact-card glass-2">
                  <span className="fact-label">Goal</span>
                  <span className="fact-value">Software Developer</span>
                </div>
                <div className="fact-card glass-2">
                  <span className="fact-label">Location</span>
                  <span className="fact-value">{profile.location}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="education-block" data-reveal>
            <h3 className="sub-heading">Education</h3>
            <div className="timeline">
              {[
                { date: "2021 — 2025", title: "B.Tech — CSE (AI & Data Science)", org: "Kakinada Institute of Engineering and Technology", badge: "CGPA 7.4" },
                { date: "2019 — 2021", title: "Intermediate — MPC", org: "Intermediate Education", badge: "95.4%" },
                { date: "2018 — 2019", title: "SSC", org: "Secondary School Education", badge: "CGPA 9.8" },
              ].map((item, i) => (
                <article className="timeline-item" key={i} data-reveal>
                  <div className="timeline-marker" />
                  <div className="timeline-content glass-2">
                    <span className="timeline-date">{item.date}</span>
                    <h4>{item.title}</h4>
                    <p>{item.org}</p>
                    <span className="timeline-badge glass-1">{item.badge}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ================= SKILLS ================= */}
        <section className="section" id="skills">
          <SectionHead index="02" label="Technical Skills"
            title="Tools I work with."
            subtitle="The technologies and tools I use to build, test, and ship web applications." />

          <div className="skills-grid">
            {skillGroups.map((group) => {
              const Icon = group.icon;
              return (
                <div className="skills-card glass-2" key={group.title} data-reveal>
                  <div className="skills-card-glow" aria-hidden="true" />
                  <div className="skills-card-head">
                    <span className="skills-icon glass-1"><Icon size={15} /></span>
                    <h3>{group.title}</h3>
                  </div>
                  <div className="skill-chips">
                    {group.items.map(([name, logo]) => (
                      <div className="skill-chip" key={name}>
                        <img src={logo} alt="" loading="lazy"
                          onError={(e) => { e.target.style.display = "none"; }} />
                        <span>{name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* ================= PROJECTS ================= */}
        <section className="section" id="projects">
          <SectionHead index="03" label="Featured Projects"
            title="Selected work."
            subtitle="Three projects where I turned ideas into working applications." />

          <div className="projects-stack">
            {projects.map((project) => (
              <ProjectCard key={project.name} project={project} />
            ))}
          </div>
        </section>

        {/* ================= CODING ================= */}
        <section className="section" id="leetcode">
          <SectionHead index="04" label="Coding Activity"
            title="Consistency, tracked."
            subtitle="Public contribution history on GitHub and problem-solving progress on LeetCode." />

          <div className="coding-grid">
            {/* GITHUB */}
            <div className="coding-panel glass-3" data-reveal>
              <div className="coding-panel-glow glow-blue" aria-hidden="true" />
              <div className="coding-top">
                <div className="coding-id">
                  <span className="coding-icon github glass-1"><Github size={18} /></span>
                  <div>
                    <h3>GitHub</h3>
                    <p>@Santhoshmarkonda</p>
                  </div>
                </div>
                <a href={profile.github} target="_blank" rel="noreferrer"
                  className="btn-glass btn-ghost-glass">
                  Visit <ArrowUpRight size={13} />
                </a>
              </div>

              <div className="github-stats">
                <StatBadge
                  icon={BookMarked}
                  label="Repositories"
                  value={stats?.publicRepos}
                  accent="rgba(139,92,246,0.25)"
                />
                <StatBadge
                  icon={Users}
                  label="Followers"
                  value={stats?.followers}
                  accent="rgba(59,130,246,0.25)"
                />
                <StatBadge
                  icon={GitFork}
                  label="Following"
                  value={stats?.following}
                  accent="rgba(236,72,153,0.22)"
                />
                <StatBadge
                  icon={Star}
                  label="Contributions"
                  value={stats?.contributions}
                  accent="rgba(16,185,129,0.22)"
                />
              </div>

              <div className="coding-block">
                <p className="mini-label">Contribution Activity</p>
                <div className="calendar-wrap">
                  <img
                    src={`https://ghchart.rshah.org/${theme === "dark" ? "8B5CF6" : "7C3AED"}/Santhoshmarkonda`}
                    alt="GitHub contribution calendar"
                    loading="lazy" />
                </div>
              </div>
            </div>

            {/* LEETCODE */}
            <div className="coding-panel glass-3" data-reveal>
              <div className="coding-panel-glow glow-orange" aria-hidden="true" />
              <div className="coding-top">
                <div className="coding-id">
                  <span className="coding-icon leetcode glass-1"><LeetCodeIcon size={18} /></span>
                  <div>
                    <h3>LeetCode</h3>
                    <p>@santhosh_2305</p>
                  </div>
                </div>
                <a href={profile.leetcode} target="_blank" rel="noreferrer"
                  className="btn-glass btn-ghost-glass">
                  Visit <ArrowUpRight size={13} />
                </a>
              </div>
              <div className="coding-block">
                <p className="mini-label">Stats & Submission Activity</p>
                <div className="stat-img-wrap">
                  <img className="stat-img"
                    src={`https://leetcard.jacoblin.cool/${profile.leetcodeUser}?theme=${theme === "dark" ? "dark" : "light"}&font=Inter&border=0&bg=${theme === "dark" ? "0B0F1F" : "F5F7FE"}&color=${theme === "dark" ? "8B5CF6" : "7C3AED"}&ext=heatmap`}
                    alt="LeetCode statistics and submission heatmap"
                    loading="lazy" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= CONTACT ================= */}
        <section className="section" id="contact">
          <SectionHead index="05" label="Contact"
            title="Let's work together."
            subtitle="Have an opportunity or just want to say hi? Send me a message and I'll get back to you." />

          <div className="contact-grid">
            <div className="contact-side glass-3" data-reveal>
              <div className="contact-side-glow" aria-hidden="true" />
              {[
                { icon: Mail, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
                { icon: Phone, label: "Phone", value: profile.phone, href: `tel:${profile.phone.replaceAll(" ", "")}` },
                { icon: Linkedin, label: "LinkedIn", value: "Connect with me", href: profile.linkedin, external: true },
                { icon: Github, label: "GitHub", value: "Explore my code", href: profile.github, external: true },
                { icon: LeetCodeIcon, label: "LeetCode", value: "Problem solving", href: profile.leetcode, external: true },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <a key={item.label} href={item.href}
                    {...(item.external ? { target: "_blank", rel: "noreferrer" } : {})}
                    className="contact-item glass-1">
                    <span className="contact-icon"><Icon size={16} /></span>
                    <span className="contact-text">
                      <small>{item.label}</small>
                      <strong>{item.value}</strong>
                    </span>
                    <ArrowUpRight size={14} className="contact-arrow" />
                  </a>
                );
              })}
            </div>

            <form className="contact-form glass-3" onSubmit={handleSubmit} data-reveal>
              <div className="form-glow" aria-hidden="true" />
              <div className="form-row">
                <label>
                  <span>Name</span>
                  <input name="name" placeholder="Your name" required />
                </label>
                <label>
                  <span>Email</span>
                  <input name="email" type="email" placeholder="you@example.com" required />
                </label>
              </div>
              <label>
                <span>Subject</span>
                <input name="subject" placeholder="What's this about?" required />
              </label>
              <label>
                <span>Message</span>
                <textarea name="message" rows="5"
                  placeholder="Tell me about your project or opportunity..." required />
              </label>
              <button className="btn-glass btn-solid-glass form-submit" type="submit"
                disabled={formStatus === "sending"}>
                {formStatus === "sending" ? "Sending..." : "Send Message"}
                <ArrowUpRight size={15} />
              </button>
              {formStatus === "success" && (
                <p className="form-success">✓ Message sent — I'll reply soon.</p>
              )}
              {formStatus === "error" && (
                <p className="form-error">
                  ✗ Something went wrong. Email me directly at{" "}
                  <a href={`mailto:${profile.email}`}>{profile.email}</a>.
                </p>
              )}
            </form>
          </div>
        </section>
      </main>

      {/* ================= FOOTER ================= */}
      <footer>
        <div className="footer-inner glass-2">
          <div className="footer-brand">
            <span className="brand-mark">S</span>
            <p>
              Designed &amp; built by Santhosh Markonda
              <br />
              <span className="footer-copy">© 2026 — All rights reserved</span>
            </p>
          </div>
          <div className="footer-links">
            <a href="#home">Home</a>
            <a href="#about-me">About Me</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
          </div>
          <a href="#home" className="back-top">Back to top <ArrowUpRight size={12} /></a>
        </div>
      </footer>
    </>
  );
}

export default App;