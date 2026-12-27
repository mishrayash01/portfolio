# Yash Mishra | Founder & Product Engineer

Welcome to the repository for my personal portfolio website. This platform showcases my journey of building tech solutions from 0 to 1, blending AI engineering, full-stack development, and product management.

## 🚀 About the Developer
**Yash Mishra** is an entrepreneurial engineering student and product founder. With expertise in AI-driven development, modern frontend architectures, and Go-To-Market strategies, Yash specializes in transforming market research into scalable, high-impact digital products.

## 🛠️ Tech Stack
This portfolio is engineered using modern, high-performance web technologies:
- **Framework:** React 19 (Vite)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **Deployment:** Vercel

## 🔗 Connect with Yash
- **LinkedIn:** [linkedin.com/in/yash-mishra-b90782332](https://www.linkedin.com/in/yash-mishra-b90782332/)
- **GitHub:** [github.com/mishrayash01](https://github.com/mishrayash01)
- **Email:** yashmishra1102005@gmail.com

---

## 🏗️ System Architecture

This portfolio is intentionally architected as a **fast, content-first React SPA** built inside an npm workspace (`code/`). Every technical choice balances two goals: **shipping a distinctive, reliable experience** (engineering rigor) and **getting visitors to the right proof—live products, journey, and contact—in seconds** (product thinking).

### High-Level Architecture

```mermaid
flowchart TB
    User([Visitor / Recruiter / Founder]) --> Router[React Router v7<br/>Client-Side SPA]

    subgraph Shell["Application Shell (App.tsx)"]
        MC[MotionConfig<br/>reducedMotion='user']
        TopNav[Navigation.tsx<br/>3-Zone Top Bar + Mobile Drawer]
        FooterNav[BottomNav.tsx<br/>Subpage Footer Nav]
    end

    MC --> Router
    Router --> TopNav

    subgraph Pages["Route Views (code/src/react-app/pages)"]
        Home["/ — Home.tsx<br/>Hero Video · About · Selected Work · Approach · Footer"]
        Journey["/experience — Experience.tsx<br/>Scroll-Linked Timeline · Squad X · GroVize"]
        Projects["/projects — Projects.tsx<br/>Featured Squad X · GroVize Grid · Skills Matrix"]
        Contact["/contact — Contact.tsx<br/>Direct Info · Copy Email · Social Links"]
    end

    Router --> Home
    Router --> Journey
    Router --> Projects
    Router --> Contact
    Journey -.-> FooterNav
    Projects -.-> FooterNav
    Contact -.-> FooterNav

    subgraph Data["Single Source of Truth"]
        Portfolio["code/src/data/portfolio.ts<br/>personalInfo · projects · skills · experience"]
    end

    Portfolio --> Home
    Portfolio --> Projects
    Portfolio --> Contact
    Portfolio --> FooterNav

    subgraph Assets["Design System & Media"]
        CSS["index.css + index.html<br/>Design Tokens · Fonts · Focus Styles"]
        Video["public/hero-video.mp4<br/>+ Ambient CloudFront Video (Projects)"]
    end

    Assets --> Pages
```

### Repository Layout

```text
/
├── package.json                    # Root npm workspace coordinator ("workspaces": ["code"])
├── vercel.json                     # SPA rewrite rules (/(.*) -> /index.html)
└── code/
    ├── index.html                  # Document metadata, SEO/OG tags, Google Fonts loader
    ├── vite.config.ts              # Vite 7 config (port 3000, alias @ -> ./src, MP4 assets)
    ├── tsconfig.json               # TypeScript project references (app + node)
    ├── tailwind.config.js          # Tailwind v3 utility & theme configuration
    ├── public/
    │   └── hero-video.mp4          # Self-hosted intro video for the homepage hero
    └── src/
        ├── data/
        │   └── portfolio.ts        # Centralized portfolio content & links
        └── react-app/
            ├── main.tsx            # React 19 entry point
            ├── App.tsx             # MotionConfig, Router, and conditional AppShell
            ├── index.css           # Global tokens, typography defaults, focus rings
            ├── components/
            │   ├── Navigation.tsx  # Persistent 3-zone top bar with gliding active indicator
            │   ├── BottomNav.tsx   # Editorial footer nav rendered on subpages
            │   ├── Hero.tsx        # Full-bleed intro video with scrims & playback controls
            │   └── About.tsx       # Editorial statement + 4-column summary row
            └── pages/
                ├── Home.tsx        # Overview & entry funnel to live builds
                ├── Experience.tsx  # Scroll-driven timeline (useScroll + useTransform)
                ├── Projects.tsx    # Featured Squad X launch + GroVize grid + skills
                └── Contact.tsx     # Direct contact rows + clipboard email copy
```

### Core Architectural Layers

| Layer | Implementation | Why It Matters (Product + Eng) |
| :--- | :--- | :--- |
| **Workspace & Build** | Root `package.json` uses npm workspaces pointing to `yash-mishra-portfolio` (`code/`), built via Vite 7 (`tsc -p tsconfig.app.json --noEmit && vite build`). | Keeps deployment, linting, and dev commands predictable across local, CI, and hosting environments with zero backend lock-in. |
| **Routing & App Shell** | `BrowserRouter` + `AppShell` inside `App.tsx`. `Home` uses its own closing contact footer; subpages share `BottomNav`. | Prevents duplicate navigation bars on the landing page while keeping deep pages (`Journey`, `Projects`, `Contact`) effortless to jump between. |
| **Data & Content Flow** | Structured TypeScript exports in `code/src/data/portfolio.ts` drive `Home`, `Projects`, `Contact`, and `BottomNav`. | Updating a project URL (e.g., Squad X or GroVize), location (`Delhi, India`), or email propagates everywhere from a single edit—eliminating stale links and content drift. |
| **Design Token System** | Obsidian/midnight-slate canvas (`#09090b` / `#070a0f`), warm bone ink (`#f4f3ee`), muted zinc (`#a1a1aa`), amber (`#e5a93b`) & cyan (`#38bdf8`) accents, paired with **Bricolage Grotesque**, **Manrope**, and **JetBrains Mono**. | Creates consistent visual hierarchy across all routes, high WCAG contrast over video and dark surfaces, and aligned tabular numerals (`tabular-nums`) for indices and metrics. |
| **Motion Architecture** | Framer Motion wrapped in `<MotionConfig reducedMotion="user">`. Animations stick to compositor-only properties (`transform`, `opacity`), plus `layoutId` spring underlines and `useScroll`/`useTransform` for the Journey progress spine. | Keeps scroll interactions smooth at 60fps without layout thrashing and respects OS-level reduced-motion preferences automatically. |
| **Media Resilience** | Self-hosted `/hero-video.mp4` auto-plays muted inline with explicit **Unmute / Sound on** and **Play / Pause** controls plus an `onError` gradient fallback. | Guarantees autoplay compatibility across browsers, puts audio control in the visitor's hands, and prevents broken frames if media loading fails. |
| **Interactive Affordances** | Working mobile drawer (`aria-expanded`), clipboard copy-email button with `Copied` confirmation state, and external links with `rel="noopener noreferrer"`. | Turns passive browsing into frictionless actions—especially for recruiters and founders copying contact details on desktop or mobile. |

### Key Product & Engineering Trade-Offs

- **Static Client-Side SPA over Database / CMS:** A portfolio's content changes infrequently and reads heavily. Keeping data typed inside `portfolio.ts` removes server cold starts, hosting costs, and runtime failure points while preserving full TypeScript safety.
- **No Heavy Auth or Contact Backend:** Instead of forcing visitors through a form backend that can silently drop submissions, the Contact page prioritizes direct `mailto:` / `tel:` links and one-click email copying—faster for real human outreach.
- **Video-First Hero with Measured Scrims:** Retaining the intro video gives an immediate personal signal that static copy cannot match. Multi-stop directional gradients preserve legibility on every frame without hiding the footage.
- **Scroll-Driven Journey over Static Resume List:** The Journey page uses an alternating timeline and luminous scroll progress wire to reinforce narrative momentum—starting with the latest launch (**Squad X**) and tracing back through **GroVize** discovery, product execution, and athletic discipline.
- **Unused Legacy Platform Scaffolding Removed:** Legacy Cloudflare/Wrangler build plugins were stripped from the active build pipeline (`tsconfig.json`, `code/package.json`) so the app builds cleanly as a portable Node/Vite SPA deployable directly on Vercel.

---
*Designed and Developed by Yash Mishra.*
