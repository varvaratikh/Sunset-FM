# Sunset FM

Sunset FM is a portfolio-focused frontend concept built with Next.js, TypeScript, Tailwind CSS, Framer Motion, and React Three Fiber.

The project imagines a small "pocket festival" product where users can browse fictional acts, filter the lineup, save their picks locally, and open detailed pages for each experience. The goal was not to build another generic dashboard, but to create something visually specific, playful, and polished enough to feel like a real frontend case study.

## Why this project exists

This repo is designed to show mid-level frontend skills through a concept that still feels fun:

- Strong visual direction instead of a safe template
- Motion-led UI with purposeful animation and hierarchy
- Typed content and reusable component structure
- Responsive layout that keeps its character on mobile
- Interactive state that persists via `localStorage`
- App Router pages generated from structured data
- A custom 3D hero scene using React Three Fiber

## Product idea

The user curates a mini evening lineup from a fictional event program:

- Discover acts through animated cards
- Filter by type and search by title, zone, mood, or tags
- Save selected items in a browser-persisted lineup builder
- Review detail pages for each act
- Explore a product-style interface with motion, depth, and atmosphere

Even though the content is fictional, the implementation is intentionally realistic: the project is structured like a real frontend app, not a single landing page file.

## Tech stack

- Next.js 13
- React 18
- TypeScript
- Tailwind CSS
- Framer Motion
- React Three Fiber
- Drei
- Lucide React
- clsx + tailwind-merge

## Features

- Animated hero section with a custom 3D "signal core"
- Discovery area with search and category filters
- Card-based lineup curation flow
- Sticky lineup summary panel
- Persistent state with `localStorage`
- SSG detail pages for each festival experience
- Reusable UI primitives and utility helpers
- Layered gradients, glassmorphism, and custom visual tokens

## Getting started

### Requirements

- Node.js 16.8+  
- npm

### Install and run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Available scripts

```bash
npm run dev
npm run build
npm run start
npm run lint
npm run typecheck
```

## Project structure

```text
src/
  app/
    experiences/[slug]/   Dynamic detail pages
  components/
    home/                 Homepage sections and interactive UI
    shared/               Reusable building blocks
  data/                   Typed content for the fictional lineup
  lib/                    Utilities and helpers
  types/                  Shared TypeScript types
```

## What to look at in the code

If you are reviewing this as a portfolio project, the most relevant files are:

- `src/app/page.tsx` - homepage composition
- `src/components/home/discover-section.tsx` - filtering, deferred search, and persisted lineup state
- `src/components/home/lineup-panel.tsx` - derived lineup metrics and sticky summary UI
- `src/components/home/hero-scene.tsx` - custom React Three Fiber hero scene
- `src/app/experiences/[slug]/page.tsx` - static detail routes generated from data
- `src/data/experiences.ts` - content model and dataset
- `src/app/globals.css` - visual system, layout shells, and shared styling primitives

## Engineering notes

- The project uses typed static data instead of a backend to keep the focus on frontend craft.
- The lineup builder persists selections in `localStorage`, which adds product-like behavior without increasing infrastructure complexity.
- Framer Motion is used to support hierarchy and flow, not just decoration.
- The detail pages are generated from structured data to mirror a scalable content-driven setup.
- The UI intentionally avoids generic dashboard aesthetics and leans into a more expressive editorial/event look.

## Possible next steps

If this project were expanded further, good next iterations would be:

- Drag-and-drop lineup ordering
- Shareable saved routes via query params or backend persistence
- Personal schedule conflict detection
- CMS integration for act content
- Richer accessibility pass for motion preferences and keyboard flows
- Analytics-style insights for the selected lineup

## Notes

- All event content is fictional and created for portfolio presentation.
- This project is intentionally frontend-first and does not include authentication or a backend API.
