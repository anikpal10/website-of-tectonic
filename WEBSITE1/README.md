# Tectonic Studio Showcase Website

Interactive, scroll-driven 3D website for **Tectonic Studio** with dynamic **Light & Dark Theme** switching across both the UI and Three.js 3D Digital Campus.

## Setup & Run Locally

```bash
cd WEBSITE1
npm install
npm run dev
```

Or run static checks and production build:

```bash
npm run lint
npm run build
```

## Where to Edit Content, Themes & Links

- **Deployed App & Docs URLs:** `src/config/siteConfig.ts` (`DEPLOYED_PRODUCT_URL`, `API_DOCS_URL`, `NAV_LINKS`)
- **Light & Dark Theme Variables:** `src/index.css` (`html.light` / `html.dark` custom properties) and `src/hooks/useStudioTheme.ts` (`ThemeToggle.tsx`)
- **Headlines, Slides, FAQ & Cards:** `src/data/siteContent.ts`
- **3D Campus Zones & Scenario Script:** `src/data/campusTourData.ts`
- **Code & Trace Inspector Payloads:** `src/data/agents.ts`
