# Premium UI/UX Designer Portfolio Template

A visually stunning, self-contained single-page portfolio landing page template designed for UI/UX designers, creative directors, and digital artists. This project is built entirely on vanilla web technologies, featuring a premium dark-slate aesthetic, glowing emerald green highlights, glassmorphic UI elements, and smooth interactive animations.

---

## 🎨 Visual Preview & Aesthetics

The design system draws direct inspiration from high-end creative agency portfolios:
*   **Color Scheme**: Tailored HSL dark slate palette (`#0B0F17`) combined with high-contrast glowing emerald green highlights (`#10B981`).
*   **Hero Banner**: Slanted gradient split-background overlaying a clean transparent portrait cutout, accented by floating geometric wireframe shapes and an animated vertical flow line scroll indicator.
*   **Micro-interactions**: Glassmorphic stats indicators that gently float around portraits, hover-to-scale project previews with blur filters, and magnetic glowing states on action buttons.

---

## 🚀 Key Features

1.  **Sticky Glassmorphic Navigation**: Adapts dynamically as the page scrolls down. Features a fully-responsive mobile drawer layout.
2.  **Scroll-Driven Active Highlighting**: Navigation links automatically toggle active highlights using an `IntersectionObserver` tracking scroll boundaries.
3.  **Reveal-on-Scroll Animations**: Content sections slide up and fade in smoothly as they enter the browser viewport.
4.  **Interactive Portfolio Filters**: Filter project tiles dynamically (All, UI/UX, Graphic Design, Branding) with smooth hardware-accelerated transitions.
5.  **Interactive Contact Form**: Custom form processing with visual button state feedback, client-side input validations, and a clean overlay popup notification on successful submission.
6.  **Responsive Grid & Flex Framework**: Handcrafted CSS grids custom-tuned with media queries for desktop, tablet, and mobile displays without external UI frameworks.
7.  **Fully Self-Contained Assets**: Inline SVG vectors for icons and locally-packaged anti-aliased favicon and mockups. Zero dependencies on external CDNs or APIs.

---

## 📂 Project Directory Structure

```plaintext
UI UX designer/
│
├── index.html              # Semantic HTML5 page layout & navigation anchors
├── favicon.ico             # Custom branded multi-resolution browser favicon
├── README.md               # Updated to reflect new structure
│
└── src/                    # Main source directory
    ├── css/
    │   └── styles.css      # CSS3 stylesheet, variable tokens, & animations
    │
    ├── js/
    │   ├── main.js         # Entry JavaScript coordinating components
    │   └── modules/        # Modular ES6 feature scripts
    │       ├── navigation.js # Navigation and mobile drawer logic
    │       ├── scroll.js     # Scroll effects, spy, and animations
    │       ├── portfolio.js  # Filterable grid logic
    │       └── contact.js    # Contact form and CV actions
    │
    └── assets/             # Local optimized image assets
        ├── hero_designer_new.png   # Transparent cutout designer portrait (v3)
        ├── about_designer.png      # Profile picture for the About section
        ├── portfolio_app1.png      # Mobile Fintech App mockup (UI/UX)
        ├── portfolio_app2.png      # Cloud Metric SaaS Dashboard mockup (Graphic)
        ├── portfolio_app3.png      # IoT Smart Home Mobile App mockup (UI/UX)
        └── portfolio_app4.png      # Creative Agency Landing Page mockup (Branding)
```

---

## 🛠️ Getting Started & Usage

Since this project contains zero dependencies, compile steps, or build tools, running it is extremely simple:

### Option A: Local File Double-Click
Simply navigate to your template workspace directory and double-click **`index.html`** to load the site in any modern web browser.

### Option B: Local Dev Server (Recommended)
To prevent potential local CORS limitations on image masks in some older browsers and test it in a live environment, run a simple local web server:

*   **Python 3**:
    ```bash
    python -m http.server 8000
    ```
*   **NodeJS (npx)**:
    ```bash
    npx serve
    ```
Then, access the site at `http://localhost:8000` or the served port.

---

## ⚙️ Customization Guide

### 1. Changing the Accent Color
The website utilizes CSS variables to manage colors. To change the glowing green highlight color theme to blue, purple, or any other accent color, simply edit the `:root` variables at the top of **`styles.css`**:

```css
:root {
    /* Modify these variables to change the theme */
    --color-emerald: #10B981;        /* Primary accent */
    --color-emerald-hover: #059669;  /* Hover accent */
    --color-emerald-rgb: 16, 185, 129;
    --color-emerald-light: rgba(16, 185, 129, 0.1);
}
```

### 2. Adding New Portfolio Projects
To append or update projects in the gallery, copy a portfolio card block inside **`index.html`** and define the matching category key in the `data-category` attribute:

```html
<div class="portfolio-card" data-category="ui-ux">
    <div class="portfolio-image-wrapper">
        <img src="src/assets/your_new_mockup.png" alt="Description" class="portfolio-image">
        <div class="portfolio-hover-overlay">
            <a href="#" class="portfolio-link-icon">
                <svg>...</svg>
            </a>
        </div>
    </div>
    <div class="portfolio-meta">
        <span class="portfolio-tag">UI & UX Design</span>
        <h3 class="portfolio-project-title">Your Project Title</h3>
    </div>
</div>
```

Make sure the `data-category` value matches one of the filter button filters: `ui-ux`, `graphic`, or `branding` (or any custom category filter you add to the tab header).
