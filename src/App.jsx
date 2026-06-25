import { useState, useEffect, useRef } from 'react';
import Strands from './components/Strands';
import './App.css';

/* ── data ── */
const SKILLS = [
  { category: 'Programming', items: ['Python', 'C', 'Java'] },
  { category: 'Web Technologies', items: ['HTML', 'REST API', 'React'] },
  { category: 'Databases', items: ['SQL'] },
  { category: 'AI / ML Tools', items: ['PyTorch', 'TensorFlow', 'Hugging Face', 'MATLAB'] },
];

const PROJECTS = [
  {
    title: 'AI Chatbot',
    desc: 'An intelligent chatbot capable of answering user queries and providing automated, context-aware responses using NLP techniques.',
    tags: ['Python', 'NLP', 'AI'],
  },
  {
    title: 'Restaurant Name Generator',
    desc: 'AI-powered system that generates creative, unique restaurant names based on cuisine type and thematic input.',
    tags: ['Python', 'Generative AI'],
  },
  {
    title: 'Library Management System',
    desc: 'Full-featured system to manage book records, handle issue and return operations with structured data management.',
    tags: ['Python', 'SQL', 'CRUD'],
  },
  {
    title: 'AI Voice Assistant',
    desc: 'Voice-controlled assistant capable of executing system commands and performing tasks using speech recognition.',
    tags: ['Python', 'Speech AI'],
  },
  {
    title: 'Cold Email Generator',
    desc: 'AI tool that automatically generates professional, personalized cold emails for business outreach campaigns.',
    tags: ['Python', 'GenAI', 'LLM'],
  },
];

const EXPERIENCE = [
  {
    company: 'Amazon Web Services',
    role: 'Virtual Intern',
    desc: 'Gained exposure to cloud computing fundamentals and AWS services including EC2, S3, and Lambda.',
  },
  {
    company: 'Deloitte',
    role: 'Virtual Intern',
    desc: 'Completed consulting tasks related to technology solutions and digital transformation strategies.',
  },
  {
    company: 'JP Morgan Chase',
    role: 'Virtual Intern',
    desc: 'Worked on simulated financial technology software engineering tasks and interface development.',
  },
];

const CERTIFICATIONS = [
  'Python Fundamentals & Data Science — Coursera',
  'Introduction to AI — Google',
  'Agentic AI & AI Agents — Vanderbilt University',
  'Generative AI: Prompt Engineering — IBM',
  'Generative AI: Neural Networks — IBM',
];

/* ── hook ── */
function useReveal() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold: 0.12 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

function Reveal({ children, delay = 0, className = '' }) {
  const [ref, visible] = useReveal();
  return (
    <div
      ref={ref}
      className={`rv ${visible ? 'rv--on' : ''} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

/* ── App ── */
export default function App() {
  const [navOpen, setNavOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', h);
    return () => window.removeEventListener('scroll', h);
  }, []);

  const go = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setNavOpen(false);
  };

  return (
    <div className="app">
      {/* NAV */}
      <nav className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
        <div className="nav__inner">
          <button className="nav__logo" onClick={() => go('hero')}>
            <span className="bracket">{'{'}</span>AM<span className="bracket">{'}'}</span>
          </button>
          <button className="nav__burger" onClick={() => setNavOpen(!navOpen)} aria-label="Menu">
            <span /><span /><span />
          </button>
          <div className={`nav__links ${navOpen ? 'nav__links--open' : ''}`}>
            {['about', 'skills', 'projects', 'experience', 'contact'].map(s => (
              <button key={s} onClick={() => go(s)}>{s}</button>
            ))}
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section id="hero" className="hero">
        <div className="hero__bg">
          <Strands
            colors={['#F97316', '#7C3AED', '#06B6D4']}
            count={4}
            speed={0.35}
            amplitude={1.3}
            waviness={0.7}
            thickness={0.55}
            glow={3.2}
            taper={2}
            spread={1.4}
            intensity={0.65}
            saturation={1.6}
            opacity={0.8}
            scale={1.8}
          />
        </div>
        <div className="hero__content">
          <Reveal>
            <p className="hero__label">Hello, I'm</p>
          </Reveal>
          <Reveal delay={200}>
            <h1 className="hero__name">Arup Mandal</h1>
          </Reveal>
          <Reveal delay={400}>
            <p className="hero__sub">
              B.Tech CSE (IoT) &middot; AI &amp; ML Engineer &middot; Problem Solver
            </p>
          </Reveal>
          <Reveal delay={600}>
            <div className="hero__btns">
              <button className="btn btn--fill" onClick={() => go('projects')}>View Projects</button>
              <button className="btn btn--outline" onClick={() => go('contact')}>Contact Me</button>
            </div>
          </Reveal>
        </div>
        <div className="hero__scroll" onClick={() => go('about')}>
          <div className="hero__scroll-track"><div className="hero__scroll-dot" /></div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="sec">
        <div className="sec__wrap">
          <Reveal><h2 className="sec__heading"><span className="sec__num">01.</span>About</h2></Reveal>
          <div className="about">
            <Reveal delay={100}>
              <div className="about__body">
                <p>
                  I'm a <strong>Computer Science Engineering</strong> student specializing in
                  IoT at the University of Engineering and Management, maintaining a
                  <strong>CGPA of 8.55/10</strong>. My passion lives at the intersection
                  of <strong>Artificial Intelligence</strong>, <strong>Machine Learning</strong>,
                  and software development.
                </p>
                <p>
                  I build AI-powered applications that solve real problems &mdash; from
                  intelligent chatbots and voice assistants to generative AI tools.
                  I'm driven by curiosity and a belief that technology should make lives better.
                </p>
                <p>
                  Beyond code, I enjoy cricket, competitive problem solving, and exploring
                  the latest in AI research.
                </p>
              </div>
            </Reveal>
            <Reveal delay={250}>
              <div className="about__nums">
                {[
                  ['8.55', 'CGPA'],
                  ['5+', 'Projects'],
                  ['3', 'Internships'],
                  ['5', 'Certs'],
                ].map(([n, l]) => (
                  <div key={l} className="num-card">
                    <span className="num-card__val">{n}</span>
                    <span className="num-card__lbl">{l}</span>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="sec sec--alt">
        <div className="sec__wrap">
          <Reveal><h2 className="sec__heading"><span className="sec__num">02.</span>Skills</h2></Reveal>
          <div className="skills">
            {SKILLS.map((g, i) => (
              <Reveal key={g.category} delay={i * 120}>
                <div className="sk-card">
                  <h3 className="sk-card__head">{g.category}</h3>
                  <div className="sk-card__tags">
                    {g.items.map(t => <span key={t} className="sk-tag">{t}</span>)}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="sec">
        <div className="sec__wrap">
          <Reveal><h2 className="sec__heading"><span className="sec__num">03.</span>Projects</h2></Reveal>
          <div className="proj-grid">
            {PROJECTS.map((p, i) => (
              <Reveal key={p.title} delay={i * 100}>
                <div className="proj-card">
                  <div className="proj-card__glow" />
                  <h3 className="proj-card__title">{p.title}</h3>
                  <p className="proj-card__desc">{p.desc}</p>
                  <div className="proj-card__tags">
                    {p.tags.map(t => <span key={t}>{t}</span>)}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section id="experience" className="sec sec--alt">
        <div className="sec__wrap">
          <Reveal><h2 className="sec__heading"><span className="sec__num">04.</span>Experience</h2></Reveal>
          <div className="timeline">
            {EXPERIENCE.map((e, i) => (
              <Reveal key={e.company} delay={i * 150}>
                <div className="tl">
                  <div className="tl__line" />
                  <div className="tl__dot" />
                  <div className="tl__card">
                    <span className="tl__company">{e.company}</span>
                    <span className="tl__role">{e.role}</span>
                    <p className="tl__desc">{e.desc}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={100}>
            <h3 className="sub-heading"><span className="sec__num">05.</span>Certifications</h3>
          </Reveal>
          <div className="certs">
            {CERTIFICATIONS.map((c, i) => (
              <Reveal key={c} delay={i * 80}>
                <div className="cert">
                  <span className="cert__diamond">&#9670;</span>
                  <span>{c}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="sec">
        <div className="sec__wrap">
          <Reveal><h2 className="sec__heading"><span className="sec__num">06.</span>Contact</h2></Reveal>
          <Reveal delay={150}>
            <div className="contact">
              <p className="contact__msg">
                I'm always open to new opportunities, collaborations, or just a chat
                about AI and technology. Let's connect.
              </p>
              <div className="contact__row">
                <a href="mailto:fxarupmandal05@gmail.com" className="contact__link">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
                  fxarupmandal05@gmail.com
                </a>
                <a href="https://github.com/ArupManda-l" target="_blank" rel="noreferrer" className="contact__link">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/></svg>
                  github.com/ArupManda-l
                </a>
                <a href="tel:+919123356989" className="contact__link">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                  +91 9123356989
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="foot">
        <span>Designed &amp; Built by Arup Mandal</span>
      </footer>
    </div>
  );
}
