import { useState } from 'react'
import { Mail, Code2, Download, ExternalLink, Phone } from 'lucide-react'
import '@fontsource/inter/400.css'
import '@fontsource/inter/600.css'
import '@fontsource/jetbrains-mono/400.css'
import '@fontsource/jetbrains-mono/600.css'
import { useTheme } from './context/ThemeContext'
import { ThemeToggle } from './components/shared/ThemeToggle'
import { CommandPalette } from './components/shared/CommandPalette'
import { useKeyboardShortcuts } from './hooks/useKeyboardShortcuts'
import { EDUCATION, EXPERIENCE, PROJECTS, SKILLS, SOCIAL } from './data/portfolio'

function AppShell() {
  const [paletteOpen, setPaletteOpen] = useState(false)
  const { theme, toggleTheme } = useTheme()
  useKeyboardShortcuts(() => setPaletteOpen(true), toggleTheme)

  return (
    <>
      {theme === 'minimal' ? (
        <div className="minimal-only">
          <ThemeToggle />
          <PaletteButton open={() => setPaletteOpen(true)} />
          <MinimalView />
        </div>
      ) : (
        <div className="terminal-only">
          <ThemeToggle />
          <PaletteButton open={() => setPaletteOpen(true)} />
          <TerminalView />
        </div>
      )}
      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
    </>
  )
}

function PaletteButton({ open }: { open: () => void }) {
  return <button type="button" className="palette-trigger" onClick={open} aria-label="Open command palette"><span>⌘K</span></button>
}

function MinimalView() {
  return (
    <div className="minimal-container">
      <header className="minimal-header">
        <div className="minimal-header-top">
          <h1 className="minimal-name">Om <span>Rawal</span></h1>
          <div className="minimal-header-actions">
            <a href="#contact" className="minimal-btn minimal-btn-primary"><Mail size={18} /> Contact</a>
            <a href={SOCIAL.github} target="_blank" rel="noreferrer" className="minimal-btn"><ExternalLink size={18} /> GitHub</a>
            <a href={SOCIAL.linkedin} target="_blank" rel="noreferrer" className="minimal-btn"><ExternalLink size={18} /> LinkedIn</a>
            <a href={SOCIAL.leetcode} target="_blank" rel="noreferrer" className="minimal-btn"><Code2 size={18} /> LeetCode</a>
            <a href={SOCIAL.resume} target="_blank" rel="noreferrer" className="minimal-btn minimal-btn-ghost"><Download size={18} /> Resume</a>
          </div>
        </div>
        <p className="minimal-tagline">
          Full Stack Python Developer building <strong>Generative AI</strong> &amp; cloud systems — 4 years of experience across <strong>Citi</strong> and <strong>MSCI</strong> in Mumbai. Focused on LLMs, RAG architectures, MLOps, Django, React, FastAPI, and large-scale ETL pipelines.
        </p>
      </header>
      <main>
        <ExperienceMinimal />
        <ProjectsMinimal />
        <SkillsMinimal />
        <EducationMinimal />
        <ContactMinimal />
      </main>
      <footer className="minimal-footer"><p>© 2026 Om Rawal. Built with Inter &amp; JetBrains Mono. Hosted on <code>*.omrawal.com</code> subdomain ecosystem.</p></footer>
    </div>
  )
}

function SectionHeader({ id, title, link }: { id: string; title: string; link?: string }) {
  return (
    <div className="minimal-section-header">
      <h2 id={`${id}-title`} className="minimal-section-title">{title}</h2>
      {link && <a href={`#${link}`} className="minimal-section-link">View all →</a>}
    </div>
  )
}

function ExperienceMinimal() {
  return (
    <section id="experience" className="minimal-section" aria-labelledby="experience-title">
      <SectionHeader id="experience" title="Experience" />
      <div className="minimal-experience-list">
        {EXPERIENCE.map((item) => (
          <article className="minimal-exp-card" key={item.role}>
            <div className="minimal-exp-header">
              <h3 className="minimal-exp-role">{item.role} <span className="minimal-exp-company">— {item.company}</span></h3>
              <div className="minimal-exp-meta"><time className="minimal-exp-date">{item.period}</time><span className="minimal-exp-location">{item.location}</span></div>
            </div>
            <ul className="minimal-exp-bullets">{item.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>
          </article>
        ))}
      </div>
    </section>
  )
}

function ProjectsMinimal() {
  return (
    <section id="projects" className="minimal-section" aria-labelledby="projects-title">
      <SectionHeader id="projects" title="Hosted Subdomains" link="projects" />
      <div className="minimal-projects-grid">
        {PROJECTS.map((project) => (
          <a className="minimal-project-card" href={project.url} target="_blank" rel="noreferrer" key={project.name}>
            <div className="minimal-project-header"><h3 className="minimal-project-title">{project.name}</h3><span className="minimal-project-url">↗</span></div>
            <p className="minimal-project-stack">{project.stack}</p>{project.desc && <p className="minimal-project-desc">{project.desc}</p>}
            <div className="minimal-project-tags">{project.tags.map((tag) => <span className="minimal-tag" key={tag}>{tag}</span>)}</div>
          </a>
        ))}
      </div>
    </section>
  )
}

function SkillsMinimal() {
  return (
    <section id="skills" className="minimal-section" aria-labelledby="skills-title">
      <SectionHeader id="skills" title="Tech Stack" />
      <div className="minimal-skills-grid">
        {Object.entries(SKILLS).map(([category, skills]) => (
          <article className="minimal-skill-category" key={category}>
            <h3 className="minimal-skill-category-title">{category}</h3>
            <div className="minimal-skill-tags">{skills.map((skill) => <span className="minimal-skill-tag" key={skill}>{skill}</span>)}</div>
          </article>
        ))}
      </div>
    </section>
  )
}

function EducationMinimal() {
  return (
    <section id="education" className="minimal-section" aria-labelledby="education-title">
      <SectionHeader id="education" title="Education & Recognition" />
      <div className="minimal-education-grid">
        {EDUCATION.map((item) => (
          <article className="minimal-edu-card" key={item.title}><h3 className="minimal-edu-title">{item.title}</h3><p className="minimal-edu-subtitle">{item.subtitle}</p><p className="minimal-edu-detail">{item.detail}</p></article>
        ))}
      </div>
    </section>
  )
}

function ContactMinimal() {
  const contacts = [
    { label: 'Email', value: 'omrawal2801@gmail.com', href: SOCIAL.email, icon: <Mail size={20} /> },
    { label: 'Phone', value: '+91 7021531050', href: SOCIAL.phone, icon: <Phone size={20} /> },
    { label: 'GitHub', value: 'github.com/omrawal', href: SOCIAL.github, icon: <ExternalLink size={20} /> },
    { label: 'LinkedIn', value: 'linkedin.com/in/om-rawal', href: SOCIAL.linkedin, icon: <ExternalLink size={20} /> },
    { label: 'LeetCode', value: 'leetcode.com/Om_Rawal', href: SOCIAL.leetcode, icon: <Code2 size={20} /> },
    { label: 'Resume', value: 'View / Download PDF', href: SOCIAL.resume, icon: <Download size={20} /> },
  ]
  return (
    <section id="contact" className="minimal-section" aria-labelledby="contact-title">
      <SectionHeader id="contact" title="Contact" />
      <div className="minimal-contact-grid">
        {contacts.map((contact) => (
          <a className="minimal-contact-item" href={contact.href} target={contact.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" key={contact.label}>
            <span className="minimal-contact-icon">{contact.icon}</span>
            <div className="minimal-contact-info"><span className="minimal-contact-label">{contact.label}</span><span className="minimal-contact-value">{contact.value}</span></div>
          </a>
        ))}
      </div>
    </section>
  )
}

const TABS = [
  { id: 'about', label: 'about.md' }, { id: 'experience', label: 'experience.log' },
  { id: 'subdomains', label: 'subdomains/' }, { id: 'skills', label: 'skills.json' }, { id: 'contact', label: 'contact.yml' },
] as const

function TerminalView() {
  const [active, setActive] = useState<(typeof TABS)[number]['id']>('about')
  return (
    <div className="terminal-app">
      <Titlebar />
      <div className="terminal-header">
        <div className="terminal-tabs" role="tablist">
          {TABS.map((tab) => <button key={tab.id} type="button" role="tab" aria-selected={active === tab.id} className={`terminal-tab ${active === tab.id ? 'active' : ''}`} onClick={() => setActive(tab.id)}>{tab.label}</button>)}
        </div>
      </div>
      <div className="terminal-window"><div className="terminal-panel active" role="tabpanel">
        {active === 'about' && <AboutTerminal />}{active === 'experience' && <ExperienceTerminal />}
        {active === 'subdomains' && <SubdomainsTerminal />}{active === 'skills' && <SkillsTerminal />}{active === 'contact' && <ContactTerminal />}
      </div></div>
      <footer className="terminal-footer">© 2026 Om Rawal · <a href={SOCIAL.github} target="_blank" rel="noreferrer">github.com/omrawal</a></footer>
    </div>
  )
}

function Titlebar() {
  return (
    <div className="terminal-titlebar">
      <div className="terminal-traffic-lights"><span className="terminal-traffic red" /><span className="terminal-traffic yellow" /><span className="terminal-traffic green" /></div>
      <div className="terminal-titlebar-path">om@portfolio: ~/portfolio</div>
      <div className="terminal-titlebar-status"><span className="terminal-status-dot" /> available</div>
    </div>
  )
}

function Prompt({ command }: { command: string }) {
  return <div className="terminal-prompt-line"><span className="terminal-prompt">om<span className="terminal-prompt-path">@portfolio</span><span className="terminal-prompt-symbol">:$</span></span><span>{command}</span></div>
}

function AboutTerminal() {
  return (
    <div className="terminal-hero">
      <Prompt command="cat about.md" /><h1 className="terminal-hero-name">Om <span className="highlight">Rawal</span></h1>
      <p className="terminal-hero-tagline">Full Stack Python Developer building <strong>Generative AI</strong> &amp; cloud systems — 4 years across <strong>Citi</strong> and <strong>MSCI</strong>.</p>
      <div className="terminal-hero-meta"><span className="terminal-meta-item"><span className="terminal-meta-label">role:</span><span className="terminal-meta-value">full-stack-python-genai</span></span><span className="terminal-meta-item"><span className="terminal-meta-label">location:</span><span className="terminal-meta-value">Mumbai, India</span></span><a href={SOCIAL.resume} target="_blank" rel="noreferrer" className="terminal-quick-cmd">view resume</a></div>
    </div>
  )
}

function ExperienceTerminal() {
  return <div><Prompt command="git log --experience" /><div className="terminal-timeline">
    {EXPERIENCE.map((item) => (
      <article className="terminal-timeline-item" key={item.role}><div className="terminal-timeline-header"><h3 className="terminal-timeline-role">{item.role} <span className="terminal-timeline-company">— {item.company}</span></h3><div className="terminal-timeline-meta"><span className="terminal-timeline-date">{item.period}</span><span className="terminal-timeline-location">{item.location}</span></div></div><ul className="terminal-timeline-bullets">{item.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul></article>
    ))}
  </div></div>
}

function SubdomainsTerminal() {
  return <div><Prompt command="ls -la ./subdomains" /><div className="terminal-card-grid">
    {PROJECTS.map((project, projectIndex) => (
      <a className="terminal-card" href={project.url} target="_blank" rel="noreferrer" key={project.name}><div className="terminal-card-header"><h3 className="terminal-card-title">{project.name}</h3><span className="terminal-card-url">↗ online</span></div><p className="terminal-card-stack">{project.stack}</p>{project.desc && <p className="terminal-card-desc">{project.desc}</p>}<div className="terminal-card-tags">{project.tags.map((tag, index) => <span className={`terminal-tag ${projectIndex === 0 && index === 1 ? 'green' : projectIndex === 1 && index === 2 ? 'purple' : ''}`} key={tag}>{tag}</span>)}</div></a>
    ))}
  </div></div>
}

function SkillsTerminal() {
  return <div><Prompt command="cat skills.json" /><div className="terminal-skills-grid">
    {Object.entries(SKILLS).map(([category, skills]) => <article className="terminal-skill-card" key={category}><h3 className="terminal-skill-card-title">{category}</h3><div className="terminal-skill-tags">{skills.map((skill) => <span className="terminal-skill-tag" key={skill}>{skill}</span>)}</div></article>)}
  </div></div>
}

function ContactTerminal() {
  const contacts = [['email', 'omrawal2801@gmail.com', SOCIAL.email], ['phone', '+91 7021531050', SOCIAL.phone], ['github', 'github.com/omrawal', SOCIAL.github], ['linkedin', 'linkedin.com/in/om-rawal', SOCIAL.linkedin], ['leetcode', 'leetcode.com/Om_Rawal', SOCIAL.leetcode]]
  return <div><Prompt command="cat contact.yml" /><div className="minimal-contact-grid">
    {contacts.map(([label, value, href]) => <a className="minimal-contact-item" href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" key={label}><span className="minimal-contact-icon">{label === 'email' ? <Mail size={20} /> : label === 'phone' ? <Phone size={20} /> : <ExternalLink size={20} />}</span><div className="minimal-contact-info"><span className="minimal-contact-label">{label}</span><span className="minimal-contact-value">{value}</span></div></a>)}
  </div></div>
}

export default function App() {
  return <AppShell />
}
