import { useEffect, useState } from "react";
import { ArrowUpRight, Download, Github, Linkedin, Mail, Phone, Copy, Check, Moon, Sun, Menu, X, ExternalLink, Award } from "lucide-react";
import { profile, skills, projects, education, certifications } from "./data";

const sections = [["about", "About"], ["skills", "Skills"], ["projects", "Projects"], ["education", "Education"], ["certifications", "Certifications"], ["contact", "Contact"]];

function useTheme() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || "light");
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem("portfolio-theme", theme); } catch { /* ignore */ }
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", theme === "dark" ? "#101412" : "#f4f5f2");
  }, [theme]);
  return [theme, () => setTheme(t => (t === "dark" ? "light" : "dark"))];
}

function useActiveSection() {
  const [active, setActive] = useState("about");
  useEffect(() => {
    const els = sections.map(([id]) => document.getElementById(id)).filter(Boolean);
    const io = new IntersectionObserver(entries => {
      const hit = entries.filter(e => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (hit) setActive(hit.target.id);
    }, { rootMargin: "-35% 0px -55% 0px", threshold: [0, 0.2, 0.6] });
    els.forEach(el => io.observe(el));
    return () => io.disconnect();
  }, []);
  return active;
}

function Header({ active }) {
  const [theme, toggle] = useTheme();
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <a href="#top" className="logo" aria-label="Home">jaya<span>.dev</span></a>
        <nav className={`nav ${open ? "open" : ""}`} aria-label="Primary">
          {sections.map(([id, label]) => (
            <a key={id} href={`#${id}`} className={active === id ? "active" : ""} onClick={() => setOpen(false)}>{label}</a>
          ))}
        </nav>
        <div className="header-actions">
          <button className="icon-btn" onClick={toggle} aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}>{theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}</button>
          <button className="icon-btn menu-btn" onClick={() => setOpen(o => !o)} aria-label="Toggle menu" aria-expanded={open}>{open ? <X size={18} /> : <Menu size={18} />}</button>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <p className="status"><i /> Open to frontend developer roles</p>
          <h1>{profile.name}</h1>
          <p className="hero-role">{profile.role} <span>/</span> {profile.tagline}</p>
          <p className="hero-lede">I build responsive, component-driven web apps with React. Two projects are live right now, and you can open both below.</p>
          <div className="hero-cta">
            <a className="btn primary" href="#projects">See my projects <ArrowUpRight size={16} /></a>
            <a className="btn" href={profile.resume} target="_blank" rel="noopener noreferrer"><Download size={16} /> Resume</a>
          </div>
          <ul className="socials">
            <li><a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><Github size={18} /></a></li>
            <li><a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Linkedin size={18} /></a></li>
            <li><a href={`mailto:${profile.email}`} aria-label="Email"><Mail size={18} /></a></li>
          </ul>
        </div>
        <aside className="code-card" aria-label="Developer profile summary">
          <div className="code-bar"><span /><span /><span /><b>profile.js</b></div>
          <pre><code>
            <span className="c">// who I am</span>{"\n"}
            <span className="k">const</span> developer = {"{"}{"\n"}
            {"  "}name: <span className="s">"{profile.name}"</span>,{"\n"}
            {"  "}role: <span className="s">"{profile.role}"</span>,{"\n"}
            {"  "}stack: [<span className="s">"React"</span>, <span className="s">"JavaScript"</span>,{"\n"}
            {"          "}<span className="s">"HTML5"</span>, <span className="s">"CSS3"</span>],{"\n"}
            {"  "}tools: [<span className="s">"Git"</span>, <span className="s">"Vite"</span>, <span className="s">"VS Code"</span>],{"\n"}
            {"  "}ai: [<span className="s">"Prompt engineering"</span>, <span className="s">"AI APIs"</span>],{"\n"}
            {"  "}education: <span className="s">"MCA, 2026"</span>,{"\n"}
            {"  "}shipped: <span className="n">2</span>,{"\n"}
            {"  "}openToWork: <span className="k">true</span>{"\n"}
            {"}"};
          </code></pre>
        </aside>
      </div>
    </section>
  );
}

function SectionHead({ label, title }) {
  return <div className="section-head"><p className="label">{label}</p><h2>{title}</h2></div>;
}

function About() {
  return (
    <section id="about" className="section">
      <div className="wrap about-grid">
        <SectionHead label="About" title="Clean interfaces, built from reusable parts." />
        <div className="about-body">
          <p>{profile.summary}</p>
          <dl className="facts">
            <div><dt>Focus</dt><dd>React.js, frontend</dd></div>
            <div><dt>Education</dt><dd>MCA, S.V. University</dd></div>
            <div><dt>Projects live</dt><dd>2 on Vercel</dd></div>
          </dl>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="section alt">
      <div className="wrap">
        <SectionHead label="Skills" title="What I work with" />
        <div className="skill-grid">
          {skills.map(s => (
            <div className="skill-card" key={s.group}>
              <h3>{s.group}</h3>
              <ul>{s.items.map(i => <li key={i}>{i}</li>)}</ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Mock({ tone }) {
  return (
    <div className={`mock mock-${tone}`} aria-hidden="true">
      <div className="mock-bar"><span /><span /><span /></div>
      <div className="mock-body">
        <div className="mock-side"><i /><i /><i /><i /></div>
        <div className="mock-main">
          <div className="mock-row"><b /><b /><b /></div>
          <div className="mock-chart"><svg viewBox="0 0 120 40" preserveAspectRatio="none"><polyline points="0,32 18,26 36,29 54,17 72,21 90,9 120,12" fill="none" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" /></svg></div>
          <div className="mock-row two"><b /><b /></div>
        </div>
      </div>
    </div>
  );
}

function Projects() {
  return (
    <section id="projects" className="section">
      <div className="wrap">
        <SectionHead label="Projects" title="Things I've built and shipped" />
        <div className="project-list">
          {projects.map((p, i) => (
            <article className={`project ${i % 2 ? "flip" : ""}`} key={p.id}>
              <Mock tone={p.tone} />
              <div className="project-info">
                <p className="label">{p.full}</p>
                <h3>{p.name}</h3>
                <ul className="points">{p.points.map(pt => <li key={pt}>{pt}</li>)}</ul>
                <ul className="chips">{p.stack.map(t => <li key={t}>{t}</li>)}</ul>
                <div className="project-links">
                  <a className="btn primary" href={p.live} target="_blank" rel="noopener noreferrer">Live demo <ExternalLink size={15} /></a>
                  <a className="btn" href={p.code} target="_blank" rel="noopener noreferrer"><Github size={15} /> Code</a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Education() {
  return (
    <section id="education" className="section alt">
      <div className="wrap">
        <SectionHead label="Education" title="Academic background" />
        <ol className="timeline">
          {education.map(e => (
            <li key={e.school}>
              <div className="tl-top"><h3>{e.degree}</h3><span className="score">{e.score}</span></div>
              <p>{e.school}{e.period && <> · <span className="mono">{e.period}</span></>}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Certifications() {
  return (
    <section id="certifications" className="section">
      <div className="wrap">
        <SectionHead label="Certifications" title="Training and certificates" />
        <ul className="cert-grid">
          {certifications.map(c => (
            <li className="cert-card" key={c.title}>
              <span className="cert-icon"><Award size={20} /></span>
              <div><h3>{c.title}</h3><p>{c.issuer}</p><span className="score">{c.date}</span></div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function CopyRow({ icon: Icon, label, value, href }) {
  const [done, setDone] = useState(false);
  const copy = async () => {
    try { await navigator.clipboard.writeText(value); setDone(true); setTimeout(() => setDone(false), 1800); } catch { /* clipboard blocked */ }
  };
  return (
    <div className="contact-row">
      <Icon size={18} />
      <div><small>{label}</small>{href ? <a href={href}>{value}</a> : <span>{value}</span>}</div>
      <button className="icon-btn" onClick={copy} aria-label={`Copy ${label}`}>{done ? <Check size={16} /> : <Copy size={16} />}</button>
    </div>
  );
}

function Contact() {
  return (
    <section id="contact" className="section alt">
      <div className="wrap contact-grid">
        <div>
          <SectionHead label="Contact" title="Let's work together." />
          <p className="contact-lede">I'm looking for a frontend developer role where I can build with React and learn from a team. Email is the fastest way to reach me.</p>
          <div className="hero-cta">
            <a className="btn primary" href={`mailto:${profile.email}`}><Mail size={16} /> Email me</a>
            <a className="btn" href={profile.resume} target="_blank" rel="noopener noreferrer"><Download size={16} /> Download resume</a>
          </div>
        </div>
        <div className="contact-card">
          <CopyRow icon={Mail} label="Email" value={profile.email} href={`mailto:${profile.email}`} />
          <CopyRow icon={Phone} label="Phone" value={profile.phone} href={`tel:${profile.phone.replace(/\s/g, "")}`} />
          <CopyRow icon={Linkedin} label="LinkedIn" value="linkedin.com/in/jaya-chandra-1596892b0" href={profile.linkedin} />
          <CopyRow icon={Github} label="GitHub" value="github.com/jayachandra7569" href={profile.github} />
        </div>
      </div>
    </section>
  );
}

export default function App() {
  const active = useActiveSection();
  return (
    <>
      <Header active={active} />
      <main>
        <Hero /><About /><Skills /><Projects /><Education /><Certifications /><Contact />
      </main>
      <footer className="footer"><div className="wrap"><span>© {new Date().getFullYear()} {profile.name}</span><span className="mono">Built with React + Vite</span></div></footer>
    </>
  );
}