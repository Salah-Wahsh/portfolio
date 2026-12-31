export type Evidence = {
  id: string;
  claim: string;
  context: string;
};

export type FieldReport = {
  id: string;
  org: string;
  role: string;
  period: string;
  summary: string;
  stack: string[];
  link?: { label: string; href: string };
  transitions: Array<{
    label: string;
    before: string;
    after: string;
    metric?: { beforeValue: number; afterValue: number; unit: string; beforeLabel: string; afterLabel: string };
    evidenceId: string;
  }>;
};

export const profile = {
  name: "Salah Wahsh",
  positioning: "Forward Deployed Engineer",
  subPositioning: "Security-aware full-stack and mobile software engineer",
  headline:
    "I ship production web, mobile and backend systems, then stay close enough to the customer to make them hold up under real use.",
  roles: [
    { title: "Software Development Engineer I", org: "noon", kind: "Full time" },
    { title: "Cybersecurity Teaching Assistant", org: "AASTMT", kind: "Part time" },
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
    id: "noon-saas-exit",
    claim:
      "Built a cross-platform EN/AR workforce mobile app from scratch to production in 8 weeks ahead of a SaaS exit, with its FastAPI backend and Next.js App Router operations and admin portals, across 11 releases.",
    context: "noon, Software Development Engineer I, Aug 2025 to present",
  },
  {
    id: "noon-import-memory",
    claim:
      "Cut 200k-row import memory from 6 GB to under 80 MB by moving the pipeline to streaming.",
    context: "noon, backend data pipelines",
  },
  {
    id: "noon-export-queue",
    claim:
      "Built an async queue-worker export service with signed-URL downloads, 5.7x faster than the path it replaced.",
    context: "noon, backend data pipelines",
  },
  {
    id: "noon-android-sso",
    claim:
      "Hardened cross-app Android SSO with certificate validation and server-side session checks, resolved a JWT audience mismatch at the identity provider, and added QR sign-in and screen-capture blocking.",
    context: "noon, mobile identity",
  },
  {
    id: "noon-rbac",
    claim:
      "Managed authorization across production services and web portals through a central policy-based access control service covering 27 permissions and 3 roles, with route-level guards and tenant isolation.",
    context: "noon, platform authorization",
  },
  {
    id: "noon-build-time",
    claim:
      "Profiled and cached Google Cloud Build pipelines, cutting Android warm build times from about 10 minutes to about 5 minutes.",
    context: "noon, CI/CD",
  },
  {
    id: "noon-pipeline-security",
    claim:
      "Secured CI/CD with automated dependency scanning, secret scanning via gitleaks, and Cloud Secret Manager, and maintained 2,400+ automated tests across Jest, Playwright and pytest.",
    context: "noon, CI/CD and test ownership",
  },
  {
    id: "noon-stack",
    claim:
      "Works daily in TypeScript, Python, React Native (Expo), Next.js, FastAPI, Docker and Google Cloud (Cloud Build, Secret Manager, GCS, BigQuery).",
    context: "noon, current stack",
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
    id: "siware-offline-llm",
    claim:
      "Built an internal admin dashboard that turned natural-language questions into dynamic database queries and visual reports using a fully offline GPT4All LLM, so no data left the network.",
    context: "Si-Ware Systems (NeoSpectra team) internship, Aug to Sep 2023",
  },
  {
    id: "siware-workflow",
    claim:
      "Worked inside a structured GitHub and JIRA CI/CD workflow with dev, test and prod branching, release versioning and artifact management.",
    context: "Si-Ware Systems internship",
  },
  {
    id: "eh-aast-portal",
    claim:
      "Built and maintains EH-AAST, an open-source interactive web lab portal for 4th-year Ethical Hacking and Penetration Testing (CCY4202), with guided labs, cheatsheets, tooling references and an HTTP request highlighter.",
    context: "AASTMT, Teaching Assistant",
  },
  {
    id: "sws-curriculum",
    claim:
      "Authored and delivered 11 structured Software Security lab sections for 3rd-year CS and managed grading across the CY1 and CY2 cohorts.",
    context: "AASTMT, Teaching Assistant",
  },
  {
    id: "teaching-span",
    claim:
      "Teaches practical undergraduate labs across three year levels: Ethical Hacking and Penetration Testing (4th year), Software Security (3rd year) and Problem Solving (1st year).",
    context: "AASTMT, Sep 2024 to present",
  },
  {
    id: "homelab",
    claim:
      "Runs a self-hosted Linux Docker home lab of 10 containers, including Caddy for reverse proxy and automatic TLS, AdGuardHome for network-wide DNS filtering, Immich, Jellyfin, Syncthing, Dockge and Homepage.",
    context: "Personal infrastructure",
  },
  {
    id: "mac-hdmi-fix",
    claim:
      "Wrote mac-hdmi-fix, a Shell and Swift utility that corrects limited-range YCbCr output, 1.961 TV gamma and a locked 60Hz refresh rate on Apple Silicon Macs driving external HDMI monitors, with no sudo and no reboot.",
    context: "Open source, Dec 2026",
  },
  {
    id: "joyroom-volume",
    claim:
      "Wrote joyroom-usb-volume-macos, a Swift CoreAudio menu-bar utility that restores volume control on budget USB-C DAC headphones stuck at full volume, with no kernel extension and no third-party driver.",
    context: "Open source, Dec 2026",
  },
  {
    id: "rustbridge",
    claim:
      "Built RustBridge, a pure-Rust iPhone USB transfer and file manager for Linux that talks to the usbmuxd Unix socket and Apple File Conduit directly, with a 60fps egui desktop GUI and a CLI, and no OpenSSL or C dependency.",
    context: "Personal systems project, public release pending",
  },
  {
    id: "storktech",
    claim:
      "Delivered the Triple A full-stack platform and client web systems in TypeScript, React and NestJS, with event-driven backend architecture, JWT and third-party OAuth authentication, and production observability.",
    context: "STORKTECH, Full Stack Web Developer, Jun 2024 to Jul 2025",
  },
  {
    id: "nbe",
    claim:
      "Worked with the Endpoint Security team on SOC analysis, Active Directory, network monitoring, enterprise encryption, virtualization, disaster recovery and data centre operations.",
    context: "National Bank of Egypt, IT and Security intern, Jul to Aug 2022",
  },
  {
    id: "bloodshare",
    claim:
      "Built the web application and database layers of BloodShare, a blockchain-backed blood donation platform paired with an ML regional demand forecast, graded A+ as the senior graduation project.",
    context: "AASTMT B.Sc. graduation project, 2023",
  },
  {
    id: "gdsc",
    claim:
      "As GDSC AASTMT-Cairo Co-Lead and Head of Cybersecurity, authored and delivered a 7-session cybersecurity track and co-launched a Big Data track with 25 GDSC MENA chapters, enrolling 70+ students from AASTMT-Cairo.",
    context: "Google Developer Student Clubs, Sep 2022 to Jul 2023",
  },
  {
    id: "ecpc",
    claim:
      "Placed 26th in The 2020 AAST Collegiate Programming Contest (ICPC/ACPC).",
    context: "Competitive programming, Nov 2020",
  },
  {
    id: "degree",
    claim:
      "B.Sc. Computer Science from AASTMT, Magna cum laude, GPA 3.75 of 4.0 across 144 credit hours.",
    context: "Sep 2019 to Jul 2023",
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
    items: ["FastAPI", "NestJS", "Node.js", "PostgreSQL", "BigQuery", "REST", "Queue workers", "Streaming pipelines"],
  },
  {
    group: "Cloud and delivery",
    items: ["Google Cloud", "Cloud Build", "Secret Manager", "GCS", "AWS", "Docker", "Caddy", "CI/CD"],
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
    items: [
      "Customer-facing delivery",
      "Teaching and mentoring",
      "Technical writing",
      "Jira and Confluence",
      "Arabic and English product work",
    ],
  },
];

export const fieldReports: FieldReport[] = [
  {
    id: "noon",
    org: "noon",
    role: "Software Development Engineer I",
    period: "Aug 2025 to present",
    summary:
      "A workforce product had to exist, work in two languages and survive a SaaS exit deadline. I built the app, the API and the operations portals, then went back through the pipelines and the auth layer that were slowing it down.",
    stack: ["React Native (Expo)", "Next.js App Router", "FastAPI", "Python", "TypeScript", "Google Cloud Build", "Docker"],
    transitions: [
      {
        label: "Workforce app",
        before: "No in-house workforce app, with a SaaS exit 8 weeks out.",
        after:
          "A cross-platform EN/AR React Native app in production with its FastAPI backend and Next.js operations and admin portals, shipped across 11 releases.",
        evidenceId: "noon-saas-exit",
      },
      {
        label: "200k-row import",
        before: "Importing 200k rows held about 6 GB in memory.",
        after: "A streaming pipeline holds under 80 MB for the same import.",
        metric: { beforeValue: 6144, afterValue: 80, unit: "MB", beforeLabel: "6 GB", afterLabel: "under 80 MB" },
        evidenceId: "noon-import-memory",
      },
      {
        label: "Android warm build",
        before: "Warm Android builds on Cloud Build took about 10 minutes.",
        after: "Build profiling and caching brought them to about 5 minutes.",
        metric: { beforeValue: 10, afterValue: 5, unit: "min", beforeLabel: "about 10 min", afterLabel: "about 5 min" },
        evidenceId: "noon-build-time",
      },
      {
        label: "Data export",
        before: "Exports ran on the path that the queue worker replaced.",
        after: "An async queue-worker service with signed-URL downloads, 5.7x faster.",
        evidenceId: "noon-export-queue",
      },
      {
        label: "Cross-app identity",
        before: "Android SSO trusted the handoff without certificate validation or a server-side session check, and the identity provider returned a mismatched JWT audience.",
        after:
          "Certificate validation and server-side session checks on the handoff, the audience mismatch fixed at the provider, plus QR sign-in and screen-capture blocking.",
        evidenceId: "noon-android-sso",
      },
      {
        label: "Authorization",
        before: "Authorization decisions lived with each service and portal.",
        after:
          "One policy-based access control service covering 27 permissions and 3 roles, with route-level guards and tenant isolation.",
        evidenceId: "noon-rbac",
      },
    ],
  },
  {
    id: "siware",
    org: "Si-Ware Systems",
    role: "Software Development Intern, NeoSpectra team",
    period: "Aug to Sep 2023",
    summary:
      "The analytics problem was ordinary. The constraint was not: nothing could leave the network, so a hosted model was never an option.",
    stack: ["Node.js", "React", "PostgreSQL", "GPT4All (fully offline)"],
    transitions: [
      {
        label: "Natural-language analytics",
        before: "A hosted language model was off the table because the data could not leave the network.",
        after:
          "A fully offline GPT4All model inside an internal admin dashboard, turning plain-language questions into dynamic database queries and visual reports.",
        evidenceId: "siware-offline-llm",
      },
    ],
  },
  {
    id: "aastmt",
    org: "AASTMT",
    role: "Teaching Assistant, College of Computing and Information Technology",
    period: "Sep 2024 to present, part time",
    summary:
      "Teaching 4th-year Ethical Hacking against a PDF does not work. Students need a workspace they can run things in, so I built one and kept maintaining it.",
    stack: ["Web lab portal", "Ethical hacking toolchain", "Curriculum design"],
    link: { label: "Open the live EH-AAST lab portal", href: "https://salah-wahsh.github.io/EH-AAST/" },
    transitions: [
      {
        label: "Ethical Hacking labs (CCY4202)",
        before: "Lab material reached students as static PDF handouts.",
        after:
          "EH-AAST, an open-source interactive web lab portal with guided labs, cheatsheets, tooling references and an HTTP request highlighter, live and maintained.",
        evidenceId: "eh-aast-portal",
      },
      {
        label: "Software Security (3rd year)",
        before: "The course had no authored practical lab set to hand students.",
        after:
          "11 structured lab sections written and delivered, with grading managed across the CY1 and CY2 cohorts.",
        evidenceId: "sws-curriculum",
      },
    ],
  },
  {
    id: "systems",
    org: "Systems and self-hosted infrastructure",
    role: "Personal engineering",
    period: "2026",
    summary:
      "Three of these started as hardware that misbehaved on my own desk. The fourth is the machine everything else runs on.",
    stack: ["Swift", "Rust", "Shell", "Docker", "Linux", "Caddy"],
    transitions: [
      {
        label: "mac-hdmi-fix",
        before:
          "Apple Silicon Macs on external HDMI washed out to limited-range YCbCr, rendered at 1.961 TV gamma and locked to 60Hz.",
        after:
          "A Shell and Swift watcher daemon corrects colour range, gamma and refresh rate live, with no sudo and no reboot.",
        evidenceId: "mac-hdmi-fix",
      },
      {
        label: "joyroom-usb-volume-macos",
        before: "Budget USB-C DAC headphones sat stuck at full volume on macOS.",
        after:
          "A Swift CoreAudio menu-bar utility restores volume control, with no kernel extension and no third-party driver.",
        evidenceId: "joyroom-volume",
      },
      {
        label: "RustBridge",
        before: "Multi-gigabyte iPhone to Linux USB transfers crashed, with gvfs-afc and ifuse freezing.",
        after:
          "A pure-Rust client speaking to the usbmuxd Unix socket and Apple File Conduit directly, with a 60fps egui GUI and a CLI, and no OpenSSL or C dependency.",
        evidenceId: "rustbridge",
      },
    ],
  },
];

export const repositories = [
  { name: "EH-AAST", note: "Interactive Ethical Hacking lab portal", href: "https://github.com/Salah-Wahsh/EH-AAST" },
  { name: "mac-hdmi-fix", note: "Apple Silicon HDMI colour, gamma and refresh fix", href: "https://github.com/Salah-Wahsh/mac-hdmi-fix" },
  {
    name: "joyroom-usb-volume-macos",
    note: "Driverless CoreAudio volume control for USB-C DACs",
    href: "https://github.com/Salah-Wahsh/joyroom-usb-volume-macos",
  },
  { name: "RustBridge", note: "Pure-Rust iPhone USB transfer for Linux", href: null, status: "Public release pending" },
] as const;

export const homelab = {
  containerCount: 10,
  caption:
    "Selected services from a 10-container stack. Only services whose role is documented are drawn, and only the two routing relationships that are part of their described role.",
  nodes: [
    { id: "caddy", label: "Caddy", role: "Reverse proxy and automatic TLS", tier: "edge" },
    { id: "adguard", label: "AdGuardHome", role: "Network-wide DNS filtering and sinkhole", tier: "edge" },
    { id: "immich", label: "Immich", role: "Private photo cloud", tier: "service" },
    { id: "jellyfin", label: "Jellyfin", role: "Media server", tier: "service" },
    { id: "syncthing", label: "Syncthing", role: "Encrypted peer-to-peer file sync", tier: "service" },
    { id: "dockge", label: "Dockge", role: "Compose stack management", tier: "ops" },
    { id: "homepage", label: "Homepage", role: "Service dashboard", tier: "ops" },
  ],
  edges: [
    { from: "caddy", to: "immich", label: "proxied with TLS" },
    { from: "caddy", to: "jellyfin", label: "proxied with TLS" },
    { from: "caddy", to: "homepage", label: "proxied with TLS" },
    { from: "caddy", to: "dockge", label: "proxied with TLS" },
  ],
} as const;

export const timeline = [
  {
    org: "noon",
    role: "Software Development Engineer I",
    period: "Aug 2025 to present",
    kind: "Full time",
    place: "Cairo, Egypt",
    points: ["noon-saas-exit", "noon-rbac", "noon-build-time"],
  },
  {
    org: "AASTMT",
    role: "Teaching Assistant, Cybersecurity and Software Security labs",
    period: "Sep 2024 to present",
    kind: "Part time",
    place: "Cairo, Egypt",
    points: ["teaching-span", "eh-aast-portal"],
  },
  {
    org: "STORKTECH",
    role: "Full Stack Web Developer",
    period: "Jun 2024 to Jul 2025",
    kind: "Part time",
    place: "Cairo, Egypt",
    points: ["storktech"],
  },
  {
    org: "Si-Ware Systems",
    role: "Software Development Intern, NeoSpectra team",
    period: "Aug to Sep 2023",
    kind: "Internship",
    place: "Cairo, Egypt",
    points: ["siware-offline-llm", "siware-workflow"],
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
  watchouts: string[];
};

export const rolePresets: RolePreset[] = [
  {
    id: "fde",
    label: "Forward Deployed Engineer",
    title: "Mission brief: Forward Deployed Engineer",
    brief: [
      "An FDE has to build the thing and then sit with the people using it. The noon work is the closest match: a workforce app that did not exist, an 8-week window set by a SaaS exit, and an EN/AR product that had to serve operations staff on the ground rather than a demo audience. Backend, mobile and two admin portals were one person's scope.",
      "The second half of an FDE job is diagnosis under someone else's constraints. A 6 GB import, a 10-minute build and a JWT audience mismatch at an identity provider are not features; they are field problems found in a running system and closed at the root.",
      "Customer-facing communication is already a daily habit. Teaching 4th-year Ethical Hacking labs means explaining a technical system to people who did not build it, three year levels at a time, which is the same skill a deployment calls for.",
    ],
    evidenceIds: ["noon-saas-exit", "noon-import-memory", "noon-build-time", "noon-android-sso", "teaching-span", "siware-offline-llm"],
    watchouts: [
      "FDE is a positioning here, not a title held. The title at noon is Software Development Engineer I.",
      "No customer-site travel or on-premise deployment engagements to point to yet.",
    ],
  },
  {
    id: "fullstack",
    label: "Full-Stack / Mobile SWE",
    title: "Mission brief: Full-Stack and Mobile Software Engineer",
    brief: [
      "Front to back in one stack, in production: React Native and Expo on mobile, Next.js App Router with SSR for the web portals, FastAPI and Python behind them, all in TypeScript where the client allows. Eleven releases, not one launch.",
      "The backend work is the part that is easy to overclaim and hard to fake. Streaming a 200k-row import from 6 GB to under 80 MB and moving exports onto an async queue worker with signed URLs are both measured changes to a live pipeline.",
      "Before noon there were two years of commercial delivery: the Triple A platform and client web systems at STORKTECH in React and NestJS with event-driven services and OAuth, and an offline-LLM analytics dashboard in Node, React and PostgreSQL at Si-Ware Systems.",
    ],
    evidenceIds: ["noon-saas-exit", "noon-import-memory", "noon-export-queue", "storktech", "siware-offline-llm", "noon-pipeline-security"],
    watchouts: [
      "iOS-specific native work is thinner than Android: the hardened SSO, QR sign-in and screen-capture work was on Android.",
      "No production Kubernetes ownership. Container experience is Docker, Cloud Build and a self-hosted stack.",
    ],
  },
  {
    id: "appsec",
    label: "AppSec SWE",
    title: "Mission brief: Application Security Engineer",
    brief: [
      "Two sides that rarely sit in one person: shipping the application and teaching how applications break. The teaching side is 4th-year Ethical Hacking and Penetration Testing plus 11 authored Software Security lab sections, which means the OWASP material gets explained and defended weekly, not revised before an interview.",
      "The engineering side is authorization and identity in production. One central policy-based access control service across services and portals, 27 permissions and 3 roles, route-level guards and tenant isolation. On mobile, certificate validation and server-side session checks on a cross-app Android SSO handoff, an identity-provider JWT audience mismatch fixed, QR sign-in and screen-capture blocking added.",
      "Pipeline security is part of the same job: automated dependency scanning, gitleaks secret scanning and Cloud Secret Manager in Cloud Build, with 2,400+ automated tests kept alive across Jest, Playwright and pytest.",
    ],
    evidenceIds: ["noon-rbac", "noon-android-sso", "noon-pipeline-security", "eh-aast-portal", "sws-curriculum", "nbe", "homelab"],
    watchouts: [
      "No professional penetration testing engagements. The offensive work is teaching, labs and TryHackMe practice.",
      "No OSCP, CISSP or equivalent offensive certification. The security credentials are Cisco CyberOps Associate (Networking Academy course completion) and university teaching.",
      "No formal threat-modelling or secure-SDLC programme ownership at organisation scale.",
    ],
  },
  {
    id: "msc",
    label: "M.Sc. Admissions",
    title: "Mission brief: M.Sc. Computer Science / Cybersecurity admissions",
    brief: [
      "Academic record first: B.Sc. Computer Science from AASTMT, Magna cum laude, GPA 3.75 of 4.0 across 144 credit hours, with a coursework archive that covers the full mathematics and theory spine European ECTS checks ask for. Graduation project graded A+.",
      "Research-adjacent and teaching-adjacent signals both exist. BloodShare paired tamper-resistant blockchain logging for blood-bank inventory with an ML regional demand forecast; the web application and database layers were his. Teaching assistant duties across three year levels show the TA readiness most funded programmes expect.",
      "Language and competition requirements are already met: TOEFL iBT 5.5 of 6.0, 110 of 120, CEFR C1, and a 26th place in The 2020 AAST Collegiate Programming Contest (ICPC/ACPC).",
    ],
    evidenceIds: ["degree", "bloodshare", "teaching-span", "sws-curriculum", "ecpc", "gdsc"],
    watchouts: [
      "No peer-reviewed publications.",
      "No formal research assistantship. Research exposure is the graduation project and industry work.",
    ],
  },
];

export const generalWatchouts = [
  "Everything on this page is drawn from a fixed, hand-curated fact set. Nothing is generated about experience that is not in it.",
  "Where a job description asks for something the fact set does not cover, it is listed as unmatched rather than reframed.",
];
