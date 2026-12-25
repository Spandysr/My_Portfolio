import { useEffect, useRef, useState } from "react";
import { portfolio } from "./data/portfolio";
import "./App.css";

const roles = [
  { article: "An", title: "AI ENGINEER" },
  { article: "A", title: "CYBERSECURITY BUILDER" },
  { article: "A", title: "GENAI DEVELOPER" },
] as const;

const navItems = [
  { id: "about", label: "About" },
  { id: "projects", label: "Work" },
  { id: "contact", label: "Contact" },
] as const;

const SocialIcon = ({ kind }: { kind: "github" | "linkedin" | "email" }) => {
  if (kind === "github") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="currentColor"
          d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.08c-3.1.67-3.76-1.32-3.76-1.32-.5-1.29-1.24-1.63-1.24-1.63-1.02-.7.08-.69.08-.69 1.13.08 1.73 1.16 1.73 1.16 1 1.72 2.62 1.22 3.26.93.1-.73.39-1.22.71-1.5-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.22 1.16-3-.12-.29-.5-1.42.11-2.96 0 0 .95-.3 3.05 1.15a10.6 10.6 0 0 1 5.55 0c2.1-1.45 3.04-1.15 3.04-1.15.61 1.54.23 2.67.11 2.96.72.78 1.16 1.78 1.16 3 0 4.29-2.61 5.23-5.1 5.51.4.35.76 1.03.76 2.08v3.08c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z"
        />
      </svg>
    );
  }

  if (kind === "linkedin") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="currentColor"
          d="M5.2 3.2a2.1 2.1 0 1 1 0 4.2 2.1 2.1 0 0 1 0-4.2ZM3.4 9h3.7v11.6H3.4V9Zm5.9 0h3.5v1.6h.1c.5-.9 1.7-1.9 3.5-1.9 3.7 0 4.4 2.4 4.4 5.5v6.4h-3.7v-5.7c0-1.4 0-3.2-2-3.2s-2.3 1.5-2.3 3.1v5.8H9.3V9Z"
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.7"
        d="M3.5 5.5h17v13h-17zM4 6l8 6.3L20 6"
      />
    </svg>
  );
};

const SocialLink = ({
  label,
  href,
  kind,
}: {
  label: string;
  href: string;
  kind: "github" | "linkedin" | "email";
}) => (
  <a
    className="hero-social-link"
    href={href}
    aria-label={label}
    target={kind === "email" ? undefined : "_blank"}
    rel={kind === "email" ? undefined : "noopener noreferrer"}
  >
    <SocialIcon kind={kind} />
    <span>{label}</span>
  </a>
);

const useViewportReveal = () => {
  const effectRef = useRef<HTMLDivElement>(null);
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    const element = effectRef.current;
    if (!element) return;
    if (!("IntersectionObserver" in window)) {
      setIsActive(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsActive(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return { effectRef, isActive };
};

const CybersecurityShield = () => {
  const { effectRef, isActive } = useViewportReveal();

  return (
    <div
      className={`cyber-shield-effect${isActive ? " is-active" : ""}`}
      ref={effectRef}
      aria-hidden="true"
    >
      <svg viewBox="0 0 300 190" role="presentation">
        <defs>
          <linearGradient id="shield-fill" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0" stopColor="#d7c5ff" stopOpacity=".25" />
            <stop offset="1" stopColor="#805bb9" stopOpacity=".08" />
          </linearGradient>
        </defs>
        <path
          className="cyber-shield-fill"
          d="M150 24 220 49v47c0 44-27 70-70 89-43-19-70-45-70-89V49l70-25Z"
          fill="url(#shield-fill)"
        />
        <path
          className="cyber-shield-outline"
          d="M150 24 220 49v47c0 44-27 70-70 89-43-19-70-45-70-89V49l70-25Z"
          fill="none"
          stroke="#c3a6ff"
          strokeWidth="2"
        />
        <circle className="cyber-particle cyber-particle-left particle-one" cx="15" cy="60" r="3" />
        <circle className="cyber-particle cyber-particle-left particle-two" cx="20" cy="95" r="2.5" />
        <circle className="cyber-particle cyber-particle-left particle-three" cx="13" cy="131" r="2" />
        <circle className="cyber-particle cyber-particle-right particle-one" cx="285" cy="66" r="2.5" />
        <circle className="cyber-particle cyber-particle-right particle-two" cx="280" cy="103" r="3" />
        <circle className="cyber-particle cyber-particle-right particle-three" cx="287" cy="135" r="2" />
      </svg>
    </div>
  );
};

const RagKnowledgeNetwork = () => {
  const { effectRef, isActive } = useViewportReveal();

  return (
    <div
      className={`rag-network-effect${isActive ? " is-active" : ""}`}
      ref={effectRef}
      aria-hidden="true"
    >
      <svg viewBox="0 0 300 190" role="presentation">
        <defs>
          <radialGradient id="rag-node-glow">
            <stop offset="0" stopColor="#f0e9ff" />
            <stop offset=".35" stopColor="#c3a6ff" stopOpacity=".9" />
            <stop offset="1" stopColor="#9b74d4" stopOpacity="0" />
          </radialGradient>
        </defs>
        <path className="rag-connection rag-connection-one" d="M75 48C102 48 120 68 140 86" />
        <path className="rag-connection rag-connection-two" d="M225 48c-27 0-45 20-65 38" />
        <path className="rag-connection rag-connection-three" d="M75 143c27 0 45-20 65-38" />
        <path className="rag-connection rag-connection-four" d="M225 143c-27 0-45-20-65-38" />
        <g className="rag-document rag-document-one">
          <path d="m43 43 16-9 16 9v23l-16 9-16-9V43Z" />
          <path d="m43 43 16 9 16-9M59 52v23" />
          <path d="m50 59 9 5 9-5" />
        </g>
        <g className="rag-document rag-document-two">
          <path d="m225 43 16-9 16 9v23l-16 9-16-9V43Z" />
          <path d="m225 43 16 9 16-9M241 52v23" />
          <path d="m232 59 9 5 9-5" />
        </g>
        <g className="rag-document rag-document-three">
          <path d="m43 126 16-9 16 9v23l-16 9-16-9v-23Z" />
          <path d="m43 126 16 9 16-9m-16 9v23" />
          <path d="m50 142 9 5 9-5" />
        </g>
        <g className="rag-document rag-document-four">
          <path d="m225 126 16-9 16 9v23l-16 9-16-9v-23Z" />
          <path d="m225 126 16 9 16-9m-16 9v23" />
          <path d="m232 142 9 5 9-5" />
        </g>
        <circle className="rag-node-halo" cx="150" cy="95" r="31" fill="url(#rag-node-glow)" />
        <circle className="rag-node-core" cx="150" cy="95" r="8" />
      </svg>
    </div>
  );
};

const ContactMessageEffect = () => {
  const { effectRef, isActive } = useViewportReveal();

  return (
    <div
      className={`contact-plane-effect${isActive ? " is-active" : ""}`}
      ref={effectRef}
      aria-hidden="true"
    >
      <svg viewBox="0 0 260 140" role="presentation">
        <path
          className="contact-flight-path"
          d="M24 108C83 52 114 127 168 73S188 38 207 32"
        />
        <circle className="contact-catch-ring" cx="226" cy="40" r="20" />
        <circle className="contact-catch-core" cx="226" cy="40" r="4" />
        <g className="contact-paper-plane">
          <path d="M0 0 34 8 7 24 12 13 0 0Z" />
          <path d="m12 13 22-5-17 16" />
        </g>
      </svg>
    </div>
  );
};

const App = () => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = window.setInterval(() => {
      setRoleIndex((current) => (current + 1) % roles.length);
    }, 3200);

    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const sections = ["about", "experience", "projects", "contact"]
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null);
    if (!("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const active = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (active) {
          setActiveSection(active.target.id === "experience" ? "projects" : active.target.id);
        }
      },
      { rootMargin: "-34% 0px -56% 0px", threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const github = portfolio.contact.github;
  const linkedin = portfolio.contact.linkedin;
  const email = `mailto:${portfolio.contact.email}`;
  const currentRole = roles[roleIndex];

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Spandana S R, home">
          SSR<span>.</span>
        </a>
        <a className="header-email" href={email}>
          {portfolio.contact.email}
        </a>
        <nav aria-label="Main navigation">
          {navItems.map(({ id, label }) => (
            <a
              href={`#${id}`}
              key={id}
              aria-current={activeSection === id ? "location" : undefined}
            >
              {label}
            </a>
          ))}
        </nav>
      </header>

      <nav className="hero-social-rail" aria-label="Social links">
        <SocialLink label="GitHub" href={github} kind="github" />
        <SocialLink label="LinkedIn" href={linkedin} kind="linkedin" />
        <SocialLink label="Email" href={email} kind="email" />
      </nav>

      <main id="main">
        <section className="hero" id="top" aria-labelledby="hero-title">
          <div className="hero-stage" aria-hidden="true">
            <div className="hero-halo" />
            <div className="hero-orbit hero-orbit-one" />
            <div className="hero-orbit hero-orbit-two" />
            <div className="hero-glint" />
          </div>

          <div className="hero-intro">
            <p className="hero-greeting">Hello! I’m</p>
            <h1 id="hero-title">
              SPANDANA
              <br />
              <span>S R</span>
            </h1>
          </div>

          <div className="hero-role">
            <p key={currentRole.article} className="hero-article">
              {currentRole.article}
            </p>
            <h2
              key={currentRole.title}
              className={`hero-role-title${roleIndex === 1 ? " hero-role-title-long" : ""}`}
              aria-live="off"
            >
              {currentRole.title}
            </h2>
          </div>

          <nav className="hero-social-mobile" aria-label="Social links">
            <SocialLink label="GitHub" href={github} kind="github" />
            <SocialLink label="LinkedIn" href={linkedin} kind="linkedin" />
            <SocialLink label="Email" href={email} kind="email" />
          </nav>

          <a className="hero-resume" href={portfolio.resume} download>
            Resume <span aria-hidden="true">↗</span>
          </a>
        </section>

        <section className="section page-width about-section" id="about" aria-labelledby="about-title">
          <div className="about-copy">
            <p className="eyebrow">About</p>
            <h2 id="about-title">Building useful AI with a security-first mindset.</h2>
            <p className="about-intro">{portfolio.intro}</p>
            <p className="about-location">{portfolio.contact.location}</p>
          </div>
          <div className="about-education">
            <p className="eyebrow">Education</p>
            {portfolio.education.map((item) => (
              <article className="education-item" key={item.program}>
                <p className="timeline-date">{item.expected}</p>
                <h3>{item.program}</h3>
                <p className="timeline-org">{item.institution}</p>
                {item.detail && <p className="education-detail">{item.detail}</p>}
              </article>
            ))}
          </div>
        </section>

        <section className="section section-muted" id="experience" aria-labelledby="experience-title">
          <div className="page-width">
            <div className="section-heading">
              <div>
                <p className="eyebrow">Experience</p>
                <h2 id="experience-title">Learning by <span>building.</span></h2>
              </div>
            </div>
            {portfolio.experience.map((item) => (
              <article className="timeline-item experience-item" key={item.role}>
                <p className="timeline-date">{item.period}</p>
                <h3>{item.role}</h3>
                <p className="timeline-org">{item.organization}</p>
                <ul>
                  {item.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="section page-width" id="projects" aria-labelledby="projects-title">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Selected work</p>
              <h2 id="projects-title">Projects that <span>solve problems.</span></h2>
            </div>
            <p className="section-aside">AI systems, developer tools, and thoughtful applications.</p>
          </div>

          <div className="featured-projects">
            {portfolio.projects.featured.map((project, index) => (
              <article className="project-card featured-card" key={project.name}>
                <div className="project-card-top">
                  <span className="project-number">0{index + 1}</span>
                  <span className="project-kind">{project.category}</span>
                </div>
                {index === 0 && <CybersecurityShield />}
                {index === 1 && <RagKnowledgeNetwork />}
                <h3>{project.name}</h3>
                <p className="project-summary">{project.summary}</p>
                <ul className="project-highlights">
                  {project.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
                </ul>
                <div className="tag-list" aria-label="Technologies">
                  {project.technologies.map((technology) => <span className="tag" key={technology}>{technology}</span>)}
                </div>
                {"repository" in project && project.repository && (
                  <a className="text-link" href={project.repository} target="_blank" rel="noopener noreferrer">
                    View code <span aria-hidden="true">↗</span>
                  </a>
                )}
              </article>
            ))}
          </div>

          <div className="more-projects-heading">
            <h3>More projects</h3>
            <p>Additional work across finance, learning, and traceability.</p>
          </div>
          <div className="more-projects-grid">
            {portfolio.projects.more.map((project, index) => (
              <article className="project-card compact-card" key={project.name}>
                <div className="project-card-top">
                  <span className="project-number">0{index + 5}</span>
                  <span className="project-kind">{project.category}</span>
                </div>
                <h4>{project.name}</h4>
                <p className="project-summary">{project.summary}</p>
                <div className="tag-list" aria-label="Technologies">
                  {project.technologies.map((technology) => <span className="tag" key={technology}>{technology}</span>)}
                </div>
                {"repository" in project && project.repository && (
                  <a className="text-link" href={project.repository} target="_blank" rel="noopener noreferrer">
                    View code <span aria-hidden="true">↗</span>
                  </a>
                )}
              </article>
            ))}
          </div>
        </section>

        <section className="section section-muted" id="skills" aria-labelledby="skills-title">
          <div className="page-width">
            <div className="section-heading">
              <div>
                <p className="eyebrow">Skills</p>
                <h2 id="skills-title">Curious by nature. <span>Practical by design.</span></h2>
              </div>
              <p className="section-aside">A focused toolkit for building useful AI and software.</p>
            </div>
            <div className="skills-grid">
              {portfolio.skills.map((group) => (
                <article className="skill-group" key={group.name}>
                  <h3>{group.name}</h3>
                  <div className="tag-list">
                    {group.items.map((skill) => <span className="tag" key={skill}>{skill}</span>)}
                  </div>
                </article>
              ))}
            </div>
            <div className="certifications">
              <h3>Certifications</h3>
              {portfolio.certifications.map((group) => (
                <p key={group.name}><strong>{group.name}:</strong> {group.items.join(", ")}</p>
              ))}
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact" aria-labelledby="contact-title">
          <div className="page-width contact-inner">
            <div>
              <p className="eyebrow">Have a role or project in mind?</p>
              <h2 id="contact-title">Let’s build something <span>meaningful.</span></h2>
              <p className="contact-location">{portfolio.contact.location}</p>
            </div>
            <ContactMessageEffect />
            <div className="contact-actions">
              <a className="button button-primary" href={email}>Email me <span aria-hidden="true">↗</span></a>
              <a className="button button-secondary" href={portfolio.resume} download>Download resume <span aria-hidden="true">↓</span></a>
              <div className="social-links">
                <a href={github} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
                <a href={linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
                <a href={email}>Email ↗</a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <footer className="site-footer page-width">
        <a className="wordmark" href="#top">SSR<span>.</span></a>
        <p>© {new Date().getFullYear()} Spandana S R</p>
        <a href="#top">Back to top ↑</a>
      </footer>
    </>
  );
};

export default App;
