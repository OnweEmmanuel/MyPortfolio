# Emmanuel Onwe — Portfolio

Personal portfolio for **Emmanuel Onwe**, a Full-Stack Software Engineer with 5+ years of experience across TypeScript, Node.js, C#/.NET and PHP/Laravel. Based in Nigeria (WAT, UTC+1), available for EU and UK business hours and open to remote.

It's a single-page React site with a bold, playful developer theme: a manual, keyboard-accessible code workspace, a continuous technology ticker, scroll-driven animation, and a terminal visitors can actually type into.

---

## What's on the page

| Section | What it does |
| --- | --- |
| **Hero** | Big animated name, plus a tilted code workspace with four manually selected, keyboard-accessible technology examples. Animated circuit-board background and code symbols that move with the mouse. |
| **Technology ticker** | A tilted, full-bleed tape of technologies grouped by layer. Pauses on hover; wraps statically under reduced motion. |
| **Projects** | Compact three-column browser-window cards that tilt slightly toward the mouse. Clicking a card opens the project. |
| **Experience** | Career shown as a `git log`, with dense balanced cards for InfoDocs, EasyCrypto and the combined WeThinkCode tenures. |
| **Capabilities** | How I can contribute: three engineering-focused categories with typical work. |
| **Stack** | Skills as a draggable, throwable physics chip pile next to a `package.json` card. |
| **Education** | Cards for MANCOSA and WeThinkCode, linking to each school. |
| **References** | Referee cards with portraits and contact numbers. |
| **Side quests** | The fun bit: hobbies as game achievement cards (CODM, Clash of Clans, anime, manga, bowling, mini golf), each with a joke stat bar. |
| **Languages** | Colourful language cards: English, Yoruba heritage, Yala from Cross River State, anime-taught Japanese and Blue Exorcist German. |
| **Contact** | Email, phone, a working terminal (`help`, `whoami`, `location`, `hobbies`, `sudo hire-me`, …), a compact site inquiry offer and a blended cutout portrait. |

People who have "reduce motion" turned on in their device settings get a still version of the site.

---

## Tech stack

| Layer | Choice |
| --- | --- |
| UI | [React 19](https://react.dev) (function components and hooks) |
| Animation | [Motion](https://motion.dev) for scroll-linked effects, reveals and springs; plain CSS keyframes for looping effects |
| Build | [Vite](https://vite.dev) |
| Styles | Plain CSS with custom properties, in one file |
| Fonts | [Geist](https://fonts.google.com/specimen/Geist) and [Geist Mono](https://fonts.google.com/specimen/Geist+Mono) from Google Fonts |

**Palette:** Mandarin Orange `#FD550A`, Forest Green `#015D47` and Crest Yellow `#E0F354` on a warm off-white `#FBF8F1`, balanced roughly 60% off-white, 30% green and 10% orange across the page.

---

## Running it locally

Requires [Node.js](https://nodejs.org) 20 or newer.

```bash
npm install
npm run dev       # start the dev server at http://localhost:5173/MyPortfolio/
npm run build     # make a production build in dist/
npm run preview   # serve the production build locally
```

---

## Editing content

Almost all text lives in [`src/data.js`](src/data.js), so most updates don't touch any components.

| To change… | Edit in `src/data.js` |
| --- | --- |
| Location (hero sticker, terminal, footer) | `location` |
| Languages | `languages` |
| References | `references` |
| Jobs | `experience` (set `head: true` on your current role; use `dense: true` with `groups` for compact two-column cards, or `tenures` for combined roles) |
| Schools | `education` |
| Skills in the chip pile | `stackGroups` |
| Projects | `projects` (add `link` to make the card clickable; `shot` picks the illustration) |
| Capabilities | `services` |
| Hobbies | `sideQuests` and `nowPlaying` |
| Workspace examples | `editorSnippets` (each token is `[type, text]`, where type sets the colour) |
| Technology ticker | `technologyGroups` (group label and skills) |

### Kepa

Kepa (an Android app; its code is private) is live on [Google Play](https://play.google.com/store/apps/details?id=app.kepa.kepa) and has its own website at [getkepa.pages.dev](https://getkepa.pages.dev/), repo `OnweEmmanuel/kepa-site`, including the privacy policy Google Play links to. The Kepa card here links to the Play listing; its mini preview uses `public/assets/kepa/kepa-mark.png`.

A few things live elsewhere:

- **Terminal commands:** `COMMANDS` in [`src/components/Terminal.jsx`](src/components/Terminal.jsx)
- **The `package.json` card:** [`src/components/Stack.jsx`](src/components/Stack.jsx)
- **Page title and description:** [`index.html`](index.html)

---

## Project structure

```text
MyPortfolio/
├── index.html                 # homepage entry: title, meta tags, fonts, favicons
├── public/assets/              # favicons, project shots, referee photos and the cutout portrait
├── src/
│   ├── main.jsx               # mounts <App />
│   ├── App.jsx                # page layout, in section order
│   ├── data.js                # all site content
│   ├── styles.css             # colours, typography and every section's styles
│   ├── utils.js
│   ├── hooks/
│   │   ├── useActiveSection.js   # highlights the nav link for the section in view
│   │   └── useMediaQuery.js
│   └── components/
│       ├── hero/              # Hero, CodeEditor (manual examples), Circuits (background art)
│       ├── Nav.jsx, Cursor.jsx
│       ├── TechnologyTicker.jsx
│       ├── Experience.jsx, Education.jsx, Stack.jsx
│       ├── Projects.jsx, Services.jsx, SideQuests.jsx, Languages.jsx, References.jsx
│       ├── Contact.jsx, Terminal.jsx, MailLink.jsx, Footer.jsx
│       └── Reveal.jsx, BlockHead.jsx   # shared: scroll-in animation, section heading
├── package.json
└── vite.config.js             # base path and the page entry
```

---

## Deploying

The site deploys to GitHub Pages at **https://onweemmanuel.github.io/MyPortfolio/**.

Every push to `main` runs [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), which installs dependencies, runs `npm run build`, and publishes the `dist/` folder. You can also run it by hand from the repo's **Actions** tab.

One-time setup: in the repo's **Settings → Pages → Build and deployment**, set **Source** to **GitHub Actions**.

The site is served from the `/MyPortfolio/` sub-path, so `base` in [`vite.config.js`](vite.config.js) is set to match. If you move it to a custom domain or a `<user>.github.io` repo, change `base` to `"/"`.

---

## History

This site started as a dark, vanilla HTML/CSS/JS page. It was then converted to React and redesigned into this light, orange-and-green version.

---

## Contact

- Email: [cyberkuv@gmail.com](mailto:cyberkuv@gmail.com)
- GitHub: [OnweEmmanuel](https://github.com/OnweEmmanuel)
- LinkedIn: [emmanuel-onwe](https://www.linkedin.com/in/emmanuel-onwe-97355a184/)

---

## License

GPL-3.0. See [LICENSE](./LICENSE).
