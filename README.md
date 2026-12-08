# Eigenbytes

Personal site for Anubhab Ghosh — architect and hands-on builder working across AI and identity.

The site has four layers:

- **Home** — positioning, selected work, résumé snapshot, engineering library, templates, contact.
- **Work** — outcome-first case studies at `/work`, with a detail page per engagement.
- **Résumé** — a print-ready professional profile at `/resume`, with a downloadable PDF.
- **Library** — long-form engineering notes, technical papers, and reusable templates under `/engineering`, `/publications`, and `/templates`.

Built with [Docusaurus](https://docusaurus.io/), React, TypeScript, MDX, and Mermaid.

## Requirements

- Node.js 20+
- npm 10+

## Local development

```bash
npm install
npm run start
```

The dev server runs at `http://localhost:3000` by default.

## Build and verify

```bash
npm run typecheck
npm run build
npm run serve
```

`npm run build` treats broken links and broken anchors as errors. Fix them before shipping.

## Project structure

```text
docs/
  engineering/           DevOps academy and reference material
  publications/          Technical papers
  templates/             Reusable architecture artefacts
src/
  components/            Page sections and shared UI
  components/mdx/        MDX-only components (Callout, Steps, Figure, …)
  css/                   Design tokens and page themes
  data/                  Homepage content (profile, library, templates)
  pages/                 Home, work index, case studies, and résumé
  theme/                 Docusaurus theme overrides
sidebars*.ts             Sidebars for each docs plugin
```

The downloadable CV lives at `static/downloads/Anubhab-Ghosh-CV.pdf`. Regenerate it after résumé copy changes while the dev server is running:

```bash
chromium --headless --no-sandbox --disable-gpu --no-pdf-header-footer \
  --virtual-time-budget=15000 --run-all-compositor-stages-before-draw \
  --print-to-pdf=static/downloads/Anubhab-Ghosh-CV.pdf \
  http://localhost:3000/resume
```

The print stylesheet in `src/css/resume.css` controls the PDF layout, so the web résumé and the PDF stay in sync.

## Content conventions

- Use lowercase-hyphen filenames (`problem-framing-canvas.md`, not `Problem Framing Canvas.md`).
- Use root-relative internal links (`/engineering/...`) in JSX `Link` props and cross-section links. Markdown links may be relative within a section.
- Use MDX only when a page needs a component. Plain Markdown is the default.
- Prefer Mermaid for diagrams. Use `<br/>` for line breaks inside Mermaid labels.
- Do not ship placeholder copy, empty "to be added" sections, or lorem ipsum.
- Keep the sidebar shallow: one category per major subject, descriptive labels.
- Add a `sidebar_label` when the document title is longer than the sidebar can hold.

## Adding content

### Engineering note

1. Add a `.md` file under the relevant `docs/engineering/devops/` phase folder.
2. Add front matter with at least `title` and `description`.
3. Use the existing phase `_category_.json` for ordering and labels.

### Technical paper

1. Add a folder under `docs/publications/technical-papers/`.
2. Add an `index.md` with `title`, `sidebar_label`, and `sidebar_position`.
3. Add numbered chapter files (`01-abstract.md`, `02-problem-context.md`, …).
4. Link the chapters from the paper index and from `docs/publications/technical-papers/index.mdx`.

### Template

1. Add a `.md` file under `docs/templates/`.
2. Add `title`, `sidebar_label`, and `sidebar_position`.
3. If it should appear on the homepage, add an entry to `src/data/templates.ts`.

### Case study

1. Add an entry to `profile.caseStudies` in `src/data/profile.ts`.
2. Keep the fields outcome-first: `outcome`, `context`, `constraints`, `decision`, `architecture`, `results`, `lesson`, and `stack`.
3. Add a thin route at `src/pages/work/<slug>.tsx` that renders `<CaseStudyPage study={profile.caseStudies[n]} />`.
4. The homepage and `/work` index pick up the card automatically. Keep the slug lowercase and hyphenated.

## Design system

- Dark-first interface with a teal primary and ember accent.
- Display type: Space Grotesk. Body: Inter. Code and metadata: JetBrains Mono.
- Tokens live in `src/css/tokens.css`; page-level styles live in `home.css`, `docs.css`, `resume.css`, and `case-study.css`.
- The résumé has a dedicated print stylesheet that switches to a light, paper-friendly layout.

## Deployment

The site is configured for `https://eigenbytes.com` and GitHub Pages-style hosting.

```bash
npm run build
```

Deploy the generated `build/` directory to your host of choice, or use the Docusaurus deploy command with the correct `GIT_USER` / `USE_SSH` settings.
