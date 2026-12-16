// All site content lives here so sections can be edited without touching markup.

export const EMAIL = "cyberkuv@gmail.com";
export const GMAIL_COMPOSE_URL = `https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}`;
export const PHONE = "+234 913 461 3337";
export const PHONE_HREF = "tel:+2349134613337";
export const GITHUB_URL = "https://github.com/OnweEmmanuel";
export const LINKEDIN_URL = "https://www.linkedin.com/in/emmanuel-onwe-97355a184/";

export const location = {
  country: "Nigeria",
  timezone: "WAT, UTC+1",
  sticker: "based in Nigeria",
  availability: "EU/UK hours · open to remote",
  summary: "Based in Nigeria (WAT, UTC+1). Available for EU and UK business hours. Open to remote.",
};

// Languages section cards; `level` is also used by the contact chips.
export const languages = [
  {
    name: "English",
    level: "native",
    tag: "everyday mode",
    theme: "english",
    word: "English",
    note: "Native. My everyday language for work, docs, debugging and terrible jokes.",
    tokens: ["hello", "ship it", "let's build"],
  },
  {
    name: "Yoruba",
    level: "intermediate",
    tag: "heritage",
    theme: "yoruba",
    word: "Yorùbá",
    note: "My heritage language and a big part of who I am. Intermediate, and still growing with it.",
    tokens: ["Ẹ káàbọ̀ — welcome", "Báwo ni? — how are you", "Ẹ ṣé — thank you"],
  },
  {
    name: "Yala",
    level: "heritage",
    tag: "dad's language · Cross River",
    theme: "yala",
    word: "Yala",
    note: "My dad's language from Cross River State. I don't know a single word yet — but it's my heritage, so it belongs here.",
    tokens: ["Cross River State", "my dad's language", "0 words so far"],
  },
  {
    name: "Japanese",
    level: "anime-taught",
    tag: "One Piece energy",
    theme: "japanese",
    word: "Nihongo",
    note: "Easy, speakable phrases picked up from anime — One Piece is the big one.",
    tokens: [
      "ohayou gozaimasu — good morning",
      "ogenki desu ka? — how are you?",
      "sayonara — goodbye",
      "arigatou — thank you",
    ],
  },
  {
    name: "German",
    level: "basic",
    tag: "Blue Exorcist",
    theme: "german",
    word: "Deutsch",
    note: "Greetings and numbers 1–10, learned from Blue Exorcist. The anime did the teaching.",
    tokens: ["Hallo", "Guten Morgen", "Danke"],
    numbers: ["eins", "zwei", "drei", "vier", "fünf", "sechs", "sieben", "acht", "neun", "zehn"],
  },
];

// Reference cards; `photo` is a filename in public/assets/references/.
// `theme` picks the card's company colours from src/styles.css.
export const references = [
  {
    name: "Joshua Alexander",
    role: "CEO, Infodocs",
    company: "InfoDocs",
    phone: "+27 82 467 6691",
    photo: "joshua-alexander.jpg",
    theme: "infodocs",
  },
  {
    name: "Don Kruger",
    role: "Product Manager, EasyCrypto",
    company: "EasyCrypto",
    phone: "+27 84 555 3333",
    photo: "don-kruger.jpg",
    theme: "easycrypto",
  },
  {
    name: "Buddy Kassim",
    role: "WeThinkCode",
    company: "WeThinkCode_",
    phone: "+27 84 915 3908",
    photo: "buddy-kassim.jpg",
    theme: "wethinkcode",
  },
];

// Nav links, in page order; each id matches a section on the homepage.
export const navItems = [
  { id: "work", label: "work" },
  { id: "education", label: "education" },
  { id: "stack", label: "stack" },
  { id: "projects", label: "projects" },
  { id: "services", label: "services" },
  { id: "side-quests", label: "fun" },
  { id: "languages", label: "langs" },
  { id: "references", label: "refs" },
  { id: "contact", label: "contact" },
];

// Token types: k = keyword, f = name/function, s = string, p = plain, c = comment
export const editorSnippets = [
  {
    file: "profile.py",
    run: "python profile.py",
    output: "✓ engineer ready to ship",
    tokens: [
      ["k", "class "], ["f", "Engineer"], ["p", ":\n    name  = "], ["s", '"Emmanuel Onwe"'],
      ["p", "\n    stack = ["], ["s", '"Laravel"'], ["p", ", "], ["s", '".NET"'], ["p", ", "], ["s", '"React"'],
      ["p", "]\n\n    "], ["k", "def "], ["f", "ship"], ["p", "(self, idea):\n        "],
      ["k", "return "], ["f", "deploy"], ["p", "(idea)  "], ["c", "# always"],
    ],
  },
  {
    file: "Engineer.php",
    run: "php artisan ship",
    output: "✓ 4 features deployed · 0 bugs",
    tokens: [
      ["k", "final class "], ["f", "Engineer "], ["k", "extends "], ["f", "Human"],
      ["p", "\n{\n    "], ["k", "public function "], ["f", "build"], ["p", "("], ["f", "Idea "],
      ["p", "$idea): "], ["f", "Product"], ["p", "\n    {\n        "], ["k", "return "], ["p", "$idea->"],
      ["f", "design"], ["p", "()\n                    ->"], ["f", "test"], ["p", "()->"], ["f", "ship"], ["p", "();\n    }\n}"],
    ],
  },
];

export const marqueeRows = [
  ["Laravel", "React", ".NET", "Angular", "PHP", "TypeScript", "Python", "Docker"],
  ["APIs that scale", "UIs that feel good", "Bugs that stay fixed", "Shipped on time"],
];

// Words wrapped in *asterisks* are highlighted.
export const statement =
  "I turn messy business *problems* into clean, fast, *shipped* software, from the database all the way to the *button* you click.";

// Career summary shown above the timeline.
export const experienceSummary = [
  { value: "5+", label: "years building software professionally" },
  { value: "4", label: "roles, from intern to full-stack engineer" },
  { value: "2019 → 2026", label: "across fintech, SaaS and tech education" },
];

// Dates are "YYYY-MM" or "YYYY". When both ends have a month, the duration is
// worked out automatically. Roles use `groups` (headed lists) or `points`
// (a flat list). `stack` shows technologies; `focus` shows areas of work.
export const experience = [
  {
    hash: "a3f9c14",
    head: true,
    company: "InfoDocs",
    role: "Full-Stack Engineer",
    start: "2024-05",
    end: "2026-09",
    summary:
      "Full-stack engineer on InfoDocs, a B2B company-secretariat platform for South African companies holding records on approximately 159,000 companies. I owned data integrity across the platform, keeping records synchronised with CIPC and multiple third-party data providers, and worked end to end across Angular and TypeScript front ends and C#/.NET and Laravel back ends.",
    groups: [
      {
        title: "data integrity",
        points: [
          "Owned data integrity across the platform, keeping company records synchronised with CIPC, the national companies registry, and multiple third-party data providers.",
          "Created and maintained the NOVA data tables and the tooling built on them, giving support and internal staff a supported route to make corrections without bypassing validation.",
          "Built change-provenance tracking that records whether a field was changed by a data-provider integration or by an internal user, making every record auditable and disputes traceable to a source.",
          "Significantly reduced duplicate records by enforcing consistency across all data providers and adding validation gates before any update is written.",
        ],
      },
      {
        title: "integrations & reporting",
        points: [
          "Built and maintained third-party data-provider integrations and generated the compliance reports used by internal teams.",
        ],
      },
      {
        title: "quality & delivery",
        points: [
          "Worked in a mandatory peer-review workflow: reviewed colleagues' changes and had every change of my own reviewed before merge.",
          "Wrote PHPUnit test coverage for data-sync and record-update paths.",
        ],
      },
    ],
    stack: ["C#", ".NET", "PHP", "Laravel", "Angular", "TypeScript", "JavaScript", "REST APIs", "SQL Server", "MySQL", "MongoDB", "Docker", "Git", "Bitbucket", "Jira", "Confluence", "Postman", "PHPUnit"],
  },
  {
    hash: "7be2101",
    company: "EasyCrypto",
    role: "Full-Stack Software Developer",
    start: "2021-02",
    end: "2023-11",
    summary:
      "Full-stack software developer on EasyCrypto, a high-volume cryptocurrency exchange later integrated with EasyEquities. I worked across the stack on stored procedures and SQL, API endpoints, backend services and UI changes, in a paired-programming team.",
    points: [
      "Worked across the full stack on a high-volume exchange: stored procedures and SQL, API endpoints, backend services and UI changes.",
      "Designed the login announcement modal, including its dismiss-and-resurface logic: shown once, then only returning when new content exists. It remains in production, unchanged, years later.",
      "Worked in a paired-programming team on bug fixes, testing and release process improvements.",
    ],
    stack: ["ASP.NET", "C#", "SQL Stored Procedures", "REST APIs", "Azure DevOps"],
  },
  {
    hash: "c04d9e2",
    company: "WeThinkCode_",
    role: "Technical Assistant & Student Mentor",
    start: "2020-08",
    end: "2021-05",
    summary:
      "Supported the technical team and mentored incoming students on WeThinkCode_'s software development programme, helping them get unstuck without handing them the answer.",
    points: [
      "Supported the technical team and mentored incoming students through debugging, code review and project delivery.",
      "Ran campus COVID-19 screening and symptom protocol during the pandemic.",
      "Encouraged independent problem-solving by asking the questions that lead to an answer rather than giving it away.",
      "Supported onboarding for new students and helped keep the learning environment collaborative.",
    ],
    focus: ["Mentorship", "Technical Communication", "Debugging", "Code Review", "Onboarding"],
  },
  {
    hash: "0001init",
    company: "WeThinkCode_",
    role: "Full-Stack Developer (Internship)",
    start: "2019-02",
    end: "2019-05",
    summary: "Where my professional career started: co-building working software for real users.",
    points: [
      "Co-built Staff Views, an internal dashboard that consolidates student records from several separate systems into one editable interface, removing the need to update each system by hand.",
      "Gained hands-on experience of the full development process, from understanding what staff needed to delivering a working tool.",
    ],
    focus: ["Internal Tooling", "Data Aggregation"],
  },
];

export const education = [
  {
    name: "MANCOSA",
    url: "https://www.mancosa.co.za/",
    qualification: "Bachelor of Commerce in Information Technology Management",
    field: "Information Technology",
    dates: "Jan 2023 – Dec 2026",
    skills: [
      "Java",
      "Databases",
      "Software Engineering Practice",
      "Systems Analysis & Design",
      "IT Law & Ethics",
      "Auditing",
      "Capstone Project",
    ],
  },
  {
    name: "WeThinkCode",
    url: "https://wethinkcode.co.za/",
    qualification: "MICT SETA NQF Level 5",
    field: "Information Systems",
    dates: "2018 – 2020",
    skills: ["C", "C++", "Java", "PHP", "Angular", "Bash", "Makefile", "Docker", "Object-Oriented Programming", "Full-Stack Development"],
  },
];

// Orbit rings, innermost first. `inset` is the ring's distance from the edge, as % of the orbit.
// Chip styles: "hot" = orange, "yel" = yellow.
// The stack, by group. Each tool appears once; the group sets its colour
// in the chip pile.
export const stackGroups = [
  {
    label: "languages",
    skills: ["TypeScript", "JavaScript", "PHP", "C#", "SQL", "Dart", "Kotlin", "Python", "Java", "C", "C++"],
  },
  {
    label: "frameworks",
    skills: ["Laravel", "Angular", "React", ".NET", "ASP.NET Core", "REST APIs", "HTML", "CSS/SCSS", "Bootstrap", "ngx-bootstrap", "Flutter", "Compose Multiplatform", "Node.js", "Express", "Tailwind CSS", "Riverpod", "RxJS", "GSAP", "Remotion"],
  },
  {
    label: "data",
    skills: ["PostgreSQL", "SQL Server", "MySQL", "SQLite", "Redis", "MongoDB", "Stored Procedures", "Drift"],
  },
  {
    label: "infra",
    skills: ["Docker", "Docker Compose", "Nginx", "Linux", "Git", "GitHub", "Bitbucket", "Azure DevOps", "CI/CD", "Laravel Horizon"],
  },
  {
    label: "tooling",
    skills: ["Vite", "ML Kit", "PHPUnit", "Vitest", "Postman", "Sequel Ace", "Google Play Console", "Jira", "Confluence", "Agile/Scrum", "Peer Code Review", "Manual Regression", "Release Testing", "AI-Assisted Dev (Cursor)"],
  },
];

export const projects = [
  {
    title: "Kepa",
    badge: "Android app · 2026",
    url: "kepa › android",
    shot: "kepa",
    description:
      "A free, private tracker for subscriptions, debit orders, renewals and warranties, built in Flutter for West and Southern Africa. Reminders, bank-statement import and on-device slip scanning; nothing leaves the phone. Now on Google Play.",
    // Kepa is live on Google Play; its site and source live in OnweEmmanuel/kepa-site.
    link: { label: "get it on google play", href: "https://play.google.com/store/apps/details?id=app.kepa.kepa" },
  },
  {
    title: "Kepa website",
    badge: "Website · Astro · 2026",
    url: "getkepa.pages.dev",
    shot: "kepa-site",
    description:
      "Kepa's own site, separate from the app: a static Astro build with no trackers, a light and dark theme that swaps in matching app screenshots, and motion that steps aside for reduced-motion settings.",
    link: { label: "view source", href: "https://github.com/OnweEmmanuel/kepa-site" },
  },
  {
    title: "InfoDocs",
    badge: "Platform · 2024–26",
    url: "infodocs.co.za",
    shot: "api",
    description: "API endpoints, features, and UI for a company-secretarial SaaS. Data integrity first.",
    link: { label: "visit infodocs", href: "https://infodocs.co.za/" },
  },
  {
    title: "Habivelo",
    badge: "Laravel API · discontinued",
    url: "github › habivelo",
    shot: "habivelo",
    description:
      "A full-stack application built to explore practical backend engineering and application architecture: a Laravel REST API, PostgreSQL, authentication and an API-integrated frontend, with all 43 routes documented, backend tests, and Docker for local development.",
    link: { label: "view source", href: "https://github.com/OnweEmmanuel/habivelo" },
  },
  {
    title: "EasyCrypto",
    badge: "Platform · 2021–23",
    url: "crypto.easyequities.co.za",
    shot: "crypto",
    description: "Full-stack work on EasyEquities' crypto platform: features, testing, and improvements as part of the dev team.",
    link: { label: "visit easycrypto", href: "https://crypto.easyequities.co.za/" },
  },
  {
    title: "This portfolio",
    badge: "Live · React + Motion",
    url: "emmanuel.onwe",
    shot: "portfolio",
    description: "Rebuilt from vanilla HTML to React, with a typing editor, scroll-driven art, and a working terminal.",
    link: { label: "view source", href: "https://github.com/OnweEmmanuel/MyPortfolio" },
  },
  {
    title: "Olutomi Kassim, digital CV",
    badge: "Client site",
    url: "kassimd813-cloud.github.io",
    shot: "graph",
    description: "A digital CV for a Cape Town mathematics educator, designed around graphs and equations, with his teaching career plotted as a timeline.",
    link: { label: "visit the cv", href: "https://kassimd813-cloud.github.io/" },
  },
  {
    title: "Dice Roller",
    badge: "Android",
    url: "github › dice-roller",
    shot: "dice",
    description: "A small Android app from when I was learning mobile fundamentals.",
    link: { label: "view code", href: "https://github.com/OnweEmmanuel/dice-roller" },
  },
  {
    title: "Tic-tac-toe",
    badge: "Python · terminal",
    url: "github › tick-tack-toe",
    shot: "tictactoe",
    description: "A two-player tic-tac-toe game that runs right in the terminal, written in Python.",
    link: { label: "view code", href: "https://github.com/OnweEmmanuel/tick-tack-toe" },
  },
];

export const CODM_USERNAME = "STRANGER亗乂";

export const nowPlaying = [
  "watching: Black Clover",
  "reading: Overgeared",
  "dropping in: CODM BR",
  "builders: all busy (always)",
];

// `facts` are shown as chips. Each stat is a joke "progress bar"; `value` can
// go past 100, the bar just caps out.
export const sideQuests = [
  {
    tag: "BR main",
    title: "Call of Duty: Mobile",
    text: "Battle Royale main, but I'll happily run Multiplayer too. I don't lose, I get lagged. Every win is pure skill; every death is my Wi-Fi's fault. Science.",
    facts: [`IGN: ${CODM_USERNAME}`, "21× Legendary BR", "7× Legendary MP"],
    stat: { label: "Blaming the ping", value: 97 },
  },
  {
    tag: "Since 2019",
    title: "Clash of Clans",
    text: "Building since 2019, with a 'strategic break' in the middle. Now at Town Hall 17, still upgrading walls. The only roadmap I've seen that's longer than enterprise software.",
    facts: ["Town Hall 17", "Dragons", "Balloons", "Lightning spells"],
    stat: { label: "Free builders", value: 0 },
  },
  {
    tag: "Anime",
    title: "One Piece → Black Clover",
    text: "All-time favourite: One Piece. 1,000+ episodes and somehow still too short. Currently on Black Clover: a guy with zero magic screams his way to the top. That's also my debugging strategy.",
    facts: ["Favourite: One Piece", "Watching: Black Clover"],
    stat: { label: "Belief the One Piece is real", value: 100 },
  },
  {
    tag: "Chapter addict",
    title: "Manga & manhwa",
    text: "Currently reading Overgeared and Tower of God. Team Urek Mazino, obviously. I read faster than they release, and cliffhangers should be a punishable offence.",
    facts: ["Overgeared", "Tower of God", "Urek Mazino supremacy"],
    stat: { label: "Patience for next chapter", value: 4 },
  },
  {
    tag: "Undefeated-ish",
    title: "Bowling",
    text: "I'm actually good at this one. I almost always win, so the occasional gutter ball is really just me being kind to everyone else.",
    facts: ["High score: 130+", "Almost always wins"],
    stat: { label: "Win rate (allegedly)", value: 90 },
  },
  {
    tag: "Just for fun",
    title: "Mini golf",
    text: "Not good. Don't care. I have the most fun on the course while losing to people who 'never play'. Also, the windmill hole is rigged.",
    facts: ["Skill: questionable", "Fun: maxed out"],
    stat: { label: "Actual skill", value: 25 },
  },
];

// `includes` is what the client gets; `goodFor` says who it suits.
export const services = [
  {
    title: "Business websites",
    pitch: "Fast, modern websites that help small businesses and professionals get found, look credible and turn visitors into enquiries.",
    includes: [
      "A custom design built around your brand, not a stock template",
      "Responsive layouts that work on phones, tablets and desktops",
      "Contact and enquiry forms that land in your inbox",
      "SEO basics: clear page titles, descriptions and fast load times",
      "Domain, hosting and deployment set up for you",
    ],
    goodFor: "Small businesses, freelancers and personal brands",
    stack: ["React", "Laravel", "HTML & CSS", "JavaScript"],
  },
  {
    title: "Web applications",
    pitch: "Custom software built around how your business actually works, from the database and API through to the screens your team uses every day.",
    includes: [
      "Dashboards, client portals and internal tools",
      "REST APIs and integrations with the services you already use",
      "Database design that keeps your data consistent",
      "Background jobs and queues for slow or heavy work",
      "User accounts, roles and permissions",
    ],
    goodFor: "Teams outgrowing spreadsheets and startups building a product",
    stack: ["Laravel", "ASP.NET / C#", "Angular", "React", "MySQL", "Redis"],
  },
  {
    title: "Fixes & maintenance",
    pitch: "Keep an existing application healthy: bugs traced to their cause, slow pages made faster and code that is safer to change.",
    includes: [
      "Bug investigation and root-cause fixes, not quick patches",
      "Performance work on slow pages and database queries",
      "Framework and dependency upgrades",
      "New features added to an existing codebase",
      "Documentation so the next developer is not starting blind",
    ],
    goodFor: "Apps whose original developer has moved on, or teams with a backlog",
    stack: ["PHP / Laravel", ".NET", "Angular", "MySQL", "Docker"],
  },
];
