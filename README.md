# Gosukula Shirisha — Personal Portfolio

A modern, responsive personal portfolio website for **Gosukula Shirisha**, a 2026 Computer Science and Engineering graduate specializing in Artificial Intelligence, Machine Learning, Deep Learning, Generative AI, Data Analytics, and Python development.

Built with **React**, **Vite**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**.

## Features

- **Dark / Light Theme Toggle** — Defaults to a deep navy/obsidian dark theme with purple, indigo, and sky gradient accents, plus a crisp light mode persisted in `localStorage`.
- **Smooth Navigation & Active Section Tracking** — Responsive navbar with glass blur, scroll-spy active pill indicator, and accessible mobile menu.
- **Hero Section** — Rotating professional titles, dual CTAs (`View My Projects` and `Contact Me`), LinkedIn/GitHub/Email links, and a profile photo placeholder ready to swap.
- **About Me & Strengths** — Narrative introduction, career objective, academic highlights, and core strengths.
- **Filterable Technical Skills** — 7 organized categories covering AI & Generative AI, Programming, Machine Learning, Data Analytics, Deep Learning, Web & Backend Development, and Tools & Databases.
- **Interactive Projects Showcase** — Category filters (`All`, `AI & GenAI`, `Machine Learning`, `Deep Learning`, `Data Analytics`), detailed modal view with architecture highlights, and honest GitHub links.
- **Education & Research Publication** — B.Tech in Computer Science and Engineering (2022–2026, Joginpally B.R Engineering College, CGPA 7.8) and published IJVRA paper (April 2026).
- **Certifications & Currently Learning** — Verified SETWIN Python training alongside clearly labeled editable certification slots and a spotlight on NLP, Speech-to-Text, Generative AI, and AI Agents / LangGraph.
- **Functional Contact Section** — One-click email copy, phone/social links, and a validated contact form that composes a pre-filled email draft (`mailto:`) with a copy-message fallback.
- **SEO & Accessibility Ready** — Semantic HTML5, Open Graph/Twitter meta tags, JSON-LD `Person` schema, skip link, keyboard `Escape` support, and `prefers-reduced-motion` support.

## Project Structure

```text
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── About.jsx
│   │   ├── AmbientBackground.jsx
│   │   ├── Certifications.jsx
│   │   ├── Contact.jsx
│   │   ├── CurrentlyLearning.jsx
│   │   ├── Education.jsx
│   │   ├── Footer.jsx
│   │   ├── Hero.jsx
│   │   ├── Navbar.jsx
│   │   ├── ProjectModal.jsx
│   │   ├── Projects.jsx
│   │   ├── SectionHeading.jsx
│   │   ├── Skills.jsx
│   │   └── SocialIcons.jsx
│   ├── data/
│   │   └── portfolioData.js   # Edit personal info, links, repos & certs here
│   ├── hooks/
│   │   ├── useActiveSection.js
│   │   └── useTheme.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── vercel.json
└── vite.config.js
```

## Customization Guide

All editable content lives in **[`src/data/portfolioData.js`](src/data/portfolioData.js)**:

1. **Profile Photo**: Save your image as `public/profile.jpg` and set `profileImage: '/profile.jpg'` inside `PERSONAL_INFO`.
2. **Project Repository URLs**: Individual `repoUrl` fields are intentionally left blank (`''`) so no fake links are used. Paste your real GitHub repository URL into each project entry when ready (until then, the GitHub button links to your GitHub profile).
3. **Live Demo Links**: Add deployed URLs to `liveUrl` on any project to automatically show a **Live Demo** button in the project modal.
4. **Certifications**: Replace the placeholder entries in `CERTIFICATIONS` with real credential names, issuers, durations, and verification URLs, and set `isPlaceholder: false`.

## Local Development

### Prerequisites

- [Node.js](https://nodejs.org/) v18+ (tested with v22)
- npm v9+

### Setup

```bash
# Install dependencies
npm install

# Start the development server
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).

### Production Build & Preview

```bash
# Build for production into dist/
npm run build

# Preview the production build locally
npm run preview
```

## Deploying to Vercel

This project includes a ready-to-use `vercel.json`.

### Option 1: GitHub + Vercel Dashboard (Recommended)

1. Push this folder to a new GitHub repository.
2. Go to [vercel.com/new](https://vercel.com/new) and import your repository.
3. Vercel automatically detects **Vite** with:
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. Click **Deploy**.

### Option 2: Vercel CLI

```bash
npm install -g vercel
vercel
# For production:
vercel --prod
```

## Tech Stack

- **Framework**: React 19 + Vite 7
- **Styling**: Tailwind CSS v4
- **Animations**: Framer Motion
- **Icons**: Lucide React + inline SVG brand marks
- **Hosting**: Vercel
