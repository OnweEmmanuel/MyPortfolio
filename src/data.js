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
    hello: "hey!",
    level: "native",
    tag: "everyday mode",
    note: "Native. My everyday language for work, docs, debugging and terrible jokes.",
    tokens: ["hello", "ship it", "let's build"],
  },
  {
    name: "Yoruba",
    hello: "Báwo ni?",
    level: "intermediate",
    tag: "heritage",
    note: "My heritage language and a big part of who I am. Intermediate, and still growing with it.",
    tokens: ["Ẹ káàbọ̀ — welcome", "Báwo ni? — how are you", "Ẹ ṣé — thank you"],
  },
  {
    name: "Yala",
    hello: "gbole/agbolehi",
    level: "heritage",
    tag: "dad's language · Cross River",
    note: "My dad's language from Cross River State. I don't know a single word yet — but it's my heritage, so it belongs here.",
    tokens: ["Cross River State", "my dad's language", "0 words so far"],
  },
  {
    name: "Japanese",
    hello: "konnichiwa",
    level: "anime-taught",
    tag: "One Piece energy",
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
    hello: "Hallo!",
    level: "basic",
    tag: "Blue Exorcist",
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
  },
  {
    name: "Don Kruger",
    role: "Product Manager, EasyCrypto",
    company: "EasyCrypto",
    phone: "+27 84 555 3333",
    photo: "don-kruger.jpg",
  },
  {
    name: "Buddy Kassim",
    role: "WeThinkCode",
    company: "WeThinkCode_",
    phone: "+27 84 915 3908",
    photo: "buddy-kassim.jpg",
  },
];

// Nav links, in page order; each id matches a section on the homepage.
export const navItems = [
  { id: "projects", label: "projects" },
  { id: "work", label: "work" },
  { id: "services", label: "capabilities" },
  { id: "stack", label: "stack" },
  { id: "education", label: "education" },
  { id: "references", label: "refs" },
  { id: "side-quests", label: "fun" },
  { id: "languages", label: "langs" },
  { id: "contact", label: "contact" },
];

// Token types: k = keyword, f = name/function, s = string, p = plain, c = comment
// `note` replaces the "representative · simplified" label for real code.
export const editorSnippets = [
  {
    label: "Angular",
    file: "company-search.ts",
    tokens: [
      ["k", "export class"], ["f", " CompanySearchComponent"], ["p", " {\n  "], ["k", "private"],
      ["p", " companies = "], ["f", "inject"], ["p", "("], ["f", "CompanyService"],
      ["p", ");\n\n  "], ["k", "readonly"], ["p", " search = "], ["k", "new"], ["f", " FormControl"],
      ["p", "("], ["s", '""'], ["p", ", { nonNullable: "], ["k", "true"], ["p", " });\n\n  "],
      ["k", "readonly"], ["p", " companies$ = this.search.valueChanges."], ["f", "pipe"],
      ["p", "(\n    "], ["f", "debounceTime"], ["p", "(300),\n    "], ["f", "distinctUntilChanged"],
      ["p", "(),\n    "], ["f", "filter"], ["p", "((term) => term.length > 1),\n    "],
      ["f", "switchMap"], ["p", "((term) => this.companies."], ["f", "search"], ["p", "(term)),\n  );\n}"],
    ],
  },
  {
    label: "React",
    file: "letterWeight.js",
    note: "the code behind this headline",
    // Kept identical to src/components/hero/letterWeight.js by its test.
    tokens: [
      ["k", "export function"], ["f", " letterWeight"], ["p", "(distance, radius) {\n  "], ["k", "const"],
      ["p", " closeness = Math."], ["f", "max"], ["p", "(0, 1 - distance / radius);\n  "], ["k", "return"],
      ["p", " Math."], ["f", "round"], ["p", "(600 + 300 * closeness);\n}"],
    ],
  },
  {
    label: "Node.js",
    file: "company-sync.ts",
    tokens: [
      ["f", "app.post"], ["p", "("], ["s", '"/api/companies/sync"'], ["p", ", "], ["k", "async"],
      ["p", " (req, res, next) => {\n  "], ["k", "const"], ["p", " { registrationNumber } = req.body;\n  "],
      ["k", "if"], ["p", " (!registrationNumber) {\n    "], ["k", "return"], ["p", " res."], ["f", "status"],
      ["p", "(400)\n      ."], ["f", "json"], ["p", "({ error: "], ["s", '"Registration number required"'],
      ["p", " });\n  }\n\n  "], ["k", "try"], ["p", " {\n    "], ["k", "const"],
      ["p", " company = "], ["k", "await"], ["p", " registry."], ["f", "fetch"],
      ["p", "(registrationNumber);\n    "], ["k", "const"], ["p", " saved = "], ["k", "await"],
      ["p", " companies."], ["f", "upsert"], ["p", "(company);\n    res."], ["f", "json"],
      ["p", "({ id: saved.id, status: "], ["s", '"synced"'], ["p", " });\n  } "], ["k", "catch"],
      ["p", " (error) {\n    "], ["k", "next"], ["p", "(error);\n  }\n});"],
    ],
  },
  {
    label: ".NET",
    file: "Tickets.cs",
    tokens: [
      ["f", "app.MapPost"], ["p", "("], ["s", '"/api/tickets"'], ["p", ", "], ["k", "async"],
      ["p", " (\n    "], ["f", "CreateTicketRequest"], ["p", " request, "], ["f", "AppDbContext"],
      ["p", " db) =>\n{\n    "], ["k", "if"], ["p", " ("], ["f", "string.IsNullOrWhiteSpace"],
      ["p", "(request.Subject))\n        "], ["k", "return"], ["p", " Results."], ["f", "BadRequest"],
      ["p", "("], ["s", '"A subject is required."'], ["p", ");\n\n    "], ["k", "var"],
      ["p", " ticket = "], ["k", "new"], ["f", " Ticket"], ["p", "(request.Subject, request.CustomerId);\n    db.Tickets."],
      ["f", "Add"], ["p", "(ticket);\n    "], ["k", "await"], ["p", " db."], ["f", "SaveChangesAsync"],
      ["p", "();\n\n    "], ["k", "return"], ["p", " Results."], ["f", "Created"],
      ["p", "("], ["s", '$"/api/tickets/{ticket.Id}"'], ["p", ", ticket);\n});"],
    ],
  },
  {
    label: "Laravel",
    file: "SyncCompany.php",
    tokens: [
      ["k", "final class"], ["f", " SyncCompany "], ["k", "implements"], ["f", " ShouldQueue"],
      ["p", "\n{\n    "], ["k", "use"], ["f", " Queueable"], ["p", ";\n\n    "],
      ["k", "public function"], ["f", " __construct"], ["p", "(\n        "], ["k", "private"],
      ["f", " string"], ["p", " $registrationNumber,\n    ) {}\n\n    "], ["k", "public function"],
      ["f", " handle"], ["p", "("], ["f", "Registry"], ["p", " $registry): "], ["f", "void"],
      ["p", "\n    {\n        $external = $registry->"], ["f", "find"], ["p", "($this->registrationNumber);\n\n        "],
      ["f", "DB"], ["p", "::"], ["f", "transaction"], ["p", "("], ["k", "fn"],
      ["p", " () => "], ["f", "Company"], ["p", "::"], ["f", "updateOrCreate"], ["p", "(\n            ["],
      ["s", "'registration_number'"], ["p", " => $external->number],\n            ["], ["s", "'name'"],
      ["p", " => $external->name, "], ["s", "'status'"], ["p", " => $external->status],\n        ));\n    }\n}"],
    ],
  },
];

export const technologyGroups = [
  { label: "languages", skills: ["JavaScript", "TypeScript", "C#", "PHP", "Java"] },
  { label: "backend", skills: ["Node.js", ".NET", "Laravel"] },
  { label: "frontend", skills: ["Angular", "React"] },
  { label: "data + cache", skills: ["MySQL", "MongoDB", "Redis"] },
  { label: "tools", skills: ["Git", "Docker"] },
];

// Career summary shown above the timeline.
export const experienceSummary = [
  { value: "5+", label: "years building software professionally" },
  { value: "4", label: "roles across 3 organisations, from intern to full-stack engineer" },
  { value: "2019 → 2026", label: "across fintech, SaaS and tech education" },
];

// Dates are "YYYY-MM" or "YYYY". When both ends have a month, the duration is
// worked out automatically. Roles use `groups` (headed lists) or `points`
// (a flat list). `stack` shows technologies; `focus` shows areas of work.
export const experience = [
  {
    hash: "a3f9c14",
    head: true,
    dense: true,
    company: "InfoDocs",
    role: "Full-Stack Engineer",
    start: "2024-05",
    end: "2026-09",
    summary:
      "Full-stack engineer on InfoDocs, a B2B company-secretariat platform for South African companies holding records on approximately 159,000 companies. I owned data integrity across the platform, keeping records synchronised with CIPC and multiple third-party data providers, and worked across an Angular and TypeScript frontend, a Laravel (PHP) backend and a MySQL database.",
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
    stack: ["PHP", "Laravel", "Angular", "TypeScript", "JavaScript", "REST APIs", "MySQL", "Docker", "Git", "Bitbucket", "Jira", "Confluence", "Postman", "PHPUnit"],
  },
  {
    hash: "7be2101",
    company: "EasyCrypto",
    role: "Full-Stack Software Developer",
    start: "2021-02",
    end: "2023-11",
    dense: true,
    summary:
      "Full-stack software developer on EasyCrypto, a high-volume cryptocurrency exchange later integrated with EasyEquities. I worked across the stack on MySQL, stored procedures, API endpoints, backend services and UI changes, in a paired-programming team.",
    groups: [
      {
        title: "full-stack & delivery",
        points: [
          "Worked across the full stack on a high-volume exchange: MySQL, stored procedures, API endpoints, backend services and UI changes.",
          "Worked in a paired-programming team on bug fixes, testing and release process improvements.",
        ],
      },
      {
        title: "product & UI",
        points: [
          "Designed the login announcement modal, including its dismiss-and-resurface logic: shown once, then only returning when new content exists. It remains in production, unchanged, years later.",
        ],
      },
    ],
    stack: ["ASP.NET", "C#", "SQL Stored Procedures", "MySQL", "REST APIs", "Azure DevOps"],
  },
  {
    hash: "c04d9e2",
    company: "WeThinkCode_",
    role: "Developer Intern · Technical Assistant & Student Mentor",
    tenures: [
      { role: "Technical Assistant & Student Mentor", start: "2020-08", end: "2021-05" },
      { role: "Full-Stack Developer Internship", start: "2019-02", end: "2019-05" },
    ],
    dense: true,
    summary:
      "Early roles building an internal student-records tool and supporting students through debugging, code review, onboarding and project delivery.",
    groups: [
      {
        title: "internal tooling",
        points: [
          "Co-built Staff Views, consolidating student records from separate systems into one editable interface.",
        ],
      },
      {
        title: "mentorship",
        points: [
          "Supported students through debugging, code review, onboarding and project delivery.",
        ],
      },
    ],
    focus: ["Internal Tooling", "Mentorship", "Debugging"],
  },
];

export const education = [
  {
    name: "MANCOSA",
    url: "https://www.mancosa.co.za/",
    qualification: "Bachelor of Commerce in Information Technology Management",
    field: "Information Technology",
    dates: "Jan 2023 – Dec 2026",
    completed: true,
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
    completed: true,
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
    skills: ["PostgreSQL", "MySQL", "SQLite", "Redis", "MongoDB", "Stored Procedures", "Drift"],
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

// `scene: true` marks the projects that get their own full-screen scene.
export const projects = [
  {
    title: "Kepa",
    scene: true,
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
    scene: true,
    badge: "Platform · 2024–26",
    url: "infodocs.co.za",
    shot: "api",
    description: "Full-stack work on a company-secretarial platform: an Angular and TypeScript frontend, a Laravel backend, and records kept in sync across several data providers.",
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
    scene: true,
    badge: "Platform · 2021–23",
    url: "crypto.easyequities.co.za",
    shot: "crypto",
    description: "Full-stack work on EasyEquities' crypto platform. I designed its login announcement: shown once, then back only when there's something new. It's still live, unchanged, years later.",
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
    icon: "🔫",
    text: "Battle Royale main, but I'll happily run Multiplayer too. I don't lose, I get lagged. Every win is pure skill; every death is my Wi-Fi's fault. Science.",
    facts: [`IGN: ${CODM_USERNAME}`, "21× Legendary BR", "7× Legendary MP"],
    stat: { label: "Blaming the ping", value: 97 },
  },
  {
    tag: "Since 2019",
    title: "Clash of Clans",
    icon: "🏰",
    text: "Building since 2019, with a 'strategic break' in the middle. Now at Town Hall 17, still upgrading walls. The only roadmap I've seen that's longer than enterprise software.",
    facts: ["Town Hall 17", "Dragons", "Balloons", "Lightning spells"],
    stat: { label: "Free builders", value: 0 },
  },
  {
    tag: "Anime",
    title: "One Piece → Black Clover",
    icon: "🏴‍☠️",
    text: "All-time favourite: One Piece. 1,000+ episodes and somehow still too short. Currently on Black Clover: a guy with zero magic screams his way to the top. That's also my debugging strategy.",
    facts: ["Favourite: One Piece", "Watching: Black Clover"],
    stat: { label: "Belief the One Piece is real", value: 100 },
  },
  {
    tag: "Chapter addict",
    title: "Manga & manhwa",
    icon: "📚",
    text: "Currently reading Overgeared and Tower of God. Team Urek Mazino, obviously. I read faster than they release, and cliffhangers should be a punishable offence.",
    facts: ["Overgeared", "Tower of God", "Urek Mazino supremacy"],
    stat: { label: "Patience for next chapter", value: 4 },
  },
  {
    tag: "Undefeated-ish",
    title: "Bowling",
    icon: "🎳",
    text: "I'm actually good at this one. I almost always win, so the occasional gutter ball is really just me being kind to everyone else.",
    facts: ["High score: 130+", "Almost always wins"],
    stat: { label: "Win rate (allegedly)", value: 90 },
  },
  {
    tag: "Just for fun",
    title: "Mini golf",
    icon: "⛳",
    text: "Not good. Don't care. I have the most fun on the course while losing to people who 'never play'. Also, the windmill hole is rigged.",
    facts: ["Skill: questionable", "Fun: maxed out"],
    stat: { label: "Actual skill", value: 25 },
  },
];

export const services = [
  {
    title: "Full-stack product development",
    pitch: "Build and improve features across the frontend, API and database, within an existing product architecture.",
    includes: [
      "New product features and internal workflows",
      "Angular or React interfaces backed by REST APIs",
      "Application logic and supporting database changes",
    ],
  },
  {
    title: "APIs, integrations & data integrity",
    pitch: "Connect systems and keep their data consistent, traceable and safe to change.",
    includes: [
      "REST API endpoints and third-party integrations",
      "Data synchronisation, validation and change provenance",
      "Reporting and workflows built around shared data",
    ],
  },
  {
    title: "Maintaining & improving existing systems",
    pitch: "Work through real production code to fix defects, improve behaviour and make future changes safer.",
    includes: [
      "Root-cause debugging and regression testing",
      "Performance and database-query improvements",
      "Framework upgrades, documentation and peer review",
    ],
  },
];

// Made-up content for the two working demos in the project scenes.
export const demoAnnouncements = [
  { title: "Scheduled maintenance", text: "Trading pauses this Sunday from 02:00 to 04:00. Your balances aren't affected." },
  { title: "New: price alerts", text: "Pick a price and we'll let you know when it's reached." },
  { title: "Your statement is ready", text: "This year's statement can now be downloaded from your profile." },
];

export const demoCompanies = [
  { name: "Example Bakery (Pty) Ltd", number: "0000/000001/07", status: "In business", source: "provider feed" },
  { name: "Example Freight (Pty) Ltd", number: "0000/000002/07", status: "In business", source: "internal user" },
  { name: "Example Studios Ltd", number: "0000/000003/06", status: "Deregistered", source: "provider feed" },
  { name: "Sample Solar (Pty) Ltd", number: "0000/000004/07", status: "In business", source: "provider feed" },
  { name: "Sample Foods Ltd", number: "0000/000005/06", status: "Annual return due", source: "internal user" },
  { name: "Sample Books (Pty) Ltd", number: "0000/000006/07", status: "In business", source: "provider feed" },
  { name: "Demo Motors (Pty) Ltd", number: "0000/000007/07", status: "Annual return due", source: "provider feed" },
  { name: "Demo Health NPC", number: "0000/000008/08", status: "In business", source: "internal user" },
];
