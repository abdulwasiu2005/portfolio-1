# Abdulwasiu Mufutau — Developer Portfolio

A personal portfolio website showcasing my projects, development experience, technical skills, and thoughts on web development.

Built with **Next.js, TypeScript, Tailwind CSS, and Motion**, with a focus on responsive design, accessibility, and a clean editorial aesthetic.

## Overview

This portfolio serves as my personal space on the web to introduce myself, showcase selected projects, share my development journey, and provide a way for visitors to get in touch.

## Features

- **Responsive Design:** Optimised layouts for mobile, tablet, and desktop screens.
- **About Section:** An introduction to my background and approach to development.
- **Selected Projects:** A showcase of personal and collaborative software projects, with links to live applications and source code.
- **Experience Timeline:** Highlights my software development experience and ongoing work.
- **Developer Blog:** A dedicated blog with individual article pages and support for formatted text, lists, and syntax-highlighted code snippets.
- **Contact Form:** Functional contact form integrated with Resend for email delivery.
- **SEO:** Page-specific metadata, Open Graph and Twitter metadata, robots.txt, and XML sitemap.
- **Animations:** Interactive transitions and visual effects powered by Motion.

## Tech Stack

| Technology | Purpose |
|---|---|
| Next.js | React framework and application routing |
| React | User interface development |
| TypeScript | Static typing |
| Tailwind CSS | Styling and responsive layouts |
| Motion | Animations and transitions |
| Lucide React | Icons |
| React Syntax Highlighter | Code syntax highlighting |
| Resend | Contact form email delivery |

## Getting Started

### Prerequisites

- Node.js
- pnpm
- Git

### Installation

Clone the repository:

```bash
git clone https://github.com/abdulwasiu2005/portfolio-1.git
```

Navigate into the project:

```bash
cd abdulwasiu-portfolio
```

Install dependencies:

```bash
pnpm install
```

### Environment Variables

Create a `.env.local` file in the project root and configure the Resend API key:

```env
RESEND_API_KEY=your_resend_api_key
```

Add any other environment variables required by your contact API implementation.

**Important:** Never commit `.env.local` or expose private API keys in your source code.

### Run the Development Server

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

To create a production build:

```bash
pnpm build
```

To run the production build locally:

```bash
pnpm start
```

## Project Structure

```text
abdulwasiu-portfolio/
├── app/
│   ├── api/
│   │   └── contact/
│   ├── blog/
│   │   └── [slug]/
│   ├── globals.css
│   ├── layout.tsx
│   ├── page.tsx
│   ├── robots.ts
│   └── sitemap.ts
├── components/
├── data/
│   └── blogData.ts
├── public/
│   └── images/
├── package.json
└── README.md
```

*The structure above highlights the main application directories; additional files and components may exist.*

## Featured Projects

Some projects showcased in this portfolio include:

- **Mchopify:** A food menu application built with Next.js, React, TypeScript, and Tailwind CSS.
- **Book Notes:** A book review and rating application built with Node.js, Express, and PostgreSQL.
- **Blog Hub:** A blogging application built with Express, EJS, and Bootstrap.
- **Onijekuje Chopify:** Collaborative development work involving a Next.js website, administration dashboard, and POS system.

## Contact

If you'd like to discuss a project, collaboration, or development opportunity, feel free to reach out through the contact form on my portfolio.

- **GitHub:** [abdulwasiu2005](https://github.com/abdulwasiu2005)

---

Built with curiosity, consistency, and a passion for creating thoughtful web experiences.

**Abdulwasiu Mufutau**
