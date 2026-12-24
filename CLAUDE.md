# Portfolio Project Guide

A professional portfolio site used in software/web development job interviews. The audience is recruiters (skim in ~30 seconds) and engineering interviewers (look for craft, judgment, real work). **Design quality is the top priority.**

## Tech stack

- React 19 + Vite (JavaScript, `.jsx`)
- Tailwind CSS v4 via `@tailwindcss/vite` (no `tailwind.config.js`; theme tokens live in `src/index.css` under `@theme`)
- No UI kit (no MUI/Chakra/shadcn defaults left unstyled). Small, purposeful dependencies only; justify each one.
- Optional, only if needed: `motion` (animation), `lucide-react` (icons)
- Commands: `npm run dev`, `npm run build`, `npm run lint`

## Design direction

- **Professional, modern, minimal, typography-led.** Hierarchy comes from type scale, weight, spacing and contrast, not decoration.
- **Dark-mode-first.** Dark is the default and the primary design target. A light theme is optional and must be designed, not auto-inverted.
- **One accent color.** Everything else is neutral (a tinted gray scale). The accent is used sparingly: links, key CTA, focus rings, small highlights.
- **No generic look:** no stock illustrations, no gradient-blob hero, no emoji icons, no "Hi, I'm X 👋", no skill-percentage bars, no lorem ipsum, no template-looking card grids with identical shadows.
- Type: one distinctive display/heading face plus one highly readable body face, optionally a mono for metadata (dates, stack tags). Self-host or load via Google Fonts with `display=swap`.
- Layout: generous whitespace, a constrained reading width (~65ch for prose, ~1100px max container), consistent spacing scale, strong left alignment.
- Motion: subtle and fast (150-300ms). Reveal-on-scroll and hover states are fine; nothing that blocks reading. Respect `prefers-reduced-motion`.
- **Do not design or change the overall layout on your own.** The owner decides the layout; build what they specify.

### Palette (current, changed at owner's request for a more professional look)

Tokens are defined in `src/index.css` `@theme`. Use the token names in components.

| Token | Value | Use |
|---|---|---|
| `bg` / `sidebar` | `#09090b` | Page and sidebar background |
| `card` / `card-strong` | white @ 2.5% / 4.5% | Cards, featured cards, active nav |
| `line` / `line-strong` | white @ 8% / 15% | Borders, dividers, outline buttons |
| `heading` | `#fafafa` | Headings, primary (white) button |
| `text` | `#a1a1aa` | Body copy |
| `muted` | `#71717a` | Secondary labels |
| `accent` | `#a5b4fc` (indigo-300) | Eyebrows, links, focus; used sparingly |
| `accent-soft` | indigo @ 12% | Accent pill background |
| `spotlight` | indigo @ 10% | Cursor glow |

Mobile (below `lg`): no top bar. A floating round menu button (fixed top-right, `glass`) toggles a full-height drawer that slides in from the right (300ms ease-out) over a blurred backdrop; tap outside, the X, a link, or Escape closes it; page scroll is locked while open. Type scales down below `md` (body 15px, h1 30px, section titles 24px); `md` and up keep the desktop sizes. Verified at 375/390/428px with no horizontal overflow.

Glass style: cards use the `glass` / `glass-strong` utilities in `src/index.css` (translucent gradient, thin light border, inner top highlight, backdrop blur). The body has soft fixed indigo glows behind them so the blur has something to show; the sidebar is frosted (`bg-sidebar/40 backdrop-blur-xl`).

Type: Geist (400/500/600) for text, Geist Mono for eyebrows, dates and tags. Semibold max, no bold/extrabold. Body 16px; h1 48px; section titles 30px.

### Cursor spotlight (locked)

`src/components/layout/Spotlight.jsx`: a fixed, `pointer-events-none` overlay with `radial-gradient(600px circle at <cursor>, spotlight, transparent 80%)`. Desktop only (≥1024px, fine pointer). Updates CSS variables in `requestAnimationFrame`, with no React re-renders. Render it once at the app root.

## Sections and what makes each effective

Order: Hero → About → Experience → Projects → Skills → Contact. Sticky minimal nav with anchor links and a resume link.

1. **Hero**: Name, one-line positioning statement (what you build + for whom/what), current status/availability, primary CTAs (View work, Resume, Contact). Answers "who is this and why should I keep reading" in 5 seconds. No long paragraph.
2. **About**: Short (2-3 short paragraphs), first person, specific. What you care about, how you work, what you're looking for. Concrete over adjectives. Optional photo, treated simply.
3. **Experience**: Reverse-chronological. Role, company, dates, 2-4 bullets each led by outcome and scale (what changed, measured where possible), with the stack used. Recruiters scan this first. Include internships and notable freelance if relevant.
4. **Projects**: The most important section for interviewers. 3-5 best projects, not everything. Each: name, one-line problem/purpose, your role, stack, 1-2 notable technical decisions or challenges, and links (live demo + source). Real screenshots or short recordings, not mockups. Every live link must work.
5. **Skills**: Grouped (Languages, Frontend, Backend, Tools), no proficiency bars, no logo walls. Only list what you can discuss in an interview. Can be compact text or tags.
6. **Contact**: A clear, low-friction call to action: email, GitHub, LinkedIn, resume download. A form is optional; a `mailto:` link is acceptable. Mention availability.

## Content and placeholders

**Never invent personal content.** Until the real details are provided, use clearly marked placeholders such as `[YOUR NAME]`, `[ROLE TITLE]`, `[COMPANY]`, `[PROJECT NAME]`, `[ONE-LINE DESCRIPTION]`, `[EMAIL]`, `[GITHUB URL]`. Placeholders must be obvious enough that nothing fake could ship by accident. Before release, search the repo for `[` placeholders and `TODO`; none may remain.

## Code conventions

```
src/
  main.jsx
  App.jsx               # composes sections only
  index.css             # Tailwind import + @theme tokens + base styles
  data/                 # ALL editable content lives here, never inline in JSX
    profile.js          # name, title, bio, location, links, availability
    experience.js
    projects.js
    skills.js
  components/
    layout/             # Nav, Footer, Container, Section
    sections/           # Hero, About, Experience, Projects, Skills, Contact
    ui/                 # small reusable pieces (Button, Tag, Link, ProjectCard)
  hooks/                # e.g. useTheme, useInView
  assets/               # images, fonts (optimized: webp/avif, sized)
public/                 # favicon, resume.pdf, og-image
```

- One component per file, PascalCase filename, default export; function components and hooks only.
- Sections read from `src/data/*`. Updating the site later should mean editing data files, not JSX.
- Design tokens (colors, fonts, spacing extras) are defined once in `@theme` in `src/index.css` and used via Tailwind utilities (`bg-surface`, `text-accent`). No hard-coded hex values in components.
- Tailwind utilities in JSX; extract a component (not `@apply` soup) when a pattern repeats 3+ times.
- Semantic HTML first (`header`, `nav`, `main`, `section` with `aria-labelledby`, `footer`, real `ul`/`li`).
- Keep components small and readable; no premature abstraction, no unused code or dependencies.

## Definition of done

A section or the site is not done until all of these hold:

- **Responsive**: looks intentional at 360px, 768px, 1280px and 1920px; no horizontal scroll; touch targets at least 44px.
- **Accessible**: semantic landmarks and heading order, keyboard-navigable with visible focus styles, text contrast at least WCAG AA (4.5:1), alt text on meaningful images, `prefers-reduced-motion` respected, skip-to-content link. Lighthouse Accessibility ≥ 95.
- **Fast**: Lighthouse Performance ≥ 90 on mobile; images optimized, correctly sized, lazy-loaded below the fold; fonts subset with `font-display: swap`; no layout shift (CLS < 0.1); small JS bundle.
- **Complete**: no placeholders, lorem ipsum or dead links; every project link verified; resume PDF present and current.
- **Shareable**: page `<title>`, meta description, Open Graph/Twitter image, favicon.
- **Clean**: `npm run build` and `npm run lint` pass with no warnings; no console errors; tested in latest Chrome, Safari and Firefox.

## Build plan

**Done:** project setup, CLAUDE.md, palette, Inter font, cursor spotlight.

### Phase 1: Content structure
- [x] Create `src/data/` (`profile.js`, `experience.js`, `projects.js`, `skills.js`, `education.js`), filled from the resume
- [x] Add `public/Faizan_Khan_Resume.pdf`

### Phase 2: Layout (owner decides)
- [x] Owner confirms layout: **dashboard layout matching `photos/Screenshot 2026-12-24 232647.png`**. Fixed left sidebar (brand, icon nav with dividers, Resume/GitHub at the bottom; mobile: top bar + menu). Main column sits next to the sidebar (not centered). Overview = eyebrow + big name + tagline, then a featured project card with a primary button, a numbered row list (circle number, title, subtitle, pill, chevron), and a stats card on the right (segmented ring, big numbers, outline button). Other sections reuse the same card/row/pill language. Colors stay the locked slate/teal palette; only the layout comes from the reference. Suggested default: fixed left column on desktop (name, title, one-line intro, section nav, social icons) with a scrolling right column for sections; stacks to a single column with a small top nav on mobile.
- [x] Layout components: `Header` (sticky left column + nav), `Section`, `Footer`, skip-to-content link

### Phase 3: Sections (each reads from `src/data/`)
- [x] Hero (in `Header`): name, role, tagline, social/resume links
- [x] About: 3 short paragraphs (drafted from resume; owner to rewrite in own voice)
- [x] Experience: dates, role, org, bullets, tech tags; hovering one entry dims the others
- [ ] Projects: built for 1 project (Papeer); needs 2-4 more, screenshots, live links
- [x] Skills: grouped text tags, no progress bars
- [x] Education: NIT Warangal + leadership & achievements
- [ ] Contact: built; needs availability text and LinkedIn URL

### Phase 4: Polish
- [ ] Hover/focus states, active-section highlight in nav, subtle scroll fade-ins (respect reduced motion)
- [ ] Responsive at 360 / 768 / 1280 / 1920px
- [ ] Favicon, Open Graph image, meta description

### Phase 5: Ship
- [ ] Lighthouse: Performance ≥ 90, Accessibility ≥ 95; check contrast, keyboard navigation, every link
- [ ] Replace all placeholders with real content; confirm no `[PLACEHOLDER]` remains
- [ ] Deploy (Vercel or Netlify)

### Needed from owner
- Now: confirm the suggested layout or describe your own
- Before Phase 5: bio, work history, 3-5 projects (links + screenshots), resume PDF, email/GitHub/LinkedIn

## Open decisions (resolve before building the UI)

- [x] Inspiration review complete (colors and cursor spotlight from brittanychiang.com; not her layout)
- [x] Accent color and neutral palette
- [x] Typeface (Inter)
- [ ] Layout approach: owner will specify
- [ ] Personal details received (bio, experience, projects, resume, links)
