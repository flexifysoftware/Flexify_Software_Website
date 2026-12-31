# Flexify Software — Company Website

The Flexify Software website, built in React from the Google Stitch design
**"Flexify Software — Enterprise 3D Engineering"**.

- 14 pages that match the Stitch screens
- Interactive 3D scenes (three.js) on every page
- Scroll animations: content fades and slides into view as you scroll
- Day / Night mode, remembered per visitor
- AI Assist + Support pop-up on every page
- Working Contact and Careers forms with validation
- An API layer ready for your backend, plus a built-in **mock API** so everything works before the backend exists

---

## 1. Getting started

You need **Node.js 20 or newer** ([download](https://nodejs.org)).

```bash
npm install          # first time only: installs the libraries
npm run dev          # starts the site at http://localhost:5173
```

The `.env` file holds the settings. Copy `.env.example` to `.env` if it is missing.

| Command           | What it does                                |
| ----------------- | ------------------------------------------- |
| `npm run dev`     | Start the development server (auto-reloads) |
| `npm run build`   | Create the production website in `dist/`    |
| `npm run preview` | Preview the production build locally        |
| `npm run lint`    | Check the code for mistakes (oxlint)        |
| `npm run format`  | Auto-format all code (Prettier)             |

---

## 2. Tech stack

| Tool                            | Used for                                     |
| ------------------------------- | -------------------------------------------- |
| React 19 + Vite                 | The user interface and the dev server        |
| React Router 7                  | Pages and URLs (`/about`, `/services/...`)   |
| Tailwind CSS 3                  | Styling, with the exact Stitch design tokens |
| three.js + React Three Fiber    | The 3D scenes                                |
| Google Fonts + Material Symbols | Space Grotesk / Geist fonts and the icons    |

---

## 3. Folder structure

```
Flexify-Software_website/
├── index.html                 ← HTML shell: fonts, icons, page title
├── tailwind.config.js         ← Design tokens: colors, fonts, sizes, spacing
├── .env / .env.example        ← API settings (backend URL, mock on/off)
├── API_DOCUMENTATION.md       ← Everything your backend must provide
├── public/                    ← Files copied as-is (favicon, hosting rules)
└── src/
    ├── main.jsx               ← Starts the app
    ├── App.jsx                ← List of all pages (routes)
    │
    ├── pages/                 ← ONE FOLDER PER PAGE
    │   ├── home/              ←   HomePage.jsx + one file per section
    │   ├── about/
    │   ├── services/          ←   overview, service detail template, partnerships
    │   ├── technologies/
    │   ├── industries/
    │   ├── portfolio/
    │   ├── insights/
    │   ├── careers/
    │   ├── contact/
    │   └── not-found/         ←   404 page
    │
    ├── components/
    │   ├── layout/            ← Navbar, mobile menu, footer, theme toggle
    │   ├── ui/                ← Small building blocks: Button, Icon, Section, Modal, Reveal, form fields…
    │   ├── common/            ← Bigger shared blocks: ServiceCard, CtaBanner, TestimonialCard, PageMeta
    │   ├── assistant/         ← "AI Assist" + "Support" pop-up
    │   └── three/             ← 3D: Scene3D loader, shared canvas, scenes/ (one file per scene)
    │
    ├── data/                  ← Website content (services, portfolio, articles, company details…)
    ├── api/                   ← Backend calls (one file per topic) + mock/ (fake backend)
    ├── hooks/                 ← Reusable logic: useForm, useApi, useTheme, useTilt, useReveal…
    ├── context/               ← Day / Night theme state
    ├── layouts/               ← MainLayout: navbar + page + footer + assistant
    ├── styles/index.css       ← Global styles + Night/Day color values
    ├── utils/                 ← Small helpers (class names, validators)
    └── assets/images/         ← Logo and portfolio images
```

**Rule of thumb:** page layout lives in `src/pages/<page>/`, shared pieces in
`src/components/`, content in `src/data/`, and backend calls in `src/api/`.

---

## 4. Common tasks

### Change text or content

- **Company phone, WhatsApp, website** → `src/data/company.js` (updates navbar, footer, contact, assistant)
- **Services, portfolio, articles, technologies, industries, careers** → the matching file in `src/data/`
- **Text that appears on one page only** → that page's folder in `src/pages/`. Lists are at the top of each section file.

### Change colors or fonts

- **Colors** → `src/styles/index.css`. Night values are under `:root`, Day values under `html.day-mode`.
- **Fonts, text sizes, spacing, corner radius** → `tailwind.config.js`. Restart `npm run dev` after editing this
  file: the running dev server does not reload it.

### Add a new page

1. Create `src/pages/my-page/MyPage.jsx`. Copy a simple page such as `not-found/NotFoundPage.jsx` to start.
2. Add its address to `ROUTES` in `src/data/navigation.js`.
3. Add a `<Route>` in `src/App.jsx`.
4. (Optional) Add it to the menu in `mainNav` in `src/data/navigation.js`.

### Work with the 3D scenes

Every scene is a small file in `src/components/three/scenes/`. Show one anywhere:

```jsx
<Scene3D name="about" className="w-full h-64" />
```

Scenes load only when needed and pause when scrolled off-screen. Visitors who
prefer reduced motion see a still frame.

### Scroll animations

Content fades and slides in the first time it scrolls into view. To animate something, wrap it in `<Reveal>`:

```jsx
import Reveal from '@/components/ui/Reveal'

<Reveal>...</Reveal>                         // rises up (the default)
<Reveal from="left">...</Reveal>             // slides in from the left ("right" works too)
<Reveal from="zoom" delay={200}>...</Reveal> // grows in, 0.2 seconds later
```

- **Cards in a grid:** give each card a growing delay, such as `delay={index * 100}`, so they appear one after
  another. Put grid classes (like `md:col-span-2`) on the `Reveal` and `h-full` on the card inside it.
- **Already animated:** section headings (`SectionHeader`) and call-to-action boxes (`CtaBanner`).
- **Speed and distance:** `src/styles/index.css`, section 3.
- **Accessibility:** visitors who turn on "reduce motion" on their device see everything at once, without animation.

### Icons

Icons are [Google Material Symbols](https://fonts.google.com/icons). Use the icon's name:
`<Icon name="rocket_launch" className="text-title-lg text-tertiary" />`

### Link to the contact form with a service already chosen

```jsx
<Button to={ROUTES.contactAbout('AI Engineering')}>Talk to us</Button>
// opens /contact?service=AI%20Engineering with "AI Engineering" selected
```

The name must match a service `title` in `src/data/services.js` (or `General Inquiry`). Any other value
falls back to the first service. The service pages already use this.

### Show the site to a friend (without deploying)

**Friend on the same Wi-Fi** (their phone or laptop):

1. Stop the running dev server: click its terminal and press `Ctrl + C`.
2. Run `npm run dev:host`.
3. Vite prints a **Network** address such as `http://192.168.1.7:5173/`. Your friend opens it on a device
   connected to the same Wi-Fi.
4. If Windows asks whether Node.js may use the network, tick **Private networks** and click **Allow access**.
   Still not opening? In Windows Settings → Network & internet → Wi-Fi, set your network to **Private**.

Only do this on a Wi-Fi you trust (home or office), and go back to `npm run dev` when you're done.

**Friend somewhere else** (a temporary link; free, no account):

1. Install Cloudflare's tunnel tool once, then close and reopen the terminal:
   ```bash
   winget install --id Cloudflare.cloudflared
   ```
2. Build the site and start it:
   ```bash
   npm run build
   npm run preview
   ```
3. In a **second** terminal:
   ```bash
   cloudflared tunnel --url http://localhost:4173
   ```
4. It prints a link like `https://some-random-words.trycloudflare.com`. Send that link to your friend.

The link works only while your computer is on and both commands are running. Press `Ctrl + C` in both
terminals to stop sharing; that link then stops working, and you get a new one next time. Changed something?
Run `npm run build` again and restart `npm run preview`.

---

## 5. Connecting your backend

The site starts in **mock mode**: forms, the chat, and the portfolio, articles and jobs lists all use fake
responses from `src/api/mock/mockServer.js`. Open the browser console to see what each form would send.

When your backend is ready:

1. Build the endpoints described in **[API_DOCUMENTATION.md](API_DOCUMENTATION.md)**.
2. Edit `.env`:
   ```
   VITE_API_BASE_URL=https://api.your-domain.com/api
   VITE_USE_MOCK_API=false
   ```
3. Restart `npm run dev`. No page code needs to change.

| Feature                  | Function (in `src/api/`)               | Endpoint                     |
| ------------------------ | -------------------------------------- | ---------------------------- |
| Contact form             | `submitContactForm` (contactApi.js)    | `POST /contact`              |
| AI Assist chat           | `sendChatMessage` (chatApi.js)         | `POST /chat`                 |
| Open positions           | `getJobOpenings` (careersApi.js)       | `GET /careers/jobs`          |
| Job application + résumé | `submitJobApplication` (careersApi.js) | `POST /careers/applications` |
| Insights articles        | `getInsights` (contentApi.js)          | `GET /insights`              |
| Portfolio projects       | `getProjects` (contentApi.js)          | `GET /portfolio`             |

---

## 6. Build and deploy

```bash
npm run build
```

Upload the contents of `dist/` to any static host. React Router needs every URL to serve `index.html`.
These files already handle that:

- **Netlify** → `public/_redirects`
- **Vercel** → `vercel.json`
- **Apache / cPanel** → `public/.htaccess`

On Nginx, add `try_files $uri /index.html;` to the site's `location /` block.

Remember to set `VITE_API_BASE_URL` and `VITE_USE_MOCK_API=false` in your host's environment
variables, or in `.env`, before building.

---

## 7. Design notes

- **Night mode** is the Stitch design. **Day mode** is a light palette that uses the same tokens.
- Buttons and inputs have **square corners, exactly like the Stitch preview**. The design's `rounded-DEFAULT`
  class produces no CSS, so Stitch rendered them square. To round them, add `rounded` to the button classes in
  `src/components/ui/Button.jsx`.
- The home page's navbar, footer, theme toggle and AI dock appear on **every** page. The other Stitch screens
  only had simplified headers.
- `stitch_flexify_software_3d_website_redesign/` is the original Stitch export, kept for reference. The website
  does not use it.
