# Abhikalp Srivastava — Portfolio

Personal portfolio site for **Abhikalp Srivastava**, Software Engineer at UKG (Pune), focused on backend systems, AI / ML, and production pipelines. B.Tech CSE, IIIT Bhubaneswar.

Single-page layout: sticky hero sidebar, scrollable sections (About, Resume, Projects, Blog, Contact), light/dark theme, and a vertical section tracker on desktop.

## Screenshots

| Dark mode | Light mode |
| :---: | :---: |
| ![Dark mode](docs/screenshots/dark-mode.png) | ![Light mode](docs/screenshots/light-mode.png) |

## Features

- **Split layout:** Sticky left panel with profile, bio, CTAs, quick stats, and section navigation.
- **Sections:** About Me, My Resume, My Projects (filterable), My Blog, Get in Touch.
- **Visual polish:** Violet accent theme, soft pink-tinted section panels, Framer Motion transitions.
- **Scroll UX:** Top progress bar and a vertical rail with an amber highlight that tracks the active section (desktop).
- **Dark mode:** Theme toggle (top-right on desktop).
- **Contact:** EmailJS-powered form (configure your own service in `ContactSection.tsx`).

## Tech stack

- React 18, TypeScript, Vite 5  
- Tailwind CSS, Framer Motion  
- React Router (where used), Lucide icons  
- Optional: Flask (`app.py`) if you extend with a local API  

## Getting started

### Prerequisites

- Node.js 18+  
- npm (or yarn / pnpm)  

### Install and run

```bash
git clone https://github.com/abhisri15/Portfolio.git
cd Portfolio
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

### Production build

```bash
npm run build
npm run preview   # optional: test the dist/ output locally
```

Output is in `dist/`.

### Optional API

```bash
npm run start-api   # runs python app.py
```

## Customizing content

| What | Where |
|------|--------|
| Education | `src/data/educationData.ts` |
| Projects | `src/data/projectsData.ts` |
| Resume copy, experience, skills | `src/components/sections/ResumeSection.tsx` |
| About, blog posts | `src/components/sections/AboutSection.tsx`, `BlogSection.tsx` |
| Theme / section chrome | `tailwind.config.js`, `src/index.css` |
| Layout & navigation | `src/pages/HomePage.tsx` |

## License

This project is open source under the [MIT License](LICENSE).

---

**Abhikalp Srivastava**

- [LinkedIn](https://www.linkedin.com/in/abhikalp-srivastava-00ab4122a/)  
- [GitHub](https://github.com/abhisri15)
