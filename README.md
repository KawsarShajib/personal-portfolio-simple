# Kawsar Ahmed — Personal Portfolio Website

A clean, responsive, zero-dependency single-page personal portfolio built for **Kawsar Ahmed Shajib** (FullStack Web Developer & Freelancer) as part of the **AI-Powered Personal Portfolio Website Development** assignment.

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Netlify-00C7B7?style=for-the-badge&logo=netlify&logoColor=white)](https://personal-portfolio-kawsar.netlify.app/)
[![GitHub Repo](https://img.shields.io/badge/Source%20Code-GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/KawsarShajib/personal-portfolio-simple)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

---

## Table of Contents

- [Live Links](#live-links)
- [Project Overview](#project-overview)
- [Screenshots](#screenshots)
- [Featured Portfolio Projects](#featured-portfolio-projects)
- [Portfolio Sections & Content](#portfolio-sections--content)
- [Assignment Requirements Coverage (F01–F10)](#assignment-requirements-coverage-f01f10)
- [Bonus Features](#bonus-features)
- [Technical Architecture & Design System](#technical-architecture--design-system)
- [Folder Structure](#folder-structure)
- [Run & Verify Locally](#run--verify-locally)
- [Deployment (Netlify)](#deployment-netlify)
- [Customization & Open Items](#customization--open-items)
- [Contact & Social Links](#contact--social-links)

---

## Live Links

| Resource                   | URL                                                        |
| :------------------------- | :--------------------------------------------------------- |
| **Live Website (Netlify)** | https://personal-portfolio-kawsar.netlify.app/             |
| **GitHub Repository**      | https://github.com/KawsarShajib/personal-portfolio-simple  |
| **Downloadable CV**        | [`assets/Kawsar_Ahmed_CV.pdf`](assets/Kawsar_Ahmed_CV.pdf) |

---

## Project Overview

This portfolio presents Kawsar Ahmed Shajib's profile, technical skills, education, banking/analytics experience, certifications, and software development projects in a fast, accessible, single-page website.

Key engineering principles followed in this repository:

- **Zero dependencies:** Built purely with semantic **HTML5**, modern **CSS3**, and vanilla **JavaScript** — no frameworks, build tools, package managers, or backend server required.
- **Clear three-file separation:** Markup (`index.html`), design tokens and responsive layout (`css/style.css`), and interactive enhancements (`js/script.js`) are cleanly separated.
- **Accessible by default:** Proper ARIA attributes (`aria-label`, `aria-expanded`, `aria-pressed`, `aria-live`, `role="progressbar"`), visible focus outlines, semantic landmarks, and full `prefers-reduced-motion` support.
- **AI-assisted development:** Website structure, copy refinements, alternate AI-written bios, layout polish, and code documentation (`CLAUDE.md`) were crafted with AI coding assistants and reviewed for accuracy.

---

## Screenshots

### 01. Personal Portfolio - Hero Section

![01. Personal Portfolio - Hero Section](screenshots/01.%20Personal%20Portfolio%20-%20Hero%20Section.jpg)

### 02. Personal Portfolio - About Me

![02. Personal Portfolio - About Me](screenshots/02.%20Personal%20Portfolio%20-%20About%20Me.jpg)

### 03. Personal Portfolio - Skills

![03. Personal Portfolio - Skills](screenshots/03.%20Personal%20Portfolio%20-%20Skills.jpg)

### 04. Personal Portfolio - Education & Experience

![04. Personal Portfolio - Education & Experience](screenshots/04.%20Personal%20Portfolio%20-%20Education%20%26%20Experience.jpg)

### 05. Personal Portfolio - Projects

![05. Personal Portfolio - Projects](screenshots/05.%20Personal%20Portfolio%20-%20Projects.jpg)

### 06. Personal Portfolio - Contact

![06. Personal Portfolio - Contact](screenshots/06.%20Personal%20Portfolio%20-%20Contact.jpg)

### 07. Personal Portfolio - Dark Theme

![07. Personal Portfolio - Dark Theme](screenshots/07.%20Personal%20Portfolio%20-%20Dark%20Theme.jpg)

---

## Featured Portfolio Projects

The `#projects` section showcases **3 full-stack and backend web development projects** built during the **OSTAD Batch 12** course (`Full Stack Web Development with Python, Django, React, AI`). The page also dynamically generates **interactive technology filter buttons** (`All`, `Django`, `Python`, `JavaScript`, `PostgreSQL`, `React`) with live project counts directly from each card's technology stack.

### 1. Campus - Lost Found

| Field               | Details                                                                                                         |
| :------------------ | :-------------------------------------------------------------------------------------------------------------- |
| **Course / Module** | OSTAD Batch 12 — Module 08                                                                                      |
| **Tech Stack**      | `Django`, `React`, `PostgreSQL`                                                                                 |
| **Source Code**     | [View on GitHub](https://github.com/KawsarShajib/Ostad-Batch12-Assignment/tree/main/Module_08/campus_lostfound) |
| **Live Demo**       | _Placeholder (`#`) — deployment URL can be added in `index.html`_                                               |

**Description:**  
A Django-powered web application designed to help campus communities report, search, and recover lost and found items. Combines a structured Django backend and PostgreSQL database with a React frontend to manage item reporting and discovery efficiently.

**Filter Tags Detected Automatically:** `Django`, `React`, `PostgreSQL`

---

### 2. News Blog

| Field               | Details                                                                                                      |
| :------------------ | :----------------------------------------------------------------------------------------------------------- |
| **Course / Module** | OSTAD Batch 12 — Module 10                                                                                   |
| **Tech Stack**      | `Python`, `Django`, `JavaScript`                                                                             |
| **Source Code**     | [View on GitHub](https://github.com/KawsarShajib/Ostad-Batch12-Assignment/tree/main/Module_10/advanced_blog) |
| **Live Demo**       | _Placeholder (`#`) — deployment URL can be added in `index.html`_                                            |

**Description:**  
An advanced news and article blogging platform organized around timely content across multiple categories, including **Business**, **Politics**, **Sports**, **Nature**, **Science**, and **Health**. Built with Python and Django on the backend and enhanced with JavaScript on the client side.

**Filter Tags Detected Automatically:** `Python`, `Django`, `JavaScript`

---

### 3. Property Rental Management

| Field               | Details                                                                                                        |
| :------------------ | :------------------------------------------------------------------------------------------------------------- |
| **Course / Module** | OSTAD Batch 12 — Module 11                                                                                     |
| **Tech Stack**      | `Python`, `Django`                                                                                             |
| **Source Code**     | [View on GitHub](https://github.com/KawsarShajib/Ostad-Batch12-Assignment/tree/main/Module_11/property-rental) |
| **Live Demo**       | _Placeholder (`#`) — deployment URL can be added in `index.html`_                                              |

**Description:**  
A Django-based property rental management platform connecting property owners and tenants. Property owners can publish rental listings, while prospective tenants can search available properties, submit rental requests, and leave reviews once their request is accepted.

**Filter Tags Detected Automatically:** `Python`, `Django`

---

### Project Comparison Overview

|  #  | Project                        | Primary Focus                                        | Tech Stack                 | Repository                                                                                                 |
| :-: | :----------------------------- | :--------------------------------------------------- | :------------------------- | :--------------------------------------------------------------------------------------------------------- |
|  1  | **Campus - Lost Found**        | Full-stack lost & found item reporting for campuses  | Django, React, PostgreSQL  | [Module 08](https://github.com/KawsarShajib/Ostad-Batch12-Assignment/tree/main/Module_08/campus_lostfound) |
|  2  | **News Blog**                  | Multi-category news & articles publishing platform   | Python, Django, JavaScript | [Module 10](https://github.com/KawsarShajib/Ostad-Batch12-Assignment/tree/main/Module_10/advanced_blog)    |
|  3  | **Property Rental Management** | Two-sided rental listing, requests & review workflow | Python, Django             | [Module 11](https://github.com/KawsarShajib/Ostad-Batch12-Assignment/tree/main/Module_11/property-rental)  |

> **How to add a new project:** Add a new `<article class="card">` block inside `#projects .grid` with an optional `data-tags="Tag1, Tag2"` attribute (or a `.stack` paragraph with comma-separated technologies). `js/script.js` automatically reads the tags, rebuilds the filter pills, and updates the live result count.

---

## Portfolio Sections & Content

### Hero Section (`#home`)

- Displays the brand header logo (`assets/logo_2.png`), name (**Kawsar Ahmed**), title (**A FullStack Web Developer.**), and circular portrait (`assets/profile.jpg`) with a glowing accent ring and automatic `KA` initials fallback if the image fails to load.
- **Primary Bio (AI-assisted):**
  > I build web applications with Python, Django and React, design interfaces that are easy to use, and share what I learn so others can build too.
- **Alternate AI-Written Bios (from `README.md`):**
  - _FullStack developer and designer turning ideas into clear, working web apps._
  - _I code with Python, Django and React, then explain what I learned._
- **CTA Buttons:** `Hire me` (`#contact`), `View projects` (`#projects`), and `Download CV` (`assets/Kawsar_Ahmed_CV.pdf` with visual confirmation feedback).

### About Me (`#about`)

- Introduces **Kawsar Ahmed Shajib**, FullStack web developer and Freelancer.
- Covers **Background** (FullStack Web Development and Design, interest in Networking and Cyber Security), **Interests** (Web applications, UI design, AI features, Networking and Cyber Security), and **Career Goal** (growing into a FullStack engineer who ships reliable products and mentors new developers).

### Skills (`#skills`)

Organized into three cards using `<label data-level="0-100">` elements that `js/script.js` enhances into accessible, scroll-animated progress bars with staggered counters and sheen effects:

| Category                       | Skill             | Proficiency (`data-level`) |
| :----------------------------- | :---------------- | :------------------------: |
| **Frontend**                   | HTML & CSS        |           `85%`            |
| **Frontend**                   | JavaScript        |           `75%`            |
| **Frontend**                   | React             |           `70%`            |
| **Backend**                    | Python            |           `80%`            |
| **Backend**                    | Django            |           `75%`            |
| **Backend**                    | REST APIs & SQL   |           `65%`            |
| **Design, Tools & Networking** | UI design         |           `70%`            |
| **Design, Tools & Networking** | Git & GitHub      |           `75%`            |
| **Design, Tools & Networking** | Networking (CCNA) |           `65%`            |

_(Skill levels represent self-ratings defined via `data-level` attributes in `index.html` and can be updated anytime without touching CSS or JS.)_

### Education, Experience & Certifications (`#education`)

- **Education:**
  - **MPB** — DU, `2015`
  - **B.Sc (CEP)** — SUST, `2007`
  - **HSC** — Notre Dame College, `2002`
  - **SSC** — BAF Shaheen College, `2000`
- **Experience:**
  - **Credit Risk & Operations Analyst** — Sonali Bank PLC (`2011 – Present`)
    - Workflow & Process Automation (loan tracking, portfolio monitoring, regulatory reporting)
    - Data Analysis & Risk Modeling (borrower risk assessments, credit appraisals, SQL validation)
    - System & Security Compliance (loan sanctioning, digital documentation, access controls, cybersecurity/regulatory compliance)
    - Cross-Functional Technical Liaison (collaborating with IT and operations on reporting bottlenecks and internal tool requirements)
- **Training & Certifications:**
  - **Full Stack Web Development with Python, Django, React, AI** — OSTAD, `2026`
  - **CCNA** — Cisco Networking Academy, `2004`

### Contact (`#contact`)

- Direct contact info: email (`kawsar117@gmail.com`) and phone (`+8801716192030`).
- Inline SVG social media icons (duplicated in the footer): **LinkedIn**, **GitHub**, **Facebook**, **Twitter / X**, **Instagram**, and **YouTube**.
- **Contact Form:** Builds a pre-filled `mailto:` link on submit and opens the visitor's default email client. Because the site is purely static with no backend, it intentionally displays an honest prompt (_"Press send in your email app. If nothing opened, write to kawsar117@gmail.com."_) instead of a fake "Message sent" alert.

---

## Assignment Requirements Coverage (F01–F10)

Cross-referenced against `Assignment.txt` and `CLAUDE.md`:

|   ID    | Requirement                    | Status | Implementation                                                                                              |
| :-----: | :----------------------------- | :----: | :---------------------------------------------------------------------------------------------------------- |
| **F01** | Project Structure Generation   |  Done  | Clean separation of `index.html`, `css/style.css`, `js/script.js`, `assets/`, and `screenshots/`            |
| **F02** | Hero Section                   |  Done  | `#home` — name, title, profile photo with fallback, AI-written intro, CTA buttons + Download CV             |
| **F03** | About Me Section               |  Done  | `#about` — personal intro, background, interests, career goal                                               |
| **F04** | Skills Section                 |  Done  | `#skills` — 3 categorized cards with animated progress bars (`data-level`)                                  |
| **F05** | Education & Experience Section |  Done  | `#education` — academic timeline, current role at Sonali Bank PLC, OSTAD & CCNA certifications              |
| **F06** | Projects Showcase              |  Done  | `#projects` — 3 detailed projects with tech stacks & GitHub links _(live demo URLs pending)_                |
| **F07** | Contact Section                |  Done  | `#contact` — email, phone, social icons (LinkedIn, GitHub, Facebook, X, Instagram, YouTube), `mailto:` form |
| **F08** | Theme & Design Customization   |  Done  | CSS variables, Google Fonts, smooth scrolling, hover effects, light/dark themes                             |
| **F09** | Responsive Design              |  Done  | Desktop, tablet (`≤900px`), and mobile (`≤700px`) layouts with collapsible `#menu` navigation               |
| **F10** | Final Review & Deployment      |  Done  | Deployed live on Netlify (`https://personal-portfolio-kawsar.netlify.app/`) and pushed to GitHub            |

---

## Bonus Features

| Bonus Feature (from `Assignment.txt` / `README.md`) |       Status       | Notes                                                                                                                                       |
| :-------------------------------------------------- | :----------------: | :------------------------------------------------------------------------------------------------------------------------------------------ |
| **Dark / Light Mode**                               |    Implemented     | Respects `prefers-color-scheme`, saves preference in `localStorage`, and pre-applies theme in `<head>` to prevent flash of unstyled content |
| **Download CV Button**                              |    Implemented     | Native PDF download (`assets/Kawsar_Ahmed_CV.pdf`) with animated checkmark feedback (`Download started`)                                    |
| **Animated Skills Section**                         |    Implemented     | `IntersectionObserver`-triggered card reveal, staggered bar fill, eased percentage counter, and sheen animation                             |
| **Project Filtering**                               |    Implemented     | Dynamic technology filter pills generated from card stacks/tags with `aria-pressed` states and live result count                            |
| **Scroll Animations**                               |    Implemented     | Smooth anchor scrolling (`scroll-behavior: smooth`) and scroll-triggered `#skills` entry animations                                         |
| **AI-Powered Bio Generation**                       |    Implemented     | AI-written hero introduction plus alternate bios documented in `README.md` (no client-side API keys exposed)                                |
| **Custom Cursor Animation**                         | Planned / Optional | Listed in `README.md` as a bonus idea; not currently implemented in CSS/JS                                                                  |

---

## Technical Architecture & Design System

### Color Tokens (`css/style.css`)

| Variable   | Light Mode | Dark Mode | Usage                                             |
| :--------- | :--------: | :-------: | :------------------------------------------------ |
| `--bg`     | `#f5f8fc`  | `#0f1a30` | Page background & sticky header                   |
| `--card`   |   `#fff`   | `#172541` | Cards, inputs, filter pills, toggle button        |
| `--ink`    | `#14213d`  | `#eaf0fb` | Primary text                                      |
| `--muted`  | `#4d5b76`  | `#b3c0da` | Secondary text, labels, stack tags, footer        |
| `--accent` | `#1f4fd8`  | `#8fb0ff` | Links, buttons, progress bars, active filters     |
| `--on`     |   `#fff`   | `#0f1a30` | Text rendered on `--accent` surfaces              |
| `--mark`   | `#ffc83d`  | `#ffc83d` | Highlights, focus rings, timeline bar, photo glow |
| `--edge`   | `#d5deed`  | `#2c3c60` | Borders, dividers, progress bar tracks            |

### Typography & Responsive Breakpoints

- **Headings & Logo:** `Bricolage Grotesque` (weights `500`, `800`) with `system-ui, sans-serif` fallback.
- **Body Copy:** `Source Sans 3` (weights `400`, `600`) with `system-ui, sans-serif` fallback.
- **Breakpoints:**
  - `> 900px` — Desktop (2-column hero & grids; 3-column skills/projects; `1fr 2.2fr 1fr` education/experience/certifications)
  - `≤ 900px` — Tablet (2-column grids; Experience spans full width across the row)
  - `≤ 700px` — Mobile (single-column stack; collapsible `#menu` drawer navigation)
- **Motion Sensitivity:** `@media (prefers-reduced-motion: reduce)` disables smooth scroll, transitions, and animations while displaying final skill bar values immediately.

### JavaScript Modules (`js/script.js`)

1. **Theme Toggle:** Syncs button label/ARIA text with `data-theme`, persists choice in `localStorage`, and reacts to OS theme changes when no manual override is saved.
2. **Mobile Navigation:** Toggles `.open` on `#nav`, updates `aria-expanded`, and auto-closes when any nav link is clicked.
3. **Skill Bar Enhancement:** Converts each `<label data-level="N">` into a label row + animated percentage readout + `role="progressbar"` fill triggered once by `IntersectionObserver`.
4. **Project Filter Toolbar:** Parses `data-tags` or `.stack` text from every `article.card`, sorts tags by frequency then alphabetically, injects pill buttons, animates matching cards on switch, and updates an `aria-live="polite"` status count.
5. **CV Download Feedback:** Temporarily switches `#download-cv` into `.is-downloading` state for `2.2s` without interrupting the browser's native PDF download.
6. **Contact Form Handler:** Encodes form inputs into a `mailto:` URI to open the visitor's email client safely with no server.
7. **Footer Year:** Populates `#year` automatically with the current year.

---

## Folder Structure

```text
personal-portfolio-simple/
├── index.html                                           # Single-page markup & all portfolio sections
├── css/
│   └── style.css                                        # Theme tokens, layout, animations & media queries
├── js/
│   └── script.js                                        # Theme toggle, menu, skill bars, filters, form
├── assets/
│   ├── Kawsar_Ahmed_CV.pdf                              # Downloadable resume/CV PDF
│   ├── logo_1.jpg                                       # Alternate logo asset
│   ├── logo_2.png                                       # Active header logo
│   └── profile.jpg                                      # Hero profile portrait
├── screenshots/
│   ├── 01. Personal Portfolio - Hero Section.jpg
│   ├── 02. Personal Portfolio - About Me.jpg
│   ├── 03. Personal Portfolio - Skills.jpg
│   ├── 04. Personal Portfolio - Education & Experience.jpg
│   ├── 05. Personal Portfolio - Projects.jpg
│   ├── 06. Personal Portfolio - Contact.jpg
│   └── 07. Personal Portfolio - Dark Theme.jpg
├── Assignment.txt                                       # Original course assignment specification
├── CLAUDE.md                                            # Developer & AI assistant repository guidelines
├── README.md                                            # Original concise setup & submission notes
└── README_2.md                                          # Detailed portfolio & projects documentation
```

---

## Run & Verify Locally

1. **Direct open:** Double-click `index.html` to open it in any modern browser.
2. **Local HTTP server (recommended):**
   ```bash
   python -m http.server 8000
   ```
   _(On macOS/Linux you can use `python3 -m http.server 8000`.)_ Then visit `http://localhost:8000`.
3. **Check JavaScript syntax:**
   ```bash
   node --check js/script.js
   ```
4. **Manual responsive & theme checklist:** Test at approximately `375px` (mobile), `768px` (tablet), and `1280px` (desktop) in both light and dark modes. Confirm all navigation links, project filters, the CV download, and the contact form draft behave cleanly.

---

## Deployment (Netlify)

The portfolio is deployed as a static site on **Netlify**:

- **Live URL:** https://personal-portfolio-kawsar.netlify.app/
- **Build command:** _None (static HTML/CSS/JS)_
- **Publish directory:** `/` (repository root)

Because the site uses relative asset paths (`css/style.css`, `js/script.js`, `assets/...`) and zero build dependencies, pushing updates to the linked GitHub repository (or dragging the folder into Netlify Drop) deploys changes immediately. It is also directly compatible with **GitHub Pages** and **Vercel**.

---

## Customization & Open Items

Suggested final polish items identified from reviewing the repository:

- [ ] Add live demo URLs for the 3 featured projects (replace `#` in `index.html`) once each app is hosted.
- [ ] Update the **Twitter / X** social link in `#contact` and the footer (currently `https://twitter.com` placeholder) with the real profile URL.
- [ ] Consider switching the hardcoded `.role` color (`#1f4fd8`) in `css/style.css` to `var(--accent)` so it retains strong contrast in dark mode.
- [ ] Fix minor typos in `index.html` (`Key Responsibilites`, `Healths`, and the extra `</br>` closing tag after the phone number).
- [ ] Keep `assets/Kawsar_Ahmed_CV.pdf` updated whenever experience, skills, or projects change.
- [ ] Optionally implement a custom cursor animation if you want to check off the final bonus item listed in `README.md` (or remove it from `README.md`).

---

## Contact & Social Links

- **Email:** [kawsar117@gmail.com](mailto:kawsar117@gmail.com)
- **Phone:** `+8801716192030`
- **LinkedIn:** [kawsar-ahmed-shajib](https://www.linkedin.com/in/kawsar-ahmed-shajib-b451b6212/)
- **GitHub:** [KawsarShajib](https://github.com/KawsarShajib)
- **YouTube:** [@KawsarShajib](https://www.youtube.com/@KawsarShajib)
- **Facebook:** [kawsar.shajib](https://facebook.com/kawsar.shajib/)
- **Instagram:** [kawsar_shajib](https://www.instagram.com/kawsar_shajib/)
- **Live Portfolio:** [personal-portfolio-kawsar.netlify.app](https://personal-portfolio-kawsar.netlify.app/)
