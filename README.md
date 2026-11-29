<p align="center">
  <img src="public/hero/hero-round.webp" alt="Viacheslav Danilov" width="200" />
</p>

<h1 align="center">Viacheslav Danilov</h1>

<p align="center">
  <strong>Personal Portfolio & Website</strong>
</p>

<p align="center">
  <a href="https://vdanilov.com">
    <img src="https://img.shields.io/badge/🌐_Live_Site-vdanilov.com-10B981?style=for-the-badge" alt="Live Site" />
  </a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-16-black?style=flat-square&logo=next.js" alt="Next.js" />
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react" alt="React" />
  <img src="https://img.shields.io/badge/Tailwind-4-38B2AC?style=flat-square&logo=tailwindcss" alt="Tailwind" />
  <img src="https://img.shields.io/badge/JavaScript-ES6+-323330?style=flat-square&logo=javascript&logoColor=F7DF1E" alt="JavaScript" />
  <img src="https://img.shields.io/badge/Vercel-Deployed-black?style=flat-square&logo=vercel" alt="Vercel" />
</p>

## 🚀 Quick Start

```bash
# Clone & install
git clone https://github.com/ViacheslavDanilov/vdanilov.git
cd vdanilov
npm install

# Start development server
npm run dev
```

Open [localhost:3000](http://localhost:3000) to view the site.

## 🧭 How it works

### How the site is built

Plain Next.js with no database and no CMS. Pages sit on shared components, and the components read data from `lib/` and files from `public/`.

![Layers of the site: app shell, routes, client screens, components, data, assets and tokens](docs/diagrams/site-architecture.png)

### Where the content comes from

Publications come from a private record through one sync script. Everything else is edited in this repository, and the CV and the profile README follow after a merge.

![Content sources: a private research record feeds the sync script, media masters are copied into public, and the CV and profile README are downstream copies](docs/diagrams/content-sources.png)

### How a change ships

Every change gets a branch and a pull request. CI and an independent review must both pass before a squash merge.

![Swimlane from agreed criteria through branch, local checks, pull request, CI and review to a squash merge](docs/diagrams/change-to-merge.png)

### What the automated checks guard

`npm run check`, `npm run build` and `npm run test:e2e` run on a developer machine and again in CI, with CodeQL beside them.

![Checks in order: pre-commit hook, npm run check, build and end-to-end tests locally, then three independent GitHub jobs](docs/diagrams/automated-checks.png)

## 📄 License

MIT © Viacheslav Danilov
