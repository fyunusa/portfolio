# Umar Farouk Yunusa — Personal Portfolio Website

A portfolio for a senior AI researcher and developer (and backend enthusiast), built around one idea: the site presents Umar as a sparse Mixture-of-Experts model. Loud print-poster styling, static output, a little vanilla TypeScript for the interactive parts.

- **Router** (home): a toy top-2 router picks two of four "experts" to answer a prompt. It is keyword scoring plus softmax in the browser; no LLM, no network calls.
- **Spot the broken model**: the two training runs from the sparse-upcycling case study.
- **Break my backend**: a small queue/worker/database simulation with illustrative numbers.

## 🚀 Tech Stack

- **Framework:** [Astro 6](https://astro.build) (Static Site Generation)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com) plus a few custom component classes
- **Blog:** Markdown/MDX files via Astro Content Collections (zero-CMS)
- **Host Target:** Vercel, Netlify, or GitHub Pages

## 📁 Key Directories

```text
/
├── public/                  # Static assets (favicons, Open Graph image, resume PDF)
├── src/
│   ├── components/          # RouterConsole, LossQuiz, BackendLab, ProjectList, ...
│   ├── content/blog/        # MDX blog posts
│   ├── data/                # projects.ts and experience.ts: edit these to update content
│   ├── layouts/             # Layout.astro (SEO head, header, footer)
│   ├── lib/                 # router.ts (expert answers) and sim.ts (backend simulation)
│   ├── pages/               # index, research, projects, resume, about, blog, 404, rss
│   └── styles/global.css    # Colours, typography, print styles
└── tests/                   # Router and simulation tests (npm test)
```

## ⚙️ Local Development

### 1. Install Dependencies
```bash
npm install
```

### 2. Start the Development Server
```bash
npm run dev
```
Open [http://localhost:4321](http://localhost:4321) in your browser.

### 3. Build for Production
To build the static site:
```bash
npm run build
```
The compiled site files will be outputted to the `dist/` directory.

### 4. Preview the Build
```bash
npm run preview
```

## ✍️ Writing a Blog Post

Create a new `.mdx` or `.md` file under `src/content/blog/` with the following frontmatter structure:

```markdown
---
title: "Your Post Title"
date: "YYYY-MM-DD"
description: "A short snippet about what the post covers."
tags: ["Topic1", "Topic2"]
draft: false
---
Your article content goes here.
```

- Draft posts (`draft: true`) are excluded from lists in production builds but visible in development mode.
