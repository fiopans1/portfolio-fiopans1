# Personal Portfolio - fiopans1

> ![Portfolio screenshot](./portofolio-image.png)

![ForTheBadge built-with-love](https://ForTheBadge.com/images/badges/built-with-love.svg)
![ForTheBadge made-with-javascript](https://ForTheBadge.com/images/badges/made-with-javascript.svg)
![ForTheBadge uses-html](https://ForTheBadge.com/images/badges/uses-html.svg)

![GitHub Repo stars](https://img.shields.io/github/stars/fiopans1/portfolio-fiopans1?style=social)
![GitHub forks](https://img.shields.io/github/forks/fiopans1/portfolio-fiopans1?style=social)

---

## ✨ Description

This is the **personal portfolio of fiopans1**, a **backend developer with frontend skills**. The content is centered on Java and Spring backend engineering, with frontend range through React and jQuery and an advanced, reviewed AI-assisted workflow.

The site is a React SPA with a small, reusable UI layer, content-driven project pages, SEO metadata per route, and a PDF resume viewer. The interface was rebuilt around **Tailwind CSS v4** and **shadcn/ui**, with a custom editorial design system, a kinetic stack band, and a scroll companion that follows the Home journey.

It ships with **light and dark themes** that follow the system preference by default, persist the visitor's choice, and can be switched from the header. The mobile layout is prepared for Safari on iPhone with safe-area insets, 44px touch targets, and 16px form controls to avoid auto-zoom.

---

## 🌗 Themes

The interface ships with light and dark themes built on the same design tokens. It follows the system preference on the first visit, remembers the visitor's choice, and exposes an accessible toggle in the header.

![Dark theme preview](./portofolio-dark-preview.png)

---

## 🚀 Technologies Used

- **React 19** + **Vite**
- **Tailwind CSS v4**
- **shadcn/ui** primitives built on **Radix UI**
- **Lucide** icons and **React Icons** for brand marks
- **React Router**
- **react-pdf** for the resume preview
- **EmailJS** for the contact form
- **Sonner** for accessible toasts
- **React Helmet Async** for SEO metadata

---

## 🔥 Live Demo

👉 [fiopans1.com](https://fiopans1.com)

---

## ⚙️ How to Run Locally

1. Clone this repository:

   ```bash
   git clone https://github.com/fiopans1/portfolio-fiopans1.git
   ```

2. Install dependencies:

   ```bash
   pnpm install
   ```

3. Start the development server:

   ```bash
   pnpm dev
   ```

4. Open your browser and visit:  
   `http://localhost:5173`

Useful commands:

```bash
pnpm lint     # ESLint
pnpm build    # production build
pnpm preview  # preview the build
```

---

## 🧱 Project Structure

```text
src/
├─ components/
│  ├─ ui/           shadcn/ui primitives and small wrappers
│  ├─ layout/       site header, mobile navigation sheet, footer
│  ├─ Home/         home sections, stack marquee, AI workflow and scroll companion
│  └─ Projects/     project cards, grids, images, markdown renderer
├─ config/          client-side service configuration
├─ content/         markdown case studies
├─ data/            projects, skills, timeline, navigation, SEO, site metadata
├─ hooks/           reusable browser hooks
├─ lib/             class-name utility
└─ providers/       theme context and provider
```

Design tokens and base styles live in `src/styles.css`. shadcn/ui components are generated into `src/components/ui` and can be extended in place.

To add another shadcn/ui component:

```bash
pnpm dlx shadcn@latest add <component>
```

The project uses **pnpm**; `pnpm-lock.yaml` is the source of truth for dependency versions.

---

## 🛠️ Key Improvements and Changes

- 🎨 Clean, typographic design built with Tailwind CSS v4 and custom design tokens.
- 🧭 A kinetic stack marquee and a companion avatar built from the portrait that travels along the page, types contextual explanations, and hides its bubble after each section. Its compact mobile version auto-hides until the next section.
- 🌳 Animated experience tree with a scroll-driven line, node reveals, and staggered content.
- 💬 Typewriter companion messages that explain the current section on arrival.
- 🌗 Light and dark themes with system preference, persistence, and an accessible header toggle.
- 🧩 shadcn/ui primitives for buttons, badges, form fields, sheets, separators, spinners, and toasts.
- 🧱 Backend system notes in every project case study: API surface, security, data, and delivery decisions.
- 📱 iPhone/Safari support: safe-area insets, notch/Dynamic Island spacing, 44px touch targets, and no input auto-zoom.
- ♿ Visible keyboard focus, skip link, semantic headings, labeled form fields, and reduced-motion support.
- ⚡ Lazy-loaded resume and project-detail routes, deferred EmailJS loading, and responsive PDF scaling.
- 🔍 Route-level SEO metadata, structured data, `llms.txt`, and a valid ARD discovery manifest.
- 📦 Modular feature components with centralized content and configuration data.
- 🤖 Dedicated AI engineering section explaining how LLMs support architecture, implementation, testing, and review.

---

## 📄 License

Distributed under the **MIT License**.  
See the `LICENSE` file for more information.
