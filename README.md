# Recio Personal Profile — React.js App

A modern personal profile web application built with **React.js**, **React Router v6**, and **Bootstrap 5**. Features a green dark-mode color palette with a sleek, minimal aesthetic.

---

## 📁 File Structure

```
recio-personal-profile/
├── public/
│   └── index.html              ← Updated (Bootstrap CDN + Google Fonts)
└── src/
    ├── components/
    │   ├── NavBar.js           ← NEW — Sticky navbar with active links
    │   ├── Home.js             ← NEW — Welcome page with stats + tech stack
    │   ├── About.js            ← NEW — Timeline, hobbies section
    │   ├── Skills.js           ← NEW — Skill bars by category
    │   ├── Contact.js          ← NEW — Contact form with validation
    │   └── SubmissionSuccess.js← NEW — Success page after form submit
    ├── App.js                  ← Updated — Router + layout
    ├── App.css                 ← Updated — Component & layout styles
    ├── index.css               ← Updated — CSS variables, global reset
    └── index.js                ← Updated — React entry point
```

---

## 🚀 Setup & Installation

### 1. Install dependencies

```bash
cd recio-personal-profile
npm install react-router-dom
```

> **Note:** Bootstrap is loaded via CDN in `public/index.html` — no `npm install bootstrap` needed.
> React Bootstrap is used for components (ProgressBar, Form, Button, etc.):

```bash
npm install react-bootstrap
```

### 2. Run the app

```bash
npm start
```

The app will open at `http://localhost:3000`.

---

## 📄 Pages

| Route | Component | Description |
|-------|-----------|-------------|
| `/` | `Home` | Welcome message, intro, career goal, tech stack |
| `/about` | `About` | Background, education timeline, hobbies |
| `/skills` | `Skills` | Skill bars grouped by category + other skills |
| `/contact` | `Contact` | Form with validation → success page |

---

## 🎨 Design System

- **Color palette:** Green dark mode (`#0a1a0c` background, `#00e676` accent)
- **Fonts:** Space Mono (display) + DM Sans (body)
- **Bootstrap 5** via CDN + `react-bootstrap` for components
- **Bootstrap Icons** for all iconography

---

## ✅ Features

- [x] React Router v6 navigation
- [x] Form validation with error messages
- [x] `SubmissionSuccess` component on form submit
- [x] React state for form data
- [x] Responsive (mobile-friendly)
- [x] Sticky glassmorphism navbar
- [x] CSS animations (fadeUp, glow pulse)
- [x] Active route highlighting
- [x] 404 fallback route