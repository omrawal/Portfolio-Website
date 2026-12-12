# AGENT Instructions: React Portfolio Website

Build a **dual-theme React portfolio** (Minimal ↔ Terminal) from the reference `portfolio-combined.html`. All config lives in `.env` — zero hardcoded URLs.

---

## 1. Project Setup

```bash
# Scaffold
npm create vite@latest portfolio -- --template react-ts
cd portfolio
npm i
npm i -D tailwindcss postcss autoprefixer @tailwindcss/vite
npx tailwindcss init -p
```

**Tailwind v4 (Vite plugin) config** — `vite.config.ts`:
```ts
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
})
```

**CSS entry** — `src/index.css`:
```css
@import "tailwindcss";
@plugin "@tailwindcss/typography";

@theme {
  /* Minimal theme tokens */
  --color-min-bg: #ffffff;
  --color-min-fg: #0f172a;
  --color-min-muted: #64748b;
  --color-min-accent: #2563eb;
  --color-min-border: #e2e8f0;
  --color-min-card: #f8fafc;

  /* Terminal theme tokens */
  --color-term-bg: #0d1117;
  --color-term-fg: #e6edf3;
  --color-term-muted: #8b949e;
  --color-term-accent: #58a6ff;
  --color-term-border: #30363d;
  --color-term-card: #161b22;
  --color-term-green: #3fb950;
  --color-term-amber: #d29922;

  /* Fonts */
  --font-sans: "Inter", ui-sans-serif, system-ui;
  --font-mono: "JetBrains Mono", ui-monospace, monospace;
}

@layer base {
  :root { color-scheme: light dark; }
  * { @apply border-min-border; }
  .dark * { @apply border-term-border; }
  html { @apply scroll-smooth; }
  body { @apply antialiased transition-colors duration-300; }
}
```

**Font import** — `src/App.tsx` (top):
```tsx
import "@fontsource/inter/400.css";
import "@fontsource/inter/600.css";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/600.css";
```
```bash
npm i @fontsource/inter @fontsource/jetbrains-mono
```

---

## 2. Environment Variables

Create `.env` (commit `.env.example` instead):
```env
# .env.example — copy to .env and fill
VITE_RESUME_URL=https://drive.google.com/file/d/1OmRawalResume/view
VITE_SUBDOMAIN_1_NAME=RAG Playground
VITE_SUBDOMAIN_1_URL=https://rag.omrawal.dev
VITE_SUBDOMAIN_1_DESC=Interactive RAG pipeline builder with live vector search
VITE_SUBDOMAIN_2_NAME=LLM Eval Dashboard
VITE_SUBDOMAIN_2_URL=https://eval.omrawal.dev
VITE_SUBDOMAIN_2_DESC=Model comparison, latency & cost tracking
VITE_SUBDOMAIN_3_NAME=Agent Observatory
VITE_SUBDOMAIN_3_URL=https://agents.omrawal.dev
VITE_SUBDOMAIN_3_DESC=Multi-agent workflow visualization & debugging
VITE_SUBDOMAIN_4_NAME=Prompt Lab
VITE_SUBDOMAIN_4_URL=https://prompts.omrawal.dev
VITE_SUBDOMAIN_4_DESC=Prompt versioning, A/B testing, guardrails
```

**Type-safe env** — `src/env.ts`:
```ts
interface Env {
  VITE_RESUME_URL: string;
  VITE_SUBDOMAIN_1_NAME: string;
  VITE_SUBDOMAIN_1_URL: string;
  VITE_SUBDOMAIN_1_DESC: string;
  VITE_SUBDOMAIN_2_NAME: string;
  VITE_SUBDOMAIN_2_URL: string;
  VITE_SUBDOMAIN_2_DESC: string;
  VITE_SUBDOMAIN_3_NAME: string;
  VITE_SUBDOMAIN_3_URL: string;
  VITE_SUBDOMAIN_3_DESC: string;
  VITE_SUBDOMAIN_4_NAME: string;
  VITE_SUBDOMAIN_4_URL: string;
  VITE_SUBDOMAIN_4_DESC: string;
}

declare const importMetaEnv: Env;
export const env = importMetaEnv as Env;

export const subdomains = [
  { name: env.VITE_SUBDOMAIN_1_NAME, url: env.VITE_SUBDOMAIN_1_URL, desc: env.VITE_SUBDOMAIN_1_DESC },
  { name: env.VITE_SUBDOMAIN_2_NAME, url: env.VITE_SUBDOMAIN_2_URL, desc: env.VITE_SUBDOMAIN_2_DESC },
  { name: env.VITE_SUBDOMAIN_3_NAME, url: env.VITE_SUBDOMAIN_3_URL, desc: env.VITE_SUBDOMAIN_3_DESC },
  { name: env.VITE_SUBDOMAIN_4_NAME, url: env.VITE_SUBDOMAIN_4_URL, desc: env.VITE_SUBDOMAIN_4_DESC },
] as const;

export const RESUME_URL = env.VITE_RESUME_URL;
```

---

## 3. Shared Data Layer

`src/data/portfolio.ts` — **single source of truth**:
```ts
export const EXPERIENCE = [
  {
    role: "Senior ML Engineer",
    company: "MSCI (via Citi)",
    period: "2022 – Present",
    location: "New York, NY",
    bullets: [
      "Architected GenAI platform serving 500+ internal users — RAG pipelines, eval harnesses, agent orchestration",
      "Built production vector search (Milvus/Pinecone) cutting retrieval latency 68% at 99.9% recall",
      "Designed multi-tenant LLM gateway with cost controls, PII redaction, fallback routing",
      "Mentored 4 engineers; established code-review & observability standards",
    ],
    stack: ["Python", "TypeScript", "LangChain", "Kubernetes", "PostgreSQL", "Redis"],
  },
  {
    role: "ML Engineer",
    company: "Citi",
    period: "2020 – 2022",
    location: "New York, NY",
    bullets: [
      "Developed NLP models for trade surveillance — 94% F1 on insider-trading detection",
      "Productionized feature store (Feast) reducing feature computation 10x",
      "Led migration from batch to streaming inference (Kafka → Flink → Triton)",
    ],
    stack: ["Python", "PyTorch", "Kafka", "Flink", "Triton", "Feast"],
  },
] as const;

export const PROJECTS = [
  {
    name: "RAG Playground",
    desc: "Interactive RAG pipeline builder with live vector search, hybrid retrieval, and eval dashboard",
    tags: ["TypeScript", "React", "Milvus", "LangChain", "Vercel"],
    url: "https://rag.omrawal.dev",
    featured: true,
  },
  {
    name: "LLM Eval Dashboard",
    desc: "Side-by-side model comparison with latency, cost, quality metrics — CI/CD integrated",
    tags: ["Python", "FastAPI", "React", "ClickHouse", "Grafana"],
    url: "https://eval.omrawal.dev",
    featured: true,
  },
  {
    name: "Agent Observatory",
    desc: "Multi-agent workflow visualization: trace graphs, token budgets, failure replay",
    tags: ["TypeScript", "React Flow", "WebSocket", "PostgreSQL"],
    url: "https://agents.omrawal.dev",
    featured: false,
  },
  {
    name: "Prompt Lab",
    desc: "Prompt versioning, A/B testing, guardrails, and automated regression suite",
    tags: ["Python", "FastAPI", "React", "SQLite", "DVC"],
    url: "https://prompts.omrawal.dev",
    featured: false,
  },
] as const;

export const SKILLS = {
  "AI / ML": ["RAG", "Agent Systems", "LLM Eval", "Fine-tuning", "Vector DBs", "LangChain", "LlamaIndex"],
  "Backend": ["Python", "FastAPI", "PostgreSQL", "Redis", "Kafka", "Kubernetes", "Docker"],
  "Frontend": ["React", "TypeScript", "Tailwind", "Vite", "React Flow", "Framer Motion"],
  "Data / Infra": ["ClickHouse", "Milvus", "Pinecone", "Feast", "Flink", "Triton", "Prometheus"],
} as const;

export const PALETTE_ACTIONS = [
  { id: "about", label: "About", section: "about", icon: "user" },
  { id: "experience", label: "Experience", section: "experience", icon: "briefcase" },
  { id: "projects", label: "Projects", section: "projects", icon: "folder-code" },
  { id: "skills", label: "Skills", section: "skills", icon: "cpu" },
  { id: "contact", label: "Contact", section: "contact", icon: "mail" },
  { id: "resume", label: "Download Resume", action: "resume", icon: "download" },
  { id: "github", label: "GitHub", action: "github", icon: "github" },
  { id: "linkedin", label: "LinkedIn", action: "linkedin", icon: "linkedin" },
  { id: "twitter", label: "Twitter", action: "twitter", icon: "twitter" },
] as const;

export const SOCIAL = {
  github: "https://github.com/omrawal",
  linkedin: "https://linkedin.com/in/omrawal",
  twitter: "https://twitter.com/omrawal",
  email: "mailto:om@omrawal.dev",
} as const;
```

---

## 4. Theme System

`src/context/ThemeContext.tsx`:
```tsx
import { createContext, useContext, useEffect, useState, ReactNode } from "react";

type Theme = "minimal" | "terminal";

interface ThemeContextValue {
  theme: Theme;
  toggleTheme: () => void;
  setTheme: (t: Theme) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>(() => {
    if (typeof window !== "undefined") {
      return (localStorage.getItem("theme") as Theme) ||
        (window.matchMedia("(prefers-color-scheme: dark)").matches ? "terminal" : "minimal");
    }
    return "minimal";
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => setTheme(t => t === "minimal" ? "terminal" : "minimal");

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within ThemeProvider");
  return ctx;
}
```

**Wrap in `main.tsx`**:
```tsx
import { ThemeProvider } from "./context/ThemeContext";
<ThemeProvider><App /></ThemeProvider>
```

---

## 5. Component Architecture

```
src/
├── components/
│   ├── ui/                    # Primitive reusable
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── Badge.tsx
│   │   ├── Section.tsx
│   │   └── Container.tsx
│   ├── layout/
│   │   ├── Header.tsx         # Theme toggle + palette trigger
│   │   └── Footer.tsx
│   ├── minimal/               # Minimal theme only
│   │   ├── Hero.tsx
│   │   ├── ExperienceScrubber.tsx
│   │   ├── ProjectCards.tsx
│   │   ├── SkillsGrid.tsx
│   │   └── ContactGrid.tsx
│   ├── terminal/              # Terminal theme only
│   │   ├── Titlebar.tsx
│   │   ├── TabBar.tsx
│   │   ├── AboutPanel.tsx
│   │   ├── ExperienceTimeline.tsx
│   │   ├── SubdomainsPanel.tsx
│   │   ├── SkillsPanel.tsx
│   │   └── ContactPanel.tsx
│   ├── shared/
│   │   ├── CommandPalette.tsx # Works in both themes
│   │   └── ThemeToggle.tsx
│   └── icons/                 # Lucide or inline SVG
├── hooks/
│   ├── useCommandPalette.ts
│   ├── useKeyboardShortcuts.ts
│   └── useReducedMotion.ts
├── data/
│   └── portfolio.ts
├── env.ts
├── context/
│   └── ThemeContext.tsx
├── App.tsx
└── main.tsx
```

---

## 6. Key Component Specs

### 6.1 Header (both themes)
```tsx
// src/components/layout/Header.tsx
export function Header() {
  const { theme, toggleTheme } = useTheme();
  const [paletteOpen, setPaletteOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-40 px-4 py-3">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <span className="font-mono text-sm font-medium">
          {theme === "minimal" ? "OM RAWAL" : "om@portfolio:~$"}
        </span>
        <div className="flex items-center gap-2">
          <ThemeToggle onClick={toggleTheme} />
          <button
            className="px-3 py-1.5 text-sm font-mono rounded border hover:bg-accent/10 transition"
            onClick={() => setPaletteOpen(true)}
            aria-label="Command palette"
          >
            ⌘K
          </button>
        </div>
      </div>
      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
    </header>
  );
}
```

### 6.2 ThemeToggle
```tsx
// src/components/shared/ThemeToggle.tsx
export function ThemeToggle({ onClick }: { onClick: () => void }) {
  const { theme } = useTheme();
  return (
    <button
      onClick={onClick}
      className="relative w-12 h-6 rounded-full border transition-all duration-300 flex items-center p-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
      aria-label={`Switch to ${theme === "minimal" ? "terminal" : "minimal"} theme`}
      title="Press T to toggle"
    >
      <span
        className={`w-5 h-5 rounded-full transition-transform duration-300 ${
          theme === "minimal" ? "bg-accent translate-x-5" : "bg-term-green translate-x-0"
        }`}
      />
    </button>
  );
}
```

### 6.3 CommandPalette (shared)
```tsx
// src/components/shared/CommandPalette.tsx
interface Action {
  id: string; label: string; section?: string; action?: string; icon: string;
}

export function CommandPalette({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(0);
  const { theme } = useTheme();
  const { PALETTE_ACTIONS, RESUME_URL, SOCIAL } = await import("../data/portfolio");

  const filtered = useMemo(() =>
    PALETTE_ACTIONS.filter(a =>
      a.label.toLowerCase().includes(query.toLowerCase())
    ), [query]);

  const handleKey = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") onClose();
    if (e.key === "ArrowDown") setSelected(s => Math.min(s + 1, filtered.length - 1));
    if (e.key === "ArrowUp") setSelected(s => Math.max(s - 1, 0));
    if (e.key === "Enter") execute(filtered[selected]);
  };

  const execute = (action: Action) => {
    if (action.section) { scrollToSection(action.section); onClose(); }
    if (action.action === "resume") window.open(RESUME_URL, "_blank");
    if (action.action === "github") window.open(SOCIAL.github, "_blank");
    if (action.action === "linkedin") window.open(SOCIAL.linkedin, "_blank");
    if (action.action === "twitter") window.open(SOCIAL.twitter, "_blank");
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4" onClick={onClose}>
      <div className="w-full max-w-md bg-card border shadow-xl rounded-xl overflow-hidden" onClick={e => e.stopPropagation()}>
        <div className="flex items-center gap-2 px-4 py-3 border-b">
          <kbd className="px-2 py-0.5 text-xs bg-muted/20 rounded">⌘K</kbd>
          <input
            ref={el => el?.focus()}
            value={query}
            onChange={e => { setQuery(e.target.value); setSelected(0); }}
            placeholder="Search..."
            className="flex-1 bg-transparent outline-none text-sm font-mono"
            onKeyDown={handleKey}
          />
        </div>
        <ul className="max-h-60 overflow-auto" role="listbox">
          {filtered.map((a, i) => (
            <li
              key={a.id}
              className={`px-4 py-2.5 flex items-center gap-3 text-sm cursor-pointer ${
                i === selected ? "bg-accent/10" : "hover:bg-muted/5"
              }`}
              role="option"
              aria-selected={i === selected}
              onClick={() => execute(a)}
            >
              <span className="text-muted w-5">{iconMap[a.icon]}</span>
              <span>{a.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
```

### 6.4 Minimal Components (examples)

**Hero** — `src/components/minimal/Hero.tsx`:
```tsx
export function Hero() {
  return (
    <section id="about" className="min-h-[90vh] flex items-center px-4 pt-16">
      <div className="max-w-4xl mx-auto text-center">
        <p className="text-sm font-mono text-muted mb-4 tracking-wider uppercase">Senior ML Engineer</p>
        <h1 className="text-5xl md:text-7xl font-semibold tracking-tight leading-tight mb-6">
          Building production <span className="text-accent">GenAI systems</span> at scale
        </h1>
        <p className="text-lg md:text-xl text-muted max-w-2xl mx-auto mb-10 leading-relaxed">
          4+ years shipping RAG pipelines, agent orchestration, and LLM eval infrastructure at Citi & MSCI.
          Four live subdomains. Open-source contributor. Always learning.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <a href={RESUME_URL} target="_blank" rel="noopener"
            className="px-6 py-3 bg-accent text-white rounded-lg font-medium hover:bg-accent/90 transition">
            Download Resume
          </a>
          <a href={SOCIAL.github} target="_blank" rel="noopener"
            className="px-6 py-3 border rounded-lg font-medium hover:bg-muted/50 transition">
            GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
```

**ExperienceScrubber** — horizontal scroll cards:
```tsx
export function ExperienceScrubber() {
  return (
    <section id="experience" className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <header className="mb-12"><h2 className="text-3xl font-semibold">Experience</h2></header>
        <div className="flex gap-6 overflow-x-auto pb-8 snap-x" role="list">
          {EXPERIENCE.map((exp, i) => (
            <article key={i} className="min-w-[320px] max-w-[380px] flex-shrink-0 snap-start card p-6" role="listitem">
              <div className="text-sm font-mono text-muted mb-2">{exp.period}</div>
              <h3 className="text-xl font-semibold mb-1">{exp.role}</h3>
              <p className="text-muted mb-4">{exp.company} · {exp.location}</p>
              <ul className="space-y-3 mb-6" role="list">
                {exp.bullets.map((b, j) => (
                  <li key={j} className="flex gap-3 text-sm leading-relaxed">
                    <span className="text-accent shrink-0 mt-0.5">▸</span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-2" role="list">
                {exp.stack.map((s, k) => (
                  <span key={k} className="badge px-2.5 py-0.5 text-xs">{s}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
```

### 6.5 Terminal Components (examples)

**TabBar** — `src/components/terminal/TabBar.tsx`:
```tsx
const TABS = [
  { id: "about", label: "about.md", icon: "file-text" },
  { id: "experience", label: "experience.log", icon: "git-branch" },
  { id: "subdomains", label: "subdomains/", icon: "server" },
  { id: "skills", label: "skills.json", icon: "cpu" },
  { id: "contact", label: "contact.yml", icon: "mail" },
] as const;

export function TabBar({ active, onChange }: { active: string; onChange: (id: string) => void }) {
  return (
    <div className="flex border-b px-2" role="tablist">
      {TABS.map(t => (
        <button
          key={t.id}
          role="tab"
          aria-selected={active === t.id}
          onClick={() => onChange(t.id)}
          className={`px-3 py-1.5 text-sm font-mono border-b-2 transition ${
            active === t.id
              ? "border-term-green text-term-fg"
              : "border-transparent text-term-muted hover:text-term-fg"
          }`}
        >
          {t.label}
        </button>
      ))}
    </div>
  );
}
```

**ExperienceTimeline** — vertical timeline:
```tsx
export function ExperienceTimeline() {
  return (
    <div className="p-6 space-y-8" role="list">
      {EXPERIENCE.map((exp, i) => (
        <article key={i} className="relative pl-6 border-l border-term-border" role="listitem">
          <div className="absolute left-[-6px] top-1 w-3 h-3 rounded-full bg-term-green border-2 border-term-bg" />
          <div className="text-xs font-mono text-term-green mb-1">{exp.period}</div>
          <h4 className="text-lg font-semibold mb-0.5">{exp.role}</h4>
          <p className="text-term-muted text-sm mb-4">{exp.company} · {exp.location}</p>
          <ul className="space-y-2 text-sm" role="list">
            {exp.bullets.map((b, j) => (
              <li key={j} className="flex gap-2 leading-relaxed">
                <span className="text-term-green shrink-0">▸</span>
                <span>{b}</span>
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-2 mt-4" role="list">
            {exp.stack.map((s, k) => (
              <span key={k} className="badge px-2 py-0.5 text-xs border">{s}</span>
            ))}
          </div>
        </article>
      ))}
    </div>
  );
}
```

---

## 7. App Composition

`src/App.tsx`:
```tsx
import { useTheme } from "./context/ThemeContext";
import { Header } from "./components/layout/Header";
import { Footer } from "./components/layout/Footer";
import { Hero, ExperienceScrubber, ProjectCards, SkillsGrid, ContactGrid } from "./components/minimal";
import { Titlebar, TabBar, AboutPanel, ExperienceTimeline, SubdomainsPanel, SkillsPanel, ContactPanel } from "./components/terminal";
import { useState } from "react";

function MinimalView() {
  return (
    <div className="min-h-screen pt-16">
      <Header />
      <main>
        <Hero />
        <ExperienceScrubber />
        <ProjectCards />
        <SkillsGrid />
        <ContactGrid />
      </main>
      <Footer />
    </div>
  );
}

function TerminalView() {
  const [activeTab, setActiveTab] = useState("about");
  const panels = {
    about: <AboutPanel />,
    experience: <ExperienceTimeline />,
    subdomains: <SubdomainsPanel />,
    skills: <SkillsPanel />,
    contact: <ContactPanel />,
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Titlebar />
      <TabBar active={activeTab} onChange={setActiveTab} />
      <main className="flex-1 overflow-auto p-4 font-mono text-sm">
        {panels[activeTab as keyof typeof panels]}
      </main>
    </div>
  );
}

export function App() {
  const { theme } = useTheme();
  return (
    <div className="min-h-screen bg-bg text-fg transition-colors duration-300">
      {theme === "minimal" ? <MinimalView /> : <TerminalView />}
    </div>
  );
}
```

---

## 8. Keyboard Shortcuts Hook

`src/hooks/useKeyboardShortcuts.ts`:
```tsx
import { useEffect } from "react";

export function useKeyboardShortcuts(
  onPalette: () => void,
  onThemeToggle: () => void
) {
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault(); onPalette();
      }
      if (e.key.toLowerCase() === "t" && !e.metaKey && !e.ctrlKey && !e.altKey) {
        const target = e.target as HTMLElement;
        if (!target.matches("input, textarea, [contenteditable]")) {
          e.preventDefault(); onThemeToggle();
        }
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onPalette, onThemeToggle]);
}
```

Use in `Header`:
```tsx
const { toggleTheme } = useTheme();
const [paletteOpen, setPaletteOpen] = useState(false);
useKeyboardShortcuts(() => setPaletteOpen(true), toggleTheme);
```

---

## 9. Build & Deploy

**Vercel** (recommended):
```bash
npm i -g vercel
vercel --prod
```
Add env vars in Vercel dashboard → Settings → Environment Variables.

**Netlify**:
```bash
npm run build
netlify deploy --prod --dir=dist
```

**Docker** (optional):
```dockerfile
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=builder /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
```

---

## 10. Acceptance Checklist

- [ ] `npm run dev` starts without errors
- [ ] Theme toggle (button + `T` key) switches Minimal ↔ Terminal
- [ ] `⌘K` / `Ctrl+K` opens Command Palette in both themes
- [ ] Palette: fuzzy search, ↑↓/Enter/Esc, click, overlay-close all work
- [ ] Resume button/link opens `VITE_RESUME_URL` in new tab
- [ ] All 4 subdomains render from `VITE_SUBDOMAIN_*` vars
- [ ] Experience, Projects, Skills data renders identically in both themes
- [ ] Dark/Light auto-detect + manual toggle persists in `localStorage`
- [ ] Mobile: single-column, touch targets ≥44px, no horizontal scroll
- [ ] `npm run build` passes TypeScript + ESLint
- [ ] Lighthouse: Performance ≥90, Accessibility ≥95, Best Practices ≥90
- [ ] Deployed URL works with env vars configured

---

## 11. File Tree (Final)

```
portfolio/
├── .env.example
├── .gitignore
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── public/
│   └── favicon.svg
├── src/
│   ├── main.tsx
│   ├── App.tsx
│   ├── index.css
│   ├── env.ts
│   ├── data/
│   │   └── portfolio.ts
│   ├── context/
│   │   └── ThemeContext.tsx
│   ├── hooks/
│   │   ├── useKeyboardShortcuts.ts
│   │   ├── useCommandPalette.ts
│   │   └── useReducedMotion.ts
│   ├── components/
│   │   ├── ui/
│   │   │   ├── Button.tsx
│   │   │   ├── Card.tsx
│   │   │   ├── Badge.tsx
│   │   │   ├── Section.tsx
│   │   │   └── Container.tsx
│   │   ├── layout/
│   │   │   ├── Header.tsx
│   │   │   └── Footer.tsx
│   │   ├── minimal/
│   │   │   ├── Hero.tsx
│   │   │   ├── ExperienceScrubber.tsx
│   │   │   ├── ProjectCards.tsx
│   │   │   ├── SkillsGrid.tsx
│   │   │   └── ContactGrid.tsx
│   │   ├── terminal/
│   │   │   ├── Titlebar.tsx
│   │   │   ├── TabBar.tsx
│   │   │   ├── AboutPanel.tsx
│   │   │   ├── ExperienceTimeline.tsx
│   │   │   ├── SubdomainsPanel.tsx
│   │   │   ├── SkillsPanel.tsx
│   │   │   └── ContactPanel.tsx
│   │   └── shared/
│   │       ├── CommandPalette.tsx
│   │       └── ThemeToggle.tsx
│   └── icons/ (or use lucide-react)
```

---

**Start command for the agent:**
```bash
cd /home/om-rawal/Downloads && mkdir -p portfolio && cd portfolio && npm create vite@latest . -- --template react-ts --force
```
Then follow this AGENT.md step by step.