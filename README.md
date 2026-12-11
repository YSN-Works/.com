# YSN Works — Premium 3D Portfolio Website

A production-ready, single-page editorial portfolio website for **YSN Works** (Web Developer & Digital Creator, Lahore, Pakistan), built with **HTML5**, **CSS3**, **Vanilla JavaScript**, **GSAP + ScrollTrigger**, **Three.js**, and **Lenis**.

---

## Project Structure

```text
YSN-Works/
├── index.html               # Single-page website (Home, About, Portfolio, Digital Products, Contact, Footer)
├── 404.html                 # Custom 404 error page
├── robots.txt               # Search engine crawl directives
├── sitemap.xml              # XML sitemap
├── site.webmanifest         # Web app manifest
├── README.md                # Setup & customization guide
│
├── css/
│   ├── themes.css           # Dark (default) & Light theme design tokens
│   ├── style.css            # Core editorial layout & component styles
│   ├── animations.css       # Preloader, ambient motion & reduced-motion rules
│   └── responsive.css       # Desktop, tablet & mobile layouts
│
├── js/
│   ├── main.js              # Application bootstrapper
│   ├── utils.js             # Shared helpers & WhatsApp URL builder
│   ├── theme.js             # Dark / light theme toggle & localStorage persistence
│   ├── preloader.js         # Editorial preloader with SVG liquid exit transition
│   ├── navigation.js        # Lenis smooth scroll, liquid glass navbar, scroll-spy & drawer
│   ├── three-scene.js       # Adaptive Three.js 3D backdrop & WebGL fallback
│   ├── carousel.js          # Infinite 3D coverflow carousel, modals & digital products
│   ├── contact.js           # 8-field form validation & WhatsApp brief launcher
│   └── animations.js        # GSAP ScrollTrigger reveals, portrait parallax & liquid dividers
│
├── data/
│   ├── projects.js          # Portfolio projects array
│   └── products.js          # Digital products array (empty by default)
│
└── assets/
    ├── images/
    │   ├── profile-portrait.webp
    │   ├── projects/        # Real project screenshots (.webp)
    │   ├── products/        # Future digital product imagery
    │   └── general/
    ├── icons/               # Favicon & technology SVG icons
    ├── fonts/
    ├── models/
    └── videos/
```

---

## 1. How to Run the Website Locally

Because this is a pure static HTML/CSS/JS project, you can run it with any local HTTP server:

- **VS Code Live Server:** Open the `YSN-Works` folder in VS Code, right-click `index.html`, and choose **Open with Live Server**.
- **Node.js (`npx serve`):**
  ```bash
  npx serve .
  ```
- **Python 3:**
  ```bash
  python -m http.server 8080
  ```
  Then visit `http://localhost:8080`.

---

## 2. How to Replace the Portrait

The portrait is loaded in both the **Home** hero and **About Me** sections from:

```text
assets/images/profile-portrait.webp
```

To replace it:
1. Export your portrait as a WebP image (transparent background or studio portrait recommended, ~4:5 portrait ratio).
2. Overwrite `assets/images/profile-portrait.webp`.
3. Keep the exact filename so `index.html` picks it up automatically.

---

## 3. How to Replace Project Screenshots

Project images are stored in:

```text
assets/images/projects/
```

Current screenshots:
- `hamzadental.webp`
- `mysmallrecipes.webp`
- `furniturehub.webp`
- `scentyou.webp`

To update a screenshot, replace the corresponding `.webp` file or update its `image` path in `data/projects.js`. Recommended aspect ratio: `16:10` (e.g., `1280x800` or `1024x640`).

---

## 4. How to Add or Remove Portfolio Projects

All portfolio items are managed in `data/projects.js` inside `window.YSN_PROJECTS`.

To add a project, append a new object to `window.YSN_PROJECTS`:

```js
{
  id: 'unique-project-slug',
  title: 'Project Brand Name',
  category: 'Web Development',
  description: 'Concise summary displayed on the 3D coverflow card.',
  details: 'Extended description displayed inside the case study modal.',
  image: 'assets/images/projects/your-screenshot.webp',
  websiteUrl: 'https://example.com/',
  technologies: ['HTML', 'CSS', 'JavaScript'],
  featured: true
}
```

To remove a project, delete its object from the array. No HTML changes are required.

---

## 5. How to Add Digital Products

All digital products are managed in `data/products.js` inside `window.YSN_PRODUCTS`.

- When `window.YSN_PRODUCTS` is `[]`, the Digital Products section automatically displays the polished "New digital products are coming soon." state.
- Supported categories in `window.YSN_PRODUCT_CATEGORIES`:
  - `Website Templates`
  - `UI Kits`
  - `Excel / Google Sheets Templates`
  - `Notion Templates`
  - `Social Media Templates`
  - `E-books & Guides`

To publish a product:
1. Place its preview image in `assets/images/products/`.
2. Add an entry to `window.YSN_PRODUCTS` in `data/products.js`:

```js
{
  id: 'crimson-agency-kit',
  title: 'Crimson Agency Starter Kit',
  category: 'Website Templates',
  description: 'Editorial landing page template with smooth scroll and dark/light themes.',
  image: 'assets/images/products/crimson-kit.webp',
  price: '$29',
  featured: true,
  orderDetails: 'Includes HTML, CSS, JS source files and setup guide.'
}
```

Each product automatically renders an **Order Now** button and a **Details** modal wired to WhatsApp (`+923079649008`).

---

## 6. How to Change Contact Information

- **WhatsApp number:** Update `WHATSAPP_NUMBER` in `js/utils.js` (line 6) and update the visible `+92 3079649008` links in `index.html` (Contact section & Footer).
- **Email, Instagram, and TikTok:** Update the `href` and display text in the Contact section (`#contact`) and Footer (`#footer`) of `index.html`, plus the `sameAs` / `email` fields in the JSON-LD `<script type="application/ld+json">` block in `index.html`.

---

## 7. How to Change the Website Domain

Search for `https://YOUR-DOMAIN.com` and replace it with your real domain across:
1. `index.html` (`<link rel="canonical">`, Open Graph `og:url` & `og:image`, Twitter Card `twitter:url` & `twitter:image`, and JSON-LD `url` fields).
2. `robots.txt` (`Sitemap:` URL).
3. `sitemap.xml` (`<loc>` URL).

---

## 8. How to Deploy (Netlify, Vercel, GitHub Pages)

### Netlify
- Drag and drop the `YSN-Works` folder into [app.netlify.com](https://app.netlify.com) or connect your Git repository with no build command and publish directory set to `.` (root).
- `404.html` at the root is served automatically for missing routes.

### Vercel
- Run `vercel` inside `YSN-Works` or import the repository in the Vercel dashboard (Framework Preset: **Other**, Output Directory: `.`).
- `404.html` at the root is served automatically for 404 responses.

### GitHub Pages
- Push the contents of `YSN-Works` to a GitHub repository.
- Go to **Settings -> Pages**, choose your branch (e.g., `main`) and `/ (root)` folder, and save.
- GitHub Pages automatically serves `404.html` for missing paths.
