# Yogesh Raj — Personal Engineering Portfolio (2026 Edition)

> Production-grade personal portfolio and developer telemetry platform for **Yogesh Raj**, Software Engineer & AI/ML Developer.

[![Live Website](https://img.shields.io/badge/Live-yogesh--pandey090.github.io-f59e0b?style=for-the-badge&logo=github)](https://yogesh-pandey090.github.io/yogesh-portfolio/)
[![LeetCode Solved](https://img.shields.io/badge/LeetCode-85%20Solved%20(Java)-ffa116?style=for-the-badge&logo=leetcode)](https://leetcode.com/u/Yogesh_090/)
[![HackerRank Badge](https://img.shields.io/badge/HackerRank-Java%20Proficiency-2ec866?style=for-the-badge&logo=hackerrank)](https://www.hackerrank.com/profile/yp673179)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Yogesh%20Raj-0a66c2?style=for-the-badge&logo=linkedin)](https://www.linkedin.com/in/yogesh090/)

---

## 🌟 Key Highlights

- **Linear & Vercel Aesthetic**: Dark-first canvas with fine hairline borders, layered surfaces, curated typography (`Plus Jakarta Sans` + `JetBrains Mono`), and amber/emerald telemetry indicators.
- **Interactive Developer Terminal (`yr-cli v2.6.0`)**: Built-in CLI in the hero section supporting live commands (`help`, `skills`, `projects`, `stats`, `about`, `education`, `contact`, `clear`, `cat resume`, `sudo`, `ai`) with toggleable `YogeshProfile.java` snapshot.
- **Proof of Work Live Telemetry Dashboard**:
  - **LeetCode (`Yogesh_090`)**: Live API syncing 85 solved problems (68 Easy, 17 Medium; 84 in Java) with recent submissions feed.
  - **GitHub (`yogesh-pandey090`)**: 22 public repositories with commit heatmap visualization.
  - **HackerRank (`yp673179`)**: Verified Java Language Proficiency Badge.
  - **GeeksforGeeks**: Transparent verification status.
  - LocalStorage caching with Stale-While-Revalidate (SWR) and manual "Refresh Metrics" trigger.
- **Signature Projects & Case Study Modal**: Featured projects with deep-dive modals detailing Problem, Architecture, Tech Stack, Challenges, and Key Learnings.
- **Ask Yogesh AI Assistant**: Floating AI orb and mobile bottom sheet with factual local RAG knowledge base and serverless `/api/chat` hook.
- **Motion Design System**: GPU-accelerated scroll reveals, desktop-only custom cursor with hover magnetics, and ticker animations with strict `prefers-reduced-motion` compliance.

---

## 🏗️ Architecture & Tech Stack

```
yogesh-portfolio/
├── index.html                  # Semantic, Accessible, SEO & OpenGraph Document
├── favicon.svg                 # SVG Monogram Favicon
├── robots.txt & sitemap.xml    # SEO Directives
├── new_resume.pdf              # Verified Resume PDF
├── yogeshh.jpeg                # High-Resolution Portrait Asset
│
├── css/
│   ├── tokens.css              # Design Tokens & CSS Custom Properties
│   ├── base.css                # Base Reset, Ambient Atmosphere & Custom Cursor
│   ├── components.css          # Badges, Buttons, Cards, Modals, Status Pills
│   ├── sections.css            # Hero, About, Education, Skills, Projects, Dashboard, Contact
│   ├── ai-assistant.css        # AI Floating Launcher, Chat Window, Suggested Prompts
│   └── animations.css          # Motion System, Keyframes & Reduced Motion Overrides
│
├── js/
│   ├── config.js               # Central Portfolio Knowledge Base
│   ├── api/
│   │   ├── github.js           # Live GitHub Repos & Heatmap Fetcher
│   │   ├── leetcode.js         # Live LeetCode Stats & Submissions Fetcher
│   │   ├── hackerrank.js       # Live HackerRank Badge Fetcher
│   │   └── gfg.js              # GFG Fallback Service
│   ├── modules/
│   │   ├── motion.js           # Cursor, Magnetic Physics, Scroll Reveals, Counters
│   │   ├── hero-terminal.js    # Interactive Developer Terminal Engine
│   │   ├── projects.js         # Featured Projects & Case Study Modal Engine
│   │   ├── dashboard.js        # Proof of Work Dashboard Synchronizer
│   │   ├── ai-assistant.js     # Ask Yogesh AI Reasoning Engine
│   │   ├── contact.js          # Form Validation & Copy-to-Clipboard Utilities
│   │   └── cert-modal.js       # Credentials Preview Modal
│   └── main.js                 # Master Application Bootstrapper
│
└── api/                        # Optional Serverless Proxies (Vercel / Netlify)
    ├── chat.js                 # AI Assistant Serverless Proxy
    └── leetcode.js             # LeetCode GraphQL Proxy
```

---

## 🚀 Deployment

### GitHub Pages (Default & Active)
The frontend is built with pure Vanilla HTML5, CSS3, and ES6+ Modules with zero build steps required. Simply push to branch `main` and enable GitHub Pages on repository settings.

### Vercel / Netlify (Optional Serverless Functions)
If deploying to Vercel or Netlify, the serverless endpoints in `/api/chat.js` and `/api/leetcode.js` will automatically activate.
Configure the following optional environment variables in your deployment dashboard:
- `GEMINI_API_KEY`: (Optional) Connects Ask Yogesh AI directly to Google Gemini 1.5 Flash.

---

## 📬 Contact & Profiles

- **Email**: [yp673179@gmail.com](mailto:yp673179@gmail.com)
- **Phone**: +91 8521546259
- **LinkedIn**: [linkedin.com/in/yogesh090](https://www.linkedin.com/in/yogesh090/)
- **GitHub**: [github.com/yogesh-pandey090](https://github.com/yogesh-pandey090)
- **LeetCode**: [leetcode.com/u/Yogesh_090/](https://leetcode.com/u/Yogesh_090/)
