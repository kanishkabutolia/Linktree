# Kanishka | Portfolio Links

A responsive personal landing page that brings Kanishka's portfolio, design work, resume, contact details, and social profiles together in one place.

## Features

- Responsive layout for desktop, tablet, and mobile screens
- Quick links to portfolio work, design projects, and contact information
- Downloadable resume
- Social links for LinkedIn, Instagram, GitHub, and YouTube
- Custom profile photo and inline social icons

## Tech stack

- React 18
- Vite 6
- CSS

## Getting started

### Requirements

- Node.js 18 or later
- npm

### Install and run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite in your browser.

## Available commands

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Preview the production build locally |

## Project files

```text
public/
  KANISHKABUTOLIA_RESUME.pdf
  profile-photo.jpg
src/
  main.jsx
  styles.css
index.html
```

## Updating the page

- **Portfolio and social links:** Edit the `links` and `socials` arrays in `src/main.jsx`.
- **Contact email:** Update the `email` value in `src/main.jsx`.
- **Profile photo:** Replace `public/profile-photo.jpg` with another image using the same filename.
- **Resume:** Replace `public/KANISHKABUTOLIA_RESUME.pdf` with the updated PDF, keeping the filename unchanged.
- **Appearance and responsive layout:** Edit `src/styles.css`.
