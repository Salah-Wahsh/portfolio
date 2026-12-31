export type Evidence = {
  id: string;
  claim: string;
  context: string;
};

export type Metric = {
  beforeValue: number;
  afterValue: number;
  unit: string;
  beforeLabel: string;
  afterLabel: string;
};

export type WorkEntry = {
  id: string;
  org: string;
  role: string;
  period: string;
  summary: string;
  stack: string[];
  points: Array<{
    label: string;
    before?: string;
    after: string;
    metric?: Metric;
    evidenceId: string;
  }>;
};

export const profile = {
  name: "Salah Wahsh",
  positioning: "Forward Deployed Engineer",
  subPositioning: "Security-aware full-stack and mobile software engineer",
  headline:
    "I build production web, mobile and backend systems where product speed meets reliability and security. I also taught Ethical Hacking and Software Security labs at AASTMT.",
  roles: [
    { title: "Software Development Engineer I", org: "noon", kind: "Full time" },
    { title: "Cybersecurity Teaching Assistant", org: "AASTMT", kind: "Part time", period: "Sep 2024 to Dec 2026" },
  ],
  location: "Cairo, Egypt (UTC+2)",
  status: "Open to global remote and EU/GCC relocation",
  links: {
    email: "salahwahsh12@gmail.com",
    github: "https://github.com/Salah-Wahsh",
    linkedin: "https://www.linkedin.com/in/salah-wahsh-001/",
    ehLab: "https://salah-wahsh.github.io/EH-AAST/",
  },
} as const;

export const cvs = [
  { id: "fullstack", label: "Full-Stack / Mobile CV", file: "Salah_Wahsh_CV_FullStack_Mobile_2027_Public.pdf" },
  { id: "appsec", label: "AppSec SWE CV", file: "Salah_Wahsh_CV_AppSec_SWE_2027_Public.pdf" },
  { id: "academic", label: "Academic CV", file: "Salah_Wahsh_CV_Academic_2027_Public.pdf" },
] as const;

export const evidence: Evidence[] = [
  {
    id: "noon-workforce-app",
    claim:
      "Helped build a bilingual EN and AR workforce mobile app on Expo Router, with RTL layout checks and split Android and iOS Jest suites, alongside its FastAPI backend and Next.js operations and admin portals, and prepared 11 Android release versions.",
    context: "noon, Software Development Engineer I, Aug 2025 to present",
  },
  {
    id: "noon-issue-routing",
    claim:
      "Helped build employee issue reporting across the mobile app, the Next.js portal and the FastAPI backend, and after feedback from operations staff in a live demo added routing by site and category, so a report reaches the responder team for that site, falls back to another team where a site has no responder for that category, and moves to an escalation team when it passes its deadline.",
    context: "noon, employee issue reporting",
  },
  {
    id: "noon-rbac",
    claim:
      "Connected an API to a central permission service, so the API and web app follow the same access rules.",
    context: "noon, platform authorization",
  },
  {
    id: "noon-android-sso",
    claim:
      "Extended an existing shared-device Android sign-in integration to 3 peer apps behind a signature-protected provider, guarded logout against delayed restore callbacks, fixed an oversized cookie header and gated sensitive screens against capture.",
    context: "noon, mobile identity",
  },
  {
    id: "noon-build-time",
    claim:
      "Cut identical-source Android staging builds from 8m39s cold to 5m15s warm by preinstalling the JDK and running SDK, npm and validation work in parallel with Gradle.",
    context: "noon, CI/CD",
  },
  {
    id: "noon-pipeline-security",
    claim:
      "Wired baseline-aware dependency audits, gitleaks secret scanning on pull requests and Cloud Secret Manager into CI, and added automated API tests with pytest.",
    context: "noon, CI/CD and test ownership",
  },
  {
    id: "noon-stack",
    claim:
      "Work daily in TypeScript, Python, React Native (Expo), Next.js, FastAPI, Docker and Google Cloud (Cloud Build, Secret Manager, Cloud Storage, BigQuery).",
    context: "noon, current stack",
  },
  {
    id: "storktech",
    claim:
      "Contributed to the Triple A platform across a React frontend, a NestJS backend and a shared TypeScript models package, including mobile app tour and offers features, event-driven backend architecture, JWT and third-party OAuth authentication and production observability.",
    context: "STORKTECH, Full Stack Web Developer, Dec 2023 to Aug 2025, part time then full time from Feb 2025",
  },
  {
    id: "storktech-web",
    claim:
      "Delivered client and marketing web systems alongside the platform, working sprints in Jira and Confluence.",
    context: "STORKTECH, Full Stack Web Developer, Dec 2023 to Aug 2025",
  },
  {
    id: "siware-offline-llm",
    claim:
      "Built an internal admin dashboard that turned natural-language questions into dynamic database queries and visual reports using a fully offline GPT4All model, with zero cloud data leakage.",
    context: "Si-Ware Systems (NeoSpectra team) internship, Aug to Sep 2023",
  },
  {
    id: "siware-workflow",
    claim:
      "Worked inside a structured GitHub and JIRA CI/CD workflow with dev, test and prod branching, release versioning and artifact management.",
    context: "Si-Ware Systems internship",
  },
  {
    id: "teaching-span",
    claim:
      "Taught practical undergraduate labs across three year levels: Ethical Hacking and Penetration Testing (4th year), Software Security (3rd year) and Problem Solving (1st year).",
    context: "AASTMT, Teaching Assistant, Sep 2024 to Dec 2026",
  },
  {
    id: "eh-aast-portal",
    claim:
      "Built EH-AAST, an open-source interactive web lab portal for 4th-year Ethical Hacking and Penetration Testing (CCY4202), with guided labs, cheatsheets, tooling references and an HTTP request highlighter.",
    context: "AASTMT, Teaching Assistant",
  },
  {
    id: "eh-aast-labs",
    claim:
      "Published 8 lab pages in that portal, running from security concepts and Burp Suite through SQL injection, cross-site scripting, broken access control, file upload, OS command injection and recon.",
    context: "AASTMT, EH-AAST portal, read at commit 207f801",
  },
  {
    id: "sws-curriculum",
    claim:
      "Authored and delivered 11 structured Software Security lab sections for 3rd-year CS and managed grading across the CY1 and CY2 cohorts.",
    context: "AASTMT, Teaching Assistant",
  },
  {
    id: "gdsc",
    claim:
      "As GDSC AASTMT-Cairo Co-Lead and Head of Cybersecurity, authored and delivered a 7-session cybersecurity track and co-launched a Big Data track with 25 GDSC MENA chapters, enrolling 70+ students from AASTMT-Cairo.",
    context: "Google Developer Student Clubs, Sep 2022 to Jul 2023",
  },
  {
    id: "homelab",
    claim:
      "Run a self-hosted Linux Docker home lab of 10 containers, including Caddy for reverse proxy and automatic TLS, AdGuardHome for network-wide DNS filtering, Immich, Jellyfin, Syncthing, Dockge and Homepage.",
    context: "Personal infrastructure",
  },
  {
    id: "mac-hdmi-fix",
    claim:
      "Wrote mac-hdmi-fix, an MIT-licensed Shell and Swift utility that reads a monitor's own EDID, switches an Apple Silicon Mac to full-range RGB at the highest rate the monitor offers, replaces the 1.961 TV gamma profile macOS generates, and reverts to the saved baseline on one command, with no sudo and no reboot.",
    context: "Open source, Dec 2026, read at commit 703e9e8",
  },
  {
    id: "joyroom-volume",
    claim:
      "Wrote joyroom-usb-volume-macos, an MIT-licensed Swift menu-bar app that uses Core Audio process taps to attenuate system audio in software for budget USB-C DAC headphones whose firmware ignores volume commands, with per-frame smoothing and an optional ear-safety ceiling, and no kernel extension or third-party driver.",
    context: "Open source, Dec 2026, read at commit f4609b9",
  },
  {
    id: "rustbridge",
    claim:
      "Wrote RustBridge, an MIT-licensed iPhone USB transfer and file manager for Linux with a pure-Rust protocol stack over the usbmuxd socket, lockdownd and Apple File Conduit, atomic verified transfers that never leave a corrupt partial file, and both a non-blocking egui desktop GUI and a scriptable CLI.",
    context: "Open source, read at commit 3ba9918",
  },
  {
    id: "nbe",
    claim:
      "Placed with the Endpoint Security team, with hands-on exposure to SOC analysis, Active Directory, network monitoring, enterprise encryption, virtualization, disaster recovery and data centre operations.",
    context: "National Bank of Egypt, IT and Security intern, Jul to Aug 2022",
  },
  {
    id: "bloodshare",
    claim:
      "Built the web application and database layers of BloodShare, a blockchain-backed blood donation platform paired with an ML regional demand forecast, graded A+ as the senior graduation project.",
    context: "AASTMT B.Sc. graduation project, 2023",
  },
  {
    id: "ecpc",
    claim: "Placed 26th in The 2020 AAST Collegiate Programming Contest (ICPC/ACPC).",
    context: "Competitive programming, Nov 2020",
  },
  {
    id: "degree",
    claim:
      "B.Sc. Computer Science from AASTMT, Magna cum laude, GPA 3.75 of 4.0 across 144 credit hours.",
    context: "Sep 2019 to Jul 2023",
  },
  {
    id: "aws-ccp",
    claim: "AWS Certified Cloud Practitioner, passed June 2025, Credly verified.",
    context: "Amazon Web Services certification",
  },
  {
    id: "cyberops",
    claim:
      "Cisco CyberOps Associate course completion through Cisco Networking Academy, covering SOC threat analysis, Linux and Windows security analysis, network protocols and security operations.",
    context: "Cisco Networking Academy, May 2023",
  },
  {
    id: "codebase",
    claim:
      "Built multi-module dashboards and e-commerce interfaces with Laravel, Tailwind CSS and AdminLTE.",
    context: "Codebase-tech.com, freelance frontend, 2022",
  },
];

export const skills: Array<{ group: string; items: string[] }> = [
  {
    group: "Languages",
    items: ["TypeScript", "JavaScript", "Python", "Swift", "Rust", "SQL", "PHP", "C++"],
  },
  {
    group: "Frontend and mobile",
    items: ["React", "Next.js (App Router, SSR)", "React Native", "Expo", "Tailwind CSS", "Vite"],
  },
  {
    group: "Backend and data",
    items: ["FastAPI", "NestJS", "Node.js", "PostgreSQL", "MySQL", "BigQuery", "REST", "Event-driven services"],
  },
  {
    group: "Cloud and delivery",
    items: ["Google Cloud", "Cloud Build", "Secret Manager", "Cloud Storage", "AWS", "Docker", "Caddy", "CI/CD"],
  },
  {
    group: "Security",
    items: [
      "OWASP",
      "Application security",
      "Penetration testing",
      "Ethical hacking",
      "OAuth 2.0",
      "JWT",
      "RBAC and policy-based access control",
      "SSO",
      "Secret scanning (gitleaks)",
      "Dependency scanning",
      "SOC analysis",
      "Active Directory",
    ],
  },
  {
    group: "Testing",
    items: ["Jest", "Playwright", "pytest", "Vitest", "Automated test ownership"],
  },
  {
    group: "Ways of working",
    items: ["Teaching and mentoring", "Jira and Confluence", "Arabic and English product work"],
  },
];

export const work: WorkEntry[] = [
  {
    id: "noon",
    org: "noon",
    role: "Software Development Engineer I",
    period: "Aug 2025 to present",
    summary:
      "A bilingual workforce product: a mobile app for staff, operations and admin portals for the people running them, and a FastAPI backend under both. I work on that product with other engineers, and on the identity, authorization and build systems around it.",
    stack: ["React Native (Expo)", "Next.js App Router", "FastAPI", "Python", "TypeScript", "Google Cloud Build", "Docker"],
    points: [
      {
        label: "Employee issue reporting",
        after:
          "Helped build issue reporting across the mobile app, the Next.js portal and the FastAPI backend. After feedback from operations staff in a live demo, a report routes by site and category to the responder team for that site, falls back to another team where a site has no responder for that category, and moves to an escalation team once its deadline passes.",
        evidenceId: "noon-issue-routing",
      },
      {
        label: "Workforce product",
        after:
          "Helped build the EN and AR mobile app, its FastAPI backend and the Next.js operations and admin portals, and prepared 11 Android release versions.",
        evidenceId: "noon-workforce-app",
      },
      {
        label: "Shared-device sign-in",
        before: "Shared Android sign-in reached one app.",
        after:
          "Extended to 3 peer apps behind a signature-protected provider, with logout guarded against delayed restore callbacks and sensitive screens gated against capture.",
        evidenceId: "noon-android-sso",
      },
      {
        label: "Android staging build",
        before: "Identical-source staging builds took 8m39s cold.",
        after: "Preinstalling the JDK and parallelising setup with Gradle brought a warm run to 5m15s.",
        metric: { beforeValue: 519, afterValue: 315, unit: "s", beforeLabel: "8m39s cold", afterLabel: "5m15s warm" },
        evidenceId: "noon-build-time",
      },
    ],
  },
  {
    id: "storktech",
    org: "STORKTECH",
    role: "Full Stack Web Developer, part time then full time from Feb 2025",
    period: "Dec 2023 to Aug 2025",
    summary:
      "The Triple A platform, built as a React frontend and a NestJS backend with a shared TypeScript models package between them, so both sides compile against the same contract. I contributed across all three, plus the client and marketing web systems beside them.",
    stack: ["TypeScript", "React", "NestJS", "Shared models package", "JWT and OAuth", "Jira"],
    points: [
      {
        label: "Triple A platform",
        after:
          "Frontend, backend and the shared models package between them, with mobile app tour and offers features, event-driven backend architecture, JWT and third-party OAuth authentication and production observability.",
        evidenceId: "storktech",
      },
      {
        label: "Client and marketing web",
        after: "Client and marketing web systems delivered beside the platform, in sprints run through Jira and Confluence.",
        evidenceId: "storktech-web",
      },
    ],
  },
  {
    id: "siware",
    org: "Si-Ware Systems",
    role: "Software Development Intern, NeoSpectra team",
    period: "Aug to Sep 2023",
    summary:
      "An internal admin dashboard that turns plain-language questions into database queries and visual reports, running its language model completely offline so there is zero cloud data leakage.",
    stack: ["Node.js", "React", "PostgreSQL", "GPT4All (fully offline)"],
    points: [
      {
        label: "Natural-language analytics",
        after:
          "A fully offline GPT4All model inside an internal admin dashboard, turning plain-language questions into dynamic database queries and visual reports.",
        evidenceId: "siware-offline-llm",
      },
      {
        label: "Release workflow",
        after: "Dev, test and prod branching with release versioning and artifact management, in a GitHub and JIRA workflow.",
        evidenceId: "siware-workflow",
      },
    ],
  },
];

export type Lab = { number: string; title: string; href: string };

const LAB_BASE = "https://salah-wahsh.github.io/EH-AAST/labs";

export const teaching = {
  courses: [
    {
      year: "4th year",
      name: "Ethical Hacking and Penetration Testing",
      code: "CCY4202",
      detail: "The course the EH-AAST portal was built for.",
      evidenceId: "eh-aast-portal",
    },
    {
      year: "3rd year",
      name: "Software Security",
      code: "SWS",
      detail: "11 lab sections authored and delivered, with grading across the CY1 and CY2 cohorts.",
      evidenceId: "sws-curriculum",
    },
    {
      year: "1st year",
      name: "Problem Solving",
      code: null,
      detail: "First programming labs, where the habits start.",
      evidenceId: "teaching-span",
    },
  ],
  labSections: 11,
  labs: [
    { number: "01", title: "Security concepts and web prerequisites", href: `${LAB_BASE}/lab01.html` },
    { number: "02", title: "Web app basics and Burp Suite", href: `${LAB_BASE}/lab02.html` },
    { number: "03", title: "SQL injection", href: `${LAB_BASE}/lab03.html` },
    { number: "04", title: "Cross-site scripting", href: `${LAB_BASE}/lab04.html` },
    { number: "05", title: "Broken access control", href: `${LAB_BASE}/lab05.html` },
    { number: "06", title: "File upload vulnerabilities and web shells", href: `${LAB_BASE}/lab06.html` },
    { number: "06B", title: "OS command injection", href: `${LAB_BASE}/lab06b.html` },
    { number: "07", title: "Recon, scanning and enumeration", href: `${LAB_BASE}/lab07.html` },
  ] satisfies Lab[],
  community: [
    { label: "Cybersecurity track", detail: "7 sessions authored and delivered, from web CTFs to security careers." },
    { label: "Big Data track", detail: "Co-launched with 25 GDSC MENA chapters, 70+ students from AASTMT-Cairo." },
  ],
} as const;

export type Tool = {
  id: string;
  name: string;
  annoyance: string;
  how: string;
  licence: string;
  href: string;
  evidenceId: string;
  illustration: "display" | "volume" | "transfer";
};

export const openSource: Tool[] = [
  {
    id: "mac-hdmi-fix",
    name: "mac-hdmi-fix",
    annoyance:
      "Plug an Apple Silicon Mac into an HDMI monitor and the picture turns milky, because macOS decides the monitor is a television.",
    how: "It reads the monitor's own EDID, switches the live display to full-range RGB at the highest rate that monitor offers, replaces the 1.961 TV gamma profile macOS generated with one built from the real primaries, and keeps a one-command revert to the saved baseline. Shell and Swift, no sudo and no reboot.",
    licence: "MIT",
    href: "https://github.com/Salah-Wahsh/mac-hdmi-fix",
    evidenceId: "mac-hdmi-fix",
    illustration: "display",
  },
  {
    id: "joyroom-usb-volume-macos",
    name: "joyroom-usb-volume-macos",
    annoyance:
      "Some budget USB-C headphones play everything at full volume: the Mac's slider moves, the sound does not.",
    how: "A menu-bar app taps system audio through Core Audio process taps, follows the volume macOS thinks it is sending and attenuates the signal in software before it leaves the Mac, with per-frame smoothing and an optional ear-safety ceiling. Swift, no kernel extension and no driver.",
    licence: "MIT",
    href: "https://github.com/Salah-Wahsh/joyroom-usb-volume-macos",
    evidenceId: "joyroom-volume",
    illustration: "volume",
  },
  {
    id: "rustbridge",
    name: "RustBridge",
    annoyance:
      "Copying a few gigabytes off an iPhone on Linux tends to freeze halfway through, and leaves a half-written file behind.",
    how: "A pure-Rust protocol stack over the usbmuxd socket, lockdownd and Apple File Conduit, with no OpenSSL and no libimobiledevice FFI. Every transfer streams into a temporary file, is flushed, size checked and optionally hashed, then committed with an atomic rename, so an unplugged cable cannot leave a corrupt file. Desktop GUI in egui, plus a CLI.",
    licence: "MIT",
    href: "https://github.com/Salah-Wahsh/RustBridge",
    evidenceId: "rustbridge",
    illustration: "transfer",
  },
];

export type HomelabService = { id: string; label: string; role: string };

export const homelab: {
  containerCount: number;
  caption: string;
  entryId: string;
  groups: Array<{ name: string; nodes: HomelabService[] }>;
} = {
  containerCount: 10,
  caption:
    "Selected services from a 10-container Docker stack on one Linux host, grouped by what they do. Caddy is the entry layer. No per-service route is drawn.",
  entryId: "caddy",
  groups: [
    {
      name: "Networking and security",
      nodes: [
        { id: "caddy", label: "Caddy", role: "Reverse proxy and automatic TLS" },
        { id: "adguard", label: "AdGuardHome", role: "Network-wide DNS filtering and sinkhole" },
      ],
    },
    {
      name: "Cloud and media",
      nodes: [
        { id: "immich", label: "Immich", role: "Private photo cloud" },
        { id: "jellyfin", label: "Jellyfin", role: "Media server" },
        { id: "syncthing", label: "Syncthing", role: "Encrypted peer-to-peer file sync" },
      ],
    },
    {
      name: "Operations",
      nodes: [
        { id: "dockge", label: "Dockge", role: "Compose stack management" },
        { id: "homepage", label: "Homepage", role: "Service dashboard" },
      ],
    },
  ],
};

export const timeline = [
  {
    org: "noon",
    role: "Software Development Engineer I",
    period: "Aug 2025 to present",
    kind: "Full time",
    place: "Cairo, Egypt",
    points: ["noon-workforce-app", "noon-issue-routing"],
  },
  {
    org: "AASTMT",
    role: "Teaching Assistant, Cybersecurity and Software Security labs",
    period: "Sep 2024 to Dec 2026",
    kind: "Part time",
    place: "Cairo, Egypt",
    points: ["teaching-span"],
  },
  {
    org: "STORKTECH",
    role: "Full Stack Web Developer",
    period: "Dec 2023 to Aug 2025",
    kind: "Part time, then full time from Feb 2025",
    place: "Cairo, Egypt",
    points: ["storktech"],
  },
  {
    org: "Si-Ware Systems",
    role: "Software Development Intern, NeoSpectra team",
    period: "Aug to Sep 2023",
    kind: "Internship",
    place: "Cairo, Egypt",
    points: ["siware-offline-llm"],
  },
  {
    org: "National Bank of Egypt",
    role: "IT and Security Intern, Endpoint Security team",
    period: "Jul to Aug 2022",
    kind: "Internship",
    place: "Cairo, Egypt",
    points: ["nbe"],
  },
  {
    org: "Codebase-tech.com",
    role: "Frontend / Full-Stack Developer",
    period: "2022",
    kind: "Freelance",
    place: "Remote",
    points: ["codebase"],
  },
] as const;

export const credentials = [
  { label: "B.Sc. Computer Science, AASTMT", detail: "Magna cum laude, GPA 3.75 of 4.0", year: "2023" },
  { label: "The 2020 AAST Collegiate Programming Contest (ICPC/ACPC)", detail: "26th place", year: "2020" },
  { label: "AWS Certified Cloud Practitioner", detail: "Amazon Web Services, Credly verified", year: "2025" },
  { label: "Cisco CyberOps Associate", detail: "Cisco Networking Academy course completion", year: "2023" },
  { label: "TOEFL iBT", detail: "5.5 of 6.0, 110 of 120, CEFR C1", year: "2026" },
  { label: "Google IT Support Professional Certificate", detail: "Google, Credly verified", year: "2022" },
  { label: "GDSC AASTMT-Cairo", detail: "Co-Lead and Head of Cybersecurity", year: "2022 to 2023" },
] as const;

export type RolePreset = {
  id: string;
  label: string;
  title: string;
  brief: string[];
  evidenceIds: string[];
};

export const rolePresets: RolePreset[] = [
  {
    id: "fde",
    label: "Forward Deployed Engineer",
    title: "Mission brief: Forward Deployed Engineer",
    brief: [
      "Forward deployed is how I position myself. The closest match in my record is the noon work: a bilingual workforce product for operations staff who use it in Arabic and English, built with other engineers across a React Native app, a FastAPI backend and two Next.js portals, with 11 Android release versions prepared.",
      "Employee issue reporting is the clearest example. I helped build it across the app, the portal and the backend. Operations staff saw it in a live demo, and their feedback changed it: a report now routes by site and category to the responder team for that site, falls back to another team where a site has no responder for that category, and moves to an escalation team once its deadline passes.",
      "The other half of the job is the work inside a system that is already running. Parallelising the Android staging build took identical-source runs from 8m39s cold to 5m15s warm, and shared sign-in reached 3 more Android apps behind a signature-protected provider with the restore path rechecking the live session.",
      "Explaining a technical system to people who did not build it was weekly work for me. I taught Ethical Hacking and Penetration Testing to 4th years, Software Security to 3rd years and Problem Solving to 1st years, and I authored and delivered a 7-session cybersecurity track for GDSC AASTMT-Cairo.",
    ],
    evidenceIds: ["noon-workforce-app", "noon-issue-routing", "noon-build-time", "noon-android-sso", "teaching-span", "siware-offline-llm"],
  },
  {
    id: "fullstack",
    label: "Full-Stack / Mobile SWE",
    title: "Mission brief: Full-Stack and Mobile Software Engineer",
    brief: [
      "Front to back in one stack, in production: React Native and Expo on mobile, Next.js App Router with server-side rendering for the web portals, FastAPI and Python behind them, mostly in TypeScript. Employee issue reporting runs across all three, and eleven Android release versions were prepared, not one launch.",
      "Before noon I contributed to the Triple A platform at STORKTECH across a React frontend, a NestJS backend and the shared TypeScript models package between them, with event-driven services and JWT and OAuth authentication, from December 2023 to August 2025, part time at first and full time from February 2025.",
      "Earlier, as an intern at Si-Ware Systems, I built an offline-LLM analytics dashboard in Node.js, React and PostgreSQL. Outside work I write systems tools in Swift and Rust and run a 10-container Linux Docker home lab.",
    ],
    evidenceIds: ["noon-workforce-app", "noon-issue-routing", "noon-stack", "storktech", "siware-offline-llm", "mac-hdmi-fix", "noon-pipeline-security"],
  },
  {
    id: "appsec",
    label: "AppSec SWE",
    title: "Mission brief: Application Security Engineer",
    brief: [
      "Two sides that rarely sit in one person: shipping the application, and teaching how applications break. On the teaching side I ran 4th-year Ethical Hacking and Penetration Testing labs, published 8 of them as an open lab portal, and wrote 11 Software Security lab sections.",
      "On the engineering side the work is authorization and identity in production. Connected an API to a central permission service, so the API and web app follow the same access rules. On mobile, shared Android sign-in extended to 3 peer apps behind a signature-protected provider, logout guarded against delayed restore callbacks, and sensitive screens gated against capture.",
      "Pipeline security is part of the same job. I wired baseline-aware dependency audits, gitleaks secret scanning and Cloud Secret Manager into CI, and added automated API tests with pytest.",
    ],
    evidenceIds: ["noon-rbac", "noon-android-sso", "noon-pipeline-security", "eh-aast-portal", "eh-aast-labs", "sws-curriculum", "nbe"],
  },
  {
    id: "msc",
    label: "M.Sc. Admissions",
    title: "Mission brief: M.Sc. Computer Science / Cybersecurity admissions",
    brief: [
      "Academic record first: a B.Sc. in Computer Science from AASTMT, Magna cum laude, GPA 3.75 of 4.0 across 144 credit hours, with coursework across the full mathematics, theory, systems and security spine of the degree. My graduation project was graded A+.",
      "BloodShare paired tamper-resistant blockchain logging for blood-bank inventory with an ML regional demand forecast, and I built its web application and database layers. I also taught undergraduate labs across three year levels, including the 11 Software Security lab sections I wrote and the 8 published Ethical Hacking labs.",
      "Language and competition requirements are already met: TOEFL iBT 5.5 of 6.0, 110 of 120, CEFR C1, and 26th place in The 2020 AAST Collegiate Programming Contest (ICPC/ACPC).",
    ],
    evidenceIds: ["degree", "bloodshare", "teaching-span", "sws-curriculum", "eh-aast-labs", "ecpc", "gdsc"],
  },
];
