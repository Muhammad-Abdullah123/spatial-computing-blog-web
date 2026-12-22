# Spatial Computing // Core

An interactive, dark-themed educational website exploring the technologies behind **spatial computing** — from hardware and sensing to spatial mapping, optics, gesture interfaces, and immersive audio.

> Explore the project locally by opening `blog.html`. The site is built with static HTML, CSS, and JavaScript, with selected interactive experiences powered by browser APIs and external libraries.

<p align="center">
  <a href="https://github.com/Muhammad-Abdullah123/spatial-computing-blog-web">
    <img src="https://img.shields.io/badge/Project-Spatial%20Computing-07111f?style=for-the-badge&logo=github&logoColor=white" alt="Spatial Computing project">
  </a>
  <img src="https://img.shields.io/badge/HTML5-Structure-e34f26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5">
  <img src="https://img.shields.io/badge/CSS3-Interface-1572b6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3">
  <img src="https://img.shields.io/badge/JavaScript-Interactions-f7df1e?style=for-the-badge&logo=javascript&logoColor=111111" alt="JavaScript">
</p>

## Contents

- [Project overview](#-project-overview)
- [Explore the experience](#-explore-the-experience)
- [Technology stack](#-technology-stack)
- [Run locally](#-run-locally)
- [Project structure](#-project-structure)
- [Browser and permissions](#-browser-and-permissions)
- [Accessibility and performance](#-accessibility-and-performance)
- [Known limitations](#-known-limitations)
- [Future improvements](#-future-improvements)
- [Contributing](#-contributing)
- [Author](#-author)

## 🌌 Project overview

Spatial Computing // Core is a multi-page learning experience designed to make spatial-computing concepts easier to explore. It combines concise educational content with interactive visual elements, including animated backgrounds, 3D scenes, hover details, and hand-tracking experiments.

The project focuses on these areas:

| Area | What you can explore |
| --- | --- |
| Spatial computing | Introduction to immersive digital experiences |
| Hardware and sensing | Sensors, LiDAR concepts, gesture cameras, and spatial audio |
| Software and mapping | Spatial mapping, object recognition, and tracking concepts |
| Optics and displays | Visual systems and immersive display concepts |
| User interfaces | Gesture-driven and context-aware interface concepts |
| Hand tracking | A camera-based hand landmark interaction demo |
| Spatial audio | An interactive browser-generated stereo positioning demo |

## 🧭 Explore the experience

Start with the landing page, then use the platform navigation to explore each topic.

| Page | Purpose |
| --- | --- |
| `blog.html` | Main landing page and project introduction |
| `slider.html` | 3D carousel for navigating the topic areas |
| `hardware.html` | Interactive hardware and sensor visualization |
| `software-brain.html` | 3D software-mapping processor visualization |
| `optics.html` | Optics and display visualization |
| `gen-user.html` | Next-generation user-interface concepts |
| `virtual-moving.html` | Camera-based hand-tracking experiment |
| `audio.html` | Interactive spatial-audio positioning demo |

## 🧰 Technology stack

- **HTML5** — page structure and semantic content.
- **CSS3** — responsive layouts, glassmorphism, transitions, and animations.
- **Vanilla JavaScript** — page interactions and animation logic.
- **Canvas API** — animated particle and background effects.
- **Three.js** — selected 3D scenes.
- **MediaPipe Hands** — hand landmark tracking in the camera experiment.
- **GSAP** — animation support on the optics experience where loaded.

Some libraries are loaded from CDNs, so an internet connection is required for those experiences.

## 🚀 Run locally

This is a static website. No package installation or build command is required for the current project structure.

### Option 1: VS Code Live Server

1. Clone or download this repository.
2. Open the project folder in Visual Studio Code.
3. Start the folder with the **Live Server** extension.
4. Open `blog.html` in the browser.

### Option 2: Python local server

From the project root, run:

```bash
python -m http.server 5500
```

Then visit:

```text
http://localhost:5500/blog.html
```

If your system uses the `python3` command, run `python3 -m http.server 5500` instead.

## 📁 Project structure

```text
spatial-computing-blog-web/
├── README.md
├── package.json
├── responsive-accessibility.css
├── test/
│   └── site.test.mjs
├── .github/
│   └── workflows/
│       └── site-quality.yml
├── blog.html
├── slider.html
├── hardware.html
├── software-brain.html
├── optics.html
├── gen-user.html
├── virtual-moving.html
├── audio.html
├── blog2.css
├── blogp1.css
├── blogp3.css
└── image and visual assets
```

The project currently uses individual HTML pages and stylesheets rather than a framework-based application structure.

## ♿ Responsive and accessible UX

A shared `responsive-accessibility.css` layer keeps navigation, content widths, focus states, skip links, touch targets, and reduced-motion preferences consistent across pages. The carousel also supports keyboard arrow navigation and removes inactive slides from keyboard focus. The camera and 3D demonstrations still depend on browser capabilities and should be checked on real devices before production use.

## 🧪 Quality checks

The project includes a dependency-free Node.js validation suite for core page structure, responsive stylesheet loading, skip-link targets, duplicate IDs, image alternative text, local references, and key interactive controls.

```bash
npm test
# or
npm run validate
```

These checks are static regression checks. They do not replace visual testing in browsers, assistive-technology testing, or real-device camera testing.

## 🌐 Browser and permissions

- Use a current version of Chrome, Edge, Firefox, or Safari.
- Keep JavaScript enabled for interactive features.
- The hand-tracking page needs camera permission. Run it on `localhost` or an HTTPS origin; browsers generally restrict camera access on insecure origins.
- The spatial-audio demo requires a browser that supports the Web Audio API. Start audio with the page's button; browsers do not allow audio playback to begin automatically.
- External CDN libraries and remote assets require an active internet connection.

## ♿ Accessibility and performance

The project is being improved with responsive layouts, keyboard-friendly controls, clearer labels, and reduced-motion considerations. 3D effects and camera processing can be demanding on older devices; close unused demo tabs and disable camera access when finished.

## ⚠️ Known limitations

- This is an educational front-end demonstration, not a production spatial-computing platform.
- Camera-based tracking quality depends on lighting, camera quality, browser support, and user permission.
- Automated static regression checks are available through `npm test`; full browser-based visual, accessibility, and device testing remains a separate manual step.
- A production deployment URL and project license have not been specified in this repository.

## 🛠️ Future improvements

- Complete visual QA at 320px, 375px, 768px, 1024px, and wide desktop breakpoints.
- Add full HTML validation and browser-based accessibility checks.
- Improve reduced-motion support and keyboard access for remaining interactive hotspots.
- Add real project screenshots and a short demo video.
- Add a clear license and contribution guidelines before accepting external contributions.

## 🤝 Contributing

Suggestions and bug reports are welcome.

1. Fork the repository.
2. Create a feature branch: `git checkout -b feature/your-improvement`.
3. Make a focused change and test it in a browser.
4. Commit with a descriptive message.
5. Open a pull request with screenshots or reproduction steps when relevant.

Please avoid committing API keys, private credentials, or personal camera footage.

## 👨‍💻 Author

**M. Abdullah**  
Web Designer & Frontend Developer

- GitHub: [Muhammad-Abdullah123](https://github.com/Muhammad-Abdullah123)
- Repository: [spatial-computing-blog-web](https://github.com/Muhammad-Abdullah123/spatial-computing-blog-web)

---

<p align="center">
  <strong>Explore the space between the physical and digital worlds.</strong>
</p>
