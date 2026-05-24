'use client'

import { useEffect, useState } from 'react'

// ── NAV LINKS ─────────────────────────────────────────────────────
const NAV_LINKS = [
  { label: 'About',        href: '#about' },
  { label: 'Projects',     href: '#projects' },
  { label: 'Skills',       href: '#skills' },
  { label: 'Architecture', href: '#architecture' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Contact',      href: '#contact' },
]

// ── METRICS ───────────────────────────────────────────────────────
const METRICS = [
  { value: '10+',  label: 'AI Agents Built' },
  { value: '400+', label: 'DSA Problems' },
  { value: '98.8', label: 'JEE Percentile' },
  { value: '3',    label: 'Major AI Systems' },
]

// ── PROJECTS ──────────────────────────────────────────────────────
const PROJECTS = [
  {
    id: 'amasep',
    title: 'AMASEP',
    subtitle: 'Autonomous Multi-Agent Software Engineering Platform',
    description:
      '10 specialized AI agents collaborating in a LangGraph state machine to autonomously design, build, review, test, debug, and deploy production software — end-to-end.',
    tags: ['LangGraph', 'CrewAI', 'FastAPI', 'FAISS', 'GPT-4o', 'Docker', 'Redis', 'WebSockets'],
    accent: '#6366F1',
    highlight: 'Self-healing debug loop · 10-container Docker stack · Prometheus monitoring',
    github: 'https://github.com/abhi-shek2004/Autonomous-Multi-Agent-Software-Engineering-Platform',
    featured: true,
  },
  {
    id: 'genai',
    title: 'GenAI Platform',
    subtitle: 'Production-Grade Conversational RAG System',
    description:
      'Enterprise-grade RAG platform with FAISS vector indexing, OpenAI embeddings, semantic search, and Streamlit interface — fully containerized.',
    tags: ['RAG', 'FAISS', 'LangChain', 'Streamlit', 'Docker', 'Python'],
    accent: '#8B5CF6',
    highlight: 'Hybrid retrieval · Dense + sparse fallback · Sub-second semantic search',
    github: 'https://github.com/abhi-shek2004',
    featured: true,
  },
  {
    id: 'browser-agent',
    title: 'AI Browser Agent',
    subtitle: 'LLM-Driven Playwright Automation System',
    description:
      'Autonomous browser agent that plans multi-step web tasks via LLM function calling, executes them with Playwright, and self-heals failures through Redis-backed retry pipelines.',
    tags: ['Playwright', 'GPT-4', 'Redis', 'Async', 'Python'],
    accent: '#22D3EE',
    highlight: 'LLM-generated action sequences · Failure-aware replanning · Async orchestration',
    github: 'https://github.com/abhi-shek2004',
    featured: true,
  },
]

// ── SKILLS ────────────────────────────────────────────────────────
const SKILL_GROUPS = [
  {
    category: 'AI / ML Engineering',
    color: '#6366F1',
    skills: ['LangGraph', 'CrewAI', 'LangChain', 'OpenAI APIs', 'RAG Pipelines', 'FAISS', 'Semantic Search', 'Prompt Engineering'],
  },
  {
    category: 'Backend & Infrastructure',
    color: '#8B5CF6',
    skills: ['FastAPI', 'Python', 'Go', 'C++', 'Redis', 'Celery', 'PostgreSQL', 'MongoDB', 'Docker', 'Linux'],
  },
  {
    category: 'Frontend & Full-Stack',
    color: '#22D3EE',
    skills: ['React.js', 'Next.js', 'TypeScript', 'JavaScript', 'Node.js', 'Tailwind CSS', 'WebSockets'],
  },
  {
    category: 'Systems & Tools',
    color: '#10B981',
    skills: ['Git / GitHub', 'Prometheus', 'Grafana', 'Playwright', 'Postman', 'CI/CD', 'JWT Auth', 'RBAC'],
  },
]

// ── ACHIEVEMENTS ──────────────────────────────────────────────────
const ACHIEVEMENTS = [
  {
    icon: '🏆',
    title: 'Flipkart GRID 6.0 Semifinalist',
    desc: 'Advanced to semifinals in India\'s premier tech engineering competition',
    color: '#F59E0B',
  },
  {
    icon: '🥇',
    title: 'Hackathon Winner',
    desc: '1st place in AI-track competitive hackathon',
    color: '#6366F1',
  },
  {
    icon: '📊',
    title: 'JEE Mains 98.8 Percentile',
    desc: 'Top 1.2% nationally out of 1.2 million students',
    color: '#10B981',
  },
  {
    icon: '⚡',
    title: '400+ DSA Problems',
    desc: 'Solved across LeetCode, Codeforces, and GeeksForGeeks',
    color: '#8B5CF6',
  },
]

// ══════════════════════════════════════════════════════════════════
// COMPONENTS
// ══════════════════════════════════════════════════════════════════

function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <nav
      id="navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'nav-blur' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#hero" className="font-mono text-sm font-bold gradient-text">
          ar.systems<span className="text-brand-violet animate-pulse">_</span>
        </a>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-slate-400 hover:text-white transition-colors duration-200 font-medium"
            >
              {link.label}
            </a>
          ))}
          <a
            href="https://github.com/abhi-shek2004"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-glow text-sm py-2 px-5"
            id="nav-github-btn"
          >
            GitHub ↗
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden text-slate-400"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {menuOpen
              ? <><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></>
              : <><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></>
            }
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden nav-blur border-t border-white/5 px-6 py-4 flex flex-col gap-4">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-slate-400 hover:text-white transition-colors"
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  )
}

// ── HERO SECTION ──────────────────────────────────────────────────
function HeroSection() {
  const [typed, setTyped] = useState('')
  const fullText = 'AI Systems Engineer'

  useEffect(() => {
    let i = 0
    const timer = setInterval(() => {
      setTyped(fullText.slice(0, i + 1))
      i++
      if (i >= fullText.length) clearInterval(timer)
    }, 60)
    return () => clearInterval(timer)
  }, [])

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden grid-lines"
    >
      {/* Orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full opacity-20 blur-3xl"
        style={{ background: 'radial-gradient(circle, hsl(239,84%,67%), transparent 70%)' }} />
      <div className="absolute bottom-1/4 right-1/4 w-72 h-72 rounded-full opacity-15 blur-3xl"
        style={{ background: 'radial-gradient(circle, hsl(258,90%,66%), transparent 70%)' }} />

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        {/* Status badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-brand-primary/30 bg-brand-primary/10 text-brand-primary text-xs font-mono font-semibold mb-8 animate-fade-up">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          OPEN TO OPPORTUNITIES · SUMMER 2025
        </div>

        {/* Main heading */}
        <h1 className="section-title mb-4 animate-fade-up" style={{ animationDelay: '0.1s', opacity: 0 }}>
          <span className="text-white">Abhishek Raj</span>
        </h1>

        <div className="font-mono text-2xl md:text-3xl text-brand-primary mb-4 h-10 animate-fade-up"
          style={{ animationDelay: '0.2s', opacity: 0 }}>
          {typed}<span className="text-brand-violet animate-pulse">|</span>
        </div>

        <p className="text-lg text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed animate-fade-up"
          style={{ animationDelay: '0.3s', opacity: 0 }}>
          Building <span className="text-white font-semibold">production-grade AI systems</span> that orchestrate autonomous agents,
          power semantic search at scale, and automate complex engineering workflows.
          <br/>
          <span className="text-sm text-slate-500 mt-2 block">NIT Delhi · ECE · 2023–2027</span>
        </p>

        {/* CTA buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-16 animate-fade-up"
          style={{ animationDelay: '0.4s', opacity: 0 }}>
          <a href="#projects" className="btn-glow" id="hero-projects-btn">
            View Projects
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M7 17L17 7M17 7H7M17 7v10"/>
            </svg>
          </a>
          <a
            href="https://github.com/abhi-shek2004"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline"
            id="hero-github-btn"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0C5.37 0 0 5.373 0 12c0 5.302 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.929.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
            </svg>
            GitHub Profile
          </a>
          <a href="mailto:abhishekraj@nitdelhi.ac.in" className="btn-outline" id="hero-email-btn">
            Contact Me
          </a>
        </div>

        {/* Metrics row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 animate-fade-up"
          style={{ animationDelay: '0.5s', opacity: 0 }}>
          {METRICS.map((m) => (
            <div key={m.label} className="metric-card glass-card">
              <div className="text-3xl font-bold font-display gradient-text">{m.value}</div>
              <div className="text-xs text-slate-500 mt-1 uppercase tracking-widest">{m.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll hint */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-float text-slate-600 text-xs flex flex-col items-center gap-2">
        <span>scroll</span>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 5v14M5 12l7 7 7-7"/>
        </svg>
      </div>
    </section>
  )
}

// ── ABOUT SECTION ─────────────────────────────────────────────────
function AboutSection() {
  return (
    <section id="about" className="py-28 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="section-badge">
          <span>◈</span> ABOUT
        </div>
        <h2 className="section-title mb-6">
          I build AI systems that <span className="gradient-text">think</span>,<br/>
          not just execute.
        </h2>
        <div className="grid md:grid-cols-2 gap-8 mt-12">
          <div className="space-y-4 text-slate-400 leading-relaxed">
            <p>
              I&apos;m an <strong className="text-white">AI Systems Engineer</strong> at NIT Delhi, obsessed with
              building autonomous systems that operate at production scale. My work sits at the intersection
              of <strong className="text-white">multi-agent AI</strong>, distributed systems, and developer infrastructure.
            </p>
            <p>
              I don&apos;t build toy demos or Jupyter notebooks. I build{' '}
              <strong className="text-white">real, deployable systems</strong> — dockerized microservice architectures,
              LangGraph state machines with self-healing loops, RAG engines with FAISS at their core.
            </p>
            <p>
              When I&apos;m not building AI infrastructure, I&apos;m studying distributed systems papers,
              grinding competitive programming, or contributing to open-source AI tooling.
            </p>
          </div>

          {/* Terminal card */}
          <div className="terminal">
            <div className="terminal-bar">
              <div className="terminal-dot" style={{background:'#ef4444'}} />
              <div className="terminal-dot" style={{background:'#f59e0b'}} />
              <div className="terminal-dot" style={{background:'#10b981'}} />
              <span className="text-xs text-slate-500 ml-2 font-mono">abhishek@systems:~</span>
            </div>
            <div className="terminal-body">
              <div><span className="terminal-prompt">$ </span><span className="terminal-cmd">cat identity.yaml</span></div>
              <div className="mt-2 text-slate-400">
                <div><span className="text-brand-primary">name</span>: Abhishek Raj</div>
                <div><span className="text-brand-primary">role</span>: AI Systems Engineer</div>
                <div><span className="text-brand-primary">edu</span>: NIT Delhi · ECE · 2023–27</div>
                <div><span className="text-brand-primary">focus</span>: [autonomous-agents, RAG, distributed-systems]</div>
                <div><span className="text-brand-primary">languages</span>: [Python, Go, C++, JS, SQL]</div>
                <div><span className="text-brand-primary">currently</span>: AMASEP v2 + distributed RAG</div>
              </div>
              <div className="mt-3"><span className="terminal-prompt">$ </span><span className="terminal-cmd">_</span><span className="animate-pulse">█</span></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// ── PROJECTS SECTION ──────────────────────────────────────────────
function ProjectsSection() {
  return (
    <section id="projects" className="py-28 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="section-badge"><span>◈</span> FEATURED SYSTEMS</div>
        <h2 className="section-title mb-4">
          Production-grade AI infrastructure.<br/>
          <span className="gradient-text">Not demos. Real systems.</span>
        </h2>
        <p className="text-slate-400 mb-12 max-w-xl">
          Every project here is fully architected, dockerized, and built to production standards — not portfolio fluff.
        </p>

        <div className="space-y-6">
          {PROJECTS.map((project, i) => (
            <div key={project.id} id={`project-${project.id}`} className="project-card p-8">
              {project.featured && (
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-semibold mb-4"
                  style={{ background: `${project.accent}15`, color: project.accent, border: `1px solid ${project.accent}30` }}>
                  ◈ FEATURED
                </div>
              )}

              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                <div className="flex-1">
                  <h3 className="font-display font-bold text-2xl text-white mb-1">{project.title}</h3>
                  <p className="text-sm font-mono mb-3" style={{ color: project.accent }}>{project.subtitle}</p>
                  <p className="text-slate-400 leading-relaxed mb-4 max-w-2xl">{project.description}</p>

                  <div className="p-3 rounded-lg bg-white/[0.03] border border-white/[0.06] text-xs font-mono text-slate-500 mb-4">
                    ◆ {project.highlight}
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span key={tag} className="skill-pill">{tag}</span>
                    ))}
                  </div>
                </div>

                <div className="flex md:flex-col gap-3 md:items-end">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-glow text-sm py-2"
                    id={`project-${project.id}-github`}
                  >
                    View Code ↗
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ── SKILLS SECTION ────────────────────────────────────────────────
function SkillsSection() {
  return (
    <section id="skills" className="py-28 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="section-badge"><span>◈</span> TECH ARSENAL</div>
        <h2 className="section-title mb-12">Skills & Technologies</h2>

        <div className="grid md:grid-cols-2 gap-6">
          {SKILL_GROUPS.map((group) => (
            <div key={group.category} className="glass-card p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-3 h-3 rounded-full" style={{ background: group.color, boxShadow: `0 0 12px ${group.color}60` }} />
                <h3 className="font-semibold text-white text-sm">{group.category}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span key={skill} className="skill-pill">{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ── ARCHITECTURE SECTION ──────────────────────────────────────────
function ArchitectureSection() {
  const principles = [
    { num: '01', title: 'Systems > Scripts',    desc: 'Orchestration over glue code. Every project is architected, not assembled.' },
    { num: '02', title: 'Observability First',   desc: 'Metrics, logs, and traces from day 1. If you can\'t measure it, you can\'t improve it.' },
    { num: '03', title: 'Fail Fast, Heal Fast',  desc: 'Self-healing retry loops, circuit breakers, and automatic recovery over manual intervention.' },
    { num: '04', title: 'State Machines > Chains',desc: 'LangGraph directed graphs over simple chain-of-thought. Complex workflows need proper state management.' },
    { num: '05', title: 'RAG > Fine-Tuning',     desc: 'Retrieval-augmented generation for domain knowledge. Fine-tune only when retrieval won\'t cut it.' },
    { num: '06', title: 'Ship Production Code',  desc: 'Not Jupyter notebooks. Real dockerized microservices with proper auth, tests, and CI/CD.' },
  ]

  return (
    <section id="architecture" className="py-28 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="section-badge"><span>◈</span> ENGINEERING PHILOSOPHY</div>
        <h2 className="section-title mb-4">Architecture Principles</h2>
        <p className="text-slate-400 mb-12 max-w-xl">The engineering values that guide every system I design and build.</p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {principles.map((p) => (
            <div key={p.num} className="glass-card p-6 group">
              <div className="font-mono text-xs text-brand-primary mb-3 opacity-60">{p.num}</div>
              <h3 className="font-display font-bold text-white text-lg mb-2 group-hover:text-brand-primary transition-colors">
                {p.title}
              </h3>
              <p className="text-slate-500 text-sm leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ── ACHIEVEMENTS SECTION ──────────────────────────────────────────
function AchievementsSection() {
  return (
    <section id="achievements" className="py-28 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="section-badge"><span>◈</span> ACHIEVEMENTS</div>
        <h2 className="section-title mb-12">Results, not résumé fluff.</h2>

        <div className="grid md:grid-cols-2 gap-5">
          {ACHIEVEMENTS.map((a) => (
            <div key={a.title} className="glass-card p-6 flex gap-4">
              <div className="text-3xl">{a.icon}</div>
              <div>
                <h3 className="font-semibold text-white mb-1">{a.title}</h3>
                <p className="text-slate-400 text-sm">{a.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ── CONTACT SECTION ───────────────────────────────────────────────
function ContactSection() {
  return (
    <section id="contact" className="py-28 px-6">
      <div className="max-w-2xl mx-auto text-center">
        <div className="section-badge mx-auto" style={{ display: 'inline-flex' }}><span>◈</span> CONTACT</div>
        <h2 className="section-title mb-4">
          Let&apos;s build something<br/>
          <span className="gradient-text">real together.</span>
        </h2>
        <p className="text-slate-400 mb-10">
          Open to AI engineering internships, research collaborations, and interesting open-source projects.
          Targeting frontier AI labs and ambitious startups.
        </p>

        <div className="flex flex-wrap gap-4 justify-center">
          <a href="mailto:abhishekraj@nitdelhi.ac.in" className="btn-glow" id="contact-email-btn">
            Send Email ↗
          </a>
          <a
            href="https://github.com/abhi-shek2004"
            target="_blank" rel="noopener noreferrer"
            className="btn-outline"
            id="contact-github-btn"
          >
            GitHub Profile
          </a>
          <a
            href="https://linkedin.com/in/abhi-shek2004"
            target="_blank" rel="noopener noreferrer"
            className="btn-outline"
            id="contact-linkedin-btn"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  )
}

// ── FOOTER ────────────────────────────────────────────────────────
function Footer() {
  return (
    <footer className="border-t border-white/5 py-8 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="font-mono text-sm text-slate-600">
          © 2025 Abhishek Raj · Built with Next.js + Tailwind
        </div>
        <div className="font-mono text-xs text-slate-700">
          &quot;Build real systems. Ship production code.&quot;
        </div>
        <div className="flex gap-4">
          <a href="https://github.com/abhi-shek2004" target="_blank" rel="noopener noreferrer"
            className="text-slate-600 hover:text-white transition-colors text-sm" id="footer-github">
            GitHub
          </a>
          <a href="https://linkedin.com/in/abhi-shek2004" target="_blank" rel="noopener noreferrer"
            className="text-slate-600 hover:text-white transition-colors text-sm" id="footer-linkedin">
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  )
}

// ══════════════════════════════════════════════════════════════════
// PAGE
// ══════════════════════════════════════════════════════════════════
export default function Portfolio() {
  return (
    <main>
      <Navbar />
      <HeroSection />
      <AboutSection />
      <ProjectsSection />
      <SkillsSection />
      <ArchitectureSection />
      <AchievementsSection />
      <ContactSection />
      <Footer />
    </main>
  )
}
