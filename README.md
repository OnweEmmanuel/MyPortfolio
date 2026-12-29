# Emmanuel Onwe — Portfolio

Personal portfolio for **Emmanuel Onwe**, a Full-Stack Software Engineer with 5+ years of experience across TypeScript, Node.js, C#/.NET and PHP/Laravel. Based in Nigeria (WAT, UTC+1), available for EU and UK business hours and open to remote.

It's a single-page React site with a bold, playful developer theme: a light and dark theme, a manual, keyboard-accessible code workspace, scroll-driven animation, and a terminal visitors can actually type into.

---

## What's on the page

| Section | What it does |
| --- | --- |
| **Hero** | Container-wide name whose letters thicken near the cursor and part as you scroll, plus a keyboard-accessible code workspace that types its examples and leans towards the cursor. |
| **Projects** | Full-screen scenes for Kepa, EasyCrypto and InfoDocs (the last two with working demos on made-up data), then a large list of the rest with previews. |
| **Stack** | Skills as a draggable, throwable physics chip pile under a `package.json` card. |
| **Experience** | Career shown as a `git log` whose cards fold into a stack as you scroll, with dense balanced cards for InfoDocs, EasyCrypto and the combined WeThinkCode tenures, then a short "How I can contribute" strip. |
| **References** | Referee cards with portraits and contact numbers, dealt out like a hand of cards. |
| **About** | Education, five languages on departure-board tiles, and hobbies as playable cards: a button acts each one out, moves its joke stat and gets a comment. |
| **Contact** | Contact links beside a dotted portrait that rises from behind a working terminal (`help`, `whoami`, `location`, `hobbies`, `sudo hire-me`, …). |
| **Footer** | My local time on flipping departure-board tiles, section links, and a way back to the top. |

The switch in the navigation changes between light and dark. The site follows the device until someone uses it, then remembers their choice.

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

**Palette:** Mandarin Orange `#FD550A` and deep green `#012A20` on white, or on near-black `#0C1613` in the dark theme.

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
| Projects | `projects` (`scene: true` leaves it to a full-screen scene; otherwise `shot` picks the list illustration) |
| "How I can contribute" strip | `services` |
| Hobbies | `sideQuests` (`icon` names a drawing in `QuestIcon.jsx` and a move in `Quest.jsx`; `plays` holds the comments) |
| Workspace examples | `editorSnippets` (each token is `[type, text]`, where type sets the colour) |

### Kepa

Kepa (an Android app; its code is private) is live on [Google Play](https://play.google.com/store/apps/details?id=app.kepa.kepa) and has its own website at [getkepa.pages.dev](https://getkepa.pages.dev/), repo `OnweEmmanuel/kepa-site`, including the privacy policy Google Play links to. The Kepa scene here links to both; its screenshots in `public/assets/kepa/` come from that repo.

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
│   │   ├── useFoldingStack.js    # folds the Experience cards into a stack
│   │   ├── useMediaQuery.js
│   │   ├── useMotionOff.js       # one switch for all animation
│   │   └── useTheme.js           # light and dark mode
│   └── components/
│       ├── hero/              # Hero, CodeEditor (manual examples), Circuits (background art)
│       ├── Nav.jsx
│       ├── Experience.jsx, Stack.jsx, foldStack.js
│       ├── About.jsx, FlapName.jsx, Quest.jsx, QuestIcon.jsx
│       ├── Projects.jsx, References.jsx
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

This site started as a dark, vanilla HTML/CSS/JS page. It was then converted to React and redesigned into this orange-and-green version, with light and dark themes.

---

## Contact

- Email: [cyberkuv@gmail.com](mailto:cyberkuv@gmail.com)
- GitHub: [OnweEmmanuel](https://github.com/OnweEmmanuel)
- LinkedIn: [emmanuel-onwe](https://www.linkedin.com/in/emmanuel-onwe-97355a184/)

---

## License

GPL-3.0. See [LICENSE](./LICENSE).
