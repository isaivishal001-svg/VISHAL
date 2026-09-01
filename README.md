# Isai Vishal – Modern Developer & IoT Portfolio

A modern, responsive, high-performance single-page portfolio website designed and built for **Isai Vishal** (Computer Science Engineering Student | Full-Stack & IoT Developer).

## 🌟 Features

- **Cyber Slate & Navy Theme**: Deep dark backgrounds with customizable glowing accents (**Teal**, **Electric Cyan**, **Emerald Green**, and **Cyber Violet**).
- **Interactive Particle Background**: 60fps Canvas constellation particle engine with mouse repulsion and link physics.
- **Glassmorphism UI**: Backdrop blur, subtle gradient borders, and micro-interactions.
- **Sticky Glass Navbar**: Scroll-spy navigation, dynamic top progress bar, theme accent selector, and responsive mobile drawer.
- **Hero Terminal Widget**: Interactive live telemetry preview showing ESP32 code and sensor stats with typing animation.
- **Categorized Skills Matrix**: Grid with inline SVGs for Languages (C++, JS, C, Python, SQL), Frameworks (React, NodeJS, HTML/CSS, Bootstrap), Tools (MySQL, VS Code, Git, GitHub, Arduino/ESP32), and Soft Skills, complete with real-time search and category filtering.
- **Featured Projects**:
  - **Soil Fertility Monitoring System (ESP32 & IoT)** with an **Interactive Live In-Browser IoT Telemetry Simulator** (real-time gauges, soil moisture & temperature sliders, 60fps telemetry sparkline graph, and water pump relay toggle!).
  - **Python Programming Community Project** with curriculum breakdown and educational impact metrics.
  - **Modern Portfolio Web Showcase**.
- **Certifications & Achievements**: Credential cards with verified badges (Infosys Springboard Python, Saylor Academy CS105, Neo Colab).
- **Education Timeline**: Vertical glowing timeline detailing B.Tech CSE at Lovely Professional University (LPU), Intermediate, and 10th standard.
- **Interactive Contact Hub**: Direct cards, instant "Copy Email" with custom toast notification, downloadable vCard (`.vcf`), and responsive message form.
- **Zero Dependencies**: Pure HTML5, CSS3, and ES6+ JavaScript. Loads instantly with 100 Lighthouse performance.

---

## 🚀 Quick Start & Local Preview

You can open `index.html` directly in any modern web browser or run a simple local web server:

### Using Python:
```bash
# Python 3
python -m http.server 8000
```
Then visit [http://localhost:8000](http://localhost:8000).

---

## 📁 Project Structure

```
portfolio 2/
├── index.html              # Main semantic HTML structure & modals
├── favicon.svg             # Custom modern SVG monogram favicon
├── README.md               # Documentation
└── assets/
    ├── css/
    │   ├── variables.css   # Color palette tokens, themes (Teal, Cyan, Emerald, Violet)
    │   ├── base.css        # Global resets, typography, container, glow layers
    │   ├── components.css  # Navbar, hero terminal, skill cards, IoT modal, timeline
    │   ├── animations.css  # Keyframes, hover glows, IntersectionObserver reveals
    │   └── responsive.css  # Media queries for mobile, tablet, and widescreen
    └── js/
        ├── particles.js    # Canvas particle constellation engine
        ├── navigation.js   # Sticky navbar, scroll-spy, top progress bar, mobile drawer
        ├── skills.js       # Skills category tabs and live search filter
        ├── projects.js     # Projects filter & Soil Fertility IoT live simulation
        ├── contact.js      # Form validation, email copy toast, vCard generator
        └── main.js         # Theme switcher, scroll reveal observer, typing effect
```

---

## 🎨 Customizing Theme Accents

The website includes built-in accent presets. To switch the default theme, modify the `data-theme` attribute on the `<html>` tag in `index.html`:
- `data-theme="teal"` (Default Teal & Cyan)
- `data-theme="cyan"` (Electric Cyan)
- `data-theme="emerald"` (Emerald Green)
- `data-theme="violet"` (Cyber Violet)

---

## 🌐 Deployment

### GitHub Pages
1. Push this repository to GitHub.
2. Go to **Settings** > **Pages**.
3. Under **Branch**, select `main` (or `master`) and folder `/ (root)`.
4. Click **Save**. Your site will be live instantly!

### Vercel / Netlify
Drag and drop this project folder directly onto [Netlify Drop](https://app.netlify.com/drop) or import into [Vercel](https://vercel.com) for zero-config instant deployment.
