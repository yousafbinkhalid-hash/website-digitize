# My React Site — Navbar + Home Hero + Services Showcase

A Vite + React project. Ships three pieces so far: the navigation bar, a
3-slide hero carousel, and an animated "What We Do" services spotlight
section — the last two both on the Home page.

## Navbar

- Deep slate/teal gradient background (`#0b1120 → #0f2e2e → #164e63`) for a
  professional, premium feel.
- A greenish-blue accent gradient (`#10b981 → #14b8a6 → #0ea5e9`, emerald →
  teal → sky blue) used sparingly — on the logo, hover/active chips, the CTA
  button, and a thin accent strip under the bar.
- Typography: **Poppins** (bold, geometric) for headings/logo, **Inter**
  (clean, professional) for nav links, body copy and buttons — loaded via
  Google Fonts in `src/index.css`.
- The CTA button reads **"Start a Project"** (routes to `/contact`) with an
  arrow icon and a hover shine-sweep animation.
- Logo is `public/logo.png` (your uploaded mark, white version) sitting
  directly on the dark bar.
- Fully responsive: horizontal links on desktop (`≥768px`), animated
  hamburger + slide-down panel on mobile.
- Links to six inner pages: **Home, Services, Partners, Projects, Dedicated
  Resources, Contact**.

## Home hero (`src/components/Hero.jsx`)

- **Full viewport height** — the hero fills exactly the screen space below
  the sticky navbar (`calc(100vh - 75px)`), so it reads as a true full-screen
  hero on load instead of a fixed pixel height.
- **3 slides**, auto-advancing every **7 seconds** — keeps sliding
  continuously even while the mouse is hovering the hero (only the icon
  parallax reacts to hover, the slide timer doesn't pause).
- Small circular **prev/next arrow buttons** on the left/right edges.
- **Dots** at the bottom — click any dot to jump straight to that slide; the
  active dot is a filled pill in the accent gradient.
- **2 buttons per slide**: a primary "Start a Project" (same shine-sweep CTA
  style as the navbar) and a secondary outlined button whose label and link
  change per slide (e.g. "View Our Work", "Explore Services", "Meet Our
  Team").
- **6 floating icons per slide, each slide with its own icon set** — code /
  lightning / trending-up / cloud / layers / cpu for the studio intro,
  server / database / terminal / git-branch / cpu / box for the software
  slide, and users / heart / target / award / thumbs-up / star for the
  partnership slide. Icons drift with a slow bob animation, shift
  toward/away from the cursor as it moves (parallax), and fade in whenever
  the slide changes.
- **Ambient blurred color blobs with a per-slide theme** — emerald/sky/teal
  on the studio slide, a cooler sky/cyan/teal mix on the software slide, and
  emerald/teal with a touch of violet on the partnership slide — crossfading
  smoothly so each slide feels slightly different without breaking the
  overall brand palette.
- Side padding is tuned so slide text never runs under the arrow buttons on
  narrow screens.
- **One-notch scroll snap** (`src/pages/Home.jsx`) — while still parked at
  the very top of the page, a single small downward scroll/wheel movement
  carries the whole page down to the What We Do / Services section in one
  smooth motion, landing right below the sticky navbar, instead of just
  nudging the page a little. Once past the hero, scrolling behaves
  completely normally again.

## What We Do / Services Showcase (`src/components/ServicesShowcase.jsx`)

- Sits directly under the Hero on the Home page — a single, animated
  "spotlight" section on the same deep navbar-gradient background as the
  hero, with matching ambient color blobs.
- Centered header: the "What We Do" kicker pill, headline ("Solutions Built
  Around Your Goals"), and supporting paragraph.
- Left side: a vertical list of tabs for the 6 services (Web & App
  Development, UI/UX Design, Custom Software, Cloud & DevOps, Digital
  Strategy, Ongoing Support), each with an icon and an animated circular
  **progress ring**.
- Right side: a large detail panel for whichever service is active — icon
  (pops in with a little bounce), title, a benefit-focused description, 3
  highlight chips, and an "Explore This Service" link.
- The spotlight **auto-advances to the next service every 4 seconds**, and
  each tab's progress ring fills in sync to visually count down to the next
  switch.
- Hovering (or tab-focusing) any tab jumps straight to it and **pauses** the
  auto-advance; moving the mouse away resumes it.
- On mobile the tab list scrolls horizontally; on desktop (`≥1024px`) it's a
  fixed-width column beside the detail panel.

## Run it

```bash
npm install
npm run dev
```

Then open the local URL Vite prints (usually `http://localhost:5173`).

`preview.html` is a dependency-free static/vanilla-JS mirror of the navbar,
hero carousel, and Services Showcase — open it directly in a browser (no
`npm install` needed) if you just want to see the look and interactions
quickly.

## Deploying to Vercel

The project includes `vercel.json` with a rewrite rule that sends every
route to `index.html`, so React Router's client-side routing (e.g.
`/services`, `/contact`) works correctly on Vercel instead of 404ing on a
direct visit or page refresh.

1. Push this project to a GitHub repository (from your local
   `website-digitize` folder):
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
   ```
2. Go to [vercel.com](https://vercel.com), sign in (GitHub login is
   easiest), and click **Add New... → Project**.
3. Import the GitHub repository you just pushed. Vercel auto-detects Vite;
   confirm the defaults it fills in:
   - Build Command: `npm run build` (or `vite build`)
   - Output Directory: `dist`
   - Install Command: `npm install`
4. Click **Deploy**. After the build finishes you'll get a live URL like
   `your-project.vercel.app`.
5. To use your own domain, open the project in Vercel → **Settings →
   Domains** and add it there.

Every future `git push` to `main` will automatically redeploy the live
site — that's the main benefit of connecting via GitHub instead of
uploading a zip directly.

## Project structure

```
src/
  components/Navbar.jsx            the navbar
  components/Hero.jsx              the home page hero carousel
  components/ServicesShowcase.jsx  the "What We Do" animated spotlight section
  data/navLinks.js                 single source of truth for the 6 nav links
  pages/Home.jsx                   renders <Hero /> and <ServicesShowcase />
  pages/                           one placeholder page per other link
  App.jsx                          routes + navbar
public/
  logo.png                         your logo (white version)
```

## What's next

Tell me what you'd like to build next — a footer, contact form, or one of
the inner pages — and we'll keep going step by step.
