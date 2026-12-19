export type NavItem = {
  href: string;
  label: string;
};

type Screenshot = { name: string; src: string; alt: string };

type ProjectPreview =
  | {
      kind: "screenshot";
      images: [Screenshot, ...Screenshot[]];
      label: string;
      caption: string;
      portrait?: boolean;
    }
  | { kind: "workflow"; steps: [string, string, string] };

export type Project = {
  id: string;
  category: "product" | "enterprise" | "tools";
  title: string;
  description: string;
  bullets?: string[];
  stack: string[];
  liveUrl?: string;
  repoUrl?: string;
  signInRequired?: boolean;
  privateRepo?: boolean;
  preview: ProjectPreview;
  study: {
    challenge: string;
    approach: string;
    architecture: string;
    outcome: string;
  };
};

export type ExperienceItem = {
  role: string;
  company: string;
  companyUrl?: string;
  period: string;
  location?: string;
  bullets: string[];
};

export type SkillGroup = {
  category: string;
  items: readonly string[];
};

export const siteConfig = {
  name: "Joseph",
  fullName: "Joseph Dennis Reyes",
  role: "Full-Stack Software Engineer",
  availability: "Open to inquiries",
  tagline:
    "I build web and mobile applications, from intuitive interfaces to the APIs and infrastructure that power them.",
  about: [
    "I’m a software engineer based in the Philippines. I work across the full stack, from the first screen someone touches to the APIs and data that keep it running.",
    "My work spans property reporting, mobile apps, HR analytics, and AI-powered products. I enjoy making complex workflows feel simple, with a close eye on usability, thoughtful details, and the people using what I build.",
  ],
  email: "josephdennisreyes@gmail.com",
  location: "Philippines · GMT+8",
  /** Served from `public/` — keep URL path-only for same-origin download */
  resumeUrl: "/joseph-dennis-reyes-resume.pdf",
  resumeDownloadFileName:
    "Joseph Dennis Reyes - Full Stack Engineer Resume.pdf",
  socials: {
    github: "https://github.com/jodenrey",
    linkedin: "https://linkedin.com/in/jodenrey",
    email: "mailto:josephdennisreyes@gmail.com",
  },
  handles: {
    github: "jodenrey",
    linkedin: "jodenrey",
  },
  nav: [
    { href: "#top", label: "Home" },
    { href: "#projects", label: "Projects" },
    { href: "#experience", label: "Experience" },
    { href: "#about", label: "About" },
    { href: "#skills", label: "Skills" },
    { href: "#achievements", label: "Achievements" },
    { href: "#contact", label: "Contact" },
  ] as NavItem[],
  achievements: [
    { title: "Codefest Champion", year: "2021 – 2025", detail: "STI College" },
    {
      title: "Best Thesis",
      year: "2025",
      detail: "DesignGenius",
      project: "design-genius",
    },
    {
      title: "Cum Laude",
      year: "2025",
      detail: "BS Computer Science, STI College San Jose del Monte",
    },
    {
      title: "Excellence in AI and IoT Solutions Award",
      year: "2025",
      detail: "STI College San Jose del Monte",
    },
    {
      title: "APPCON Top 10",
      year: "2024",
      detail:
        "Nationwide competition among Philippine colleges and universities",
    },
  ],
  skillGroups: [
    {
      category: "Frontend & mobile",
      items: [
        "React",
        "Next.js",
        "TypeScript",
        "React Native",
        "Expo",
        "JavaScript",
        "HTML",
        "CSS",
        "Tailwind CSS",
        "Figma",
        "TanStack Query",
        "Zustand",
      ],
    },
    {
      category: "Backend",
      items: [
        "C#",
        ".NET Core",
        "REST APIs",
        "Node.js",
        "Python",
        "FastAPI",
        "PHP",
        "Postman",
        "Swagger",
      ],
    },
    {
      category: "Databases",
      items: [
        "SQL Server",
        "PostgreSQL",
        "MySQL",
        "MongoDB",
        "Firebase",
        "Supabase",
      ],
    },
    {
      category: "DevOps & cloud",
      items: [
        "AWS",
        "Docker",
        "Kubernetes",
        "Vercel",
        "CI/CD",
        "Linux",
        "Git",
        "GitHub",
        "GitLab",
        "CloudFront",
      ],
    },
    {
      category: "AI & automation",
      items: [
        "Anthropic API",
        "Replicate",
        "InsightFace",
        "OpenCV",
        "Claude Code",
        "Codex",
        "Cursor",
      ],
    },
  ] as const satisfies readonly SkillGroup[],
  projects: [
    {
      id: "isla-capital",
      category: "enterprise",
      title: "Isla Capital",
      description:
        "I built Isla IntelOS so coaches can track a trader’s progress across programs, investigate score changes, and follow up on risk flags.",
      liveUrl: "https://isla-intelos-capital.vercel.app/",
      repoUrl: "https://github.com/jodenrey/isla-capital",
      signInRequired: true,
      privateRepo: true,
      stack: [
        "Next.js",
        "TypeScript",
        "Supabase",
        "PostgreSQL",
        "Recharts",
        "Tailwind CSS",
      ],
      preview: {
        kind: "screenshot",
        images: [
          {
            name: "Dashboard",
            src: "/images/isla-capital-dashboard.webp",
            alt: "Isla IntelOS dashboard with division and status charts and a watchlist of sample accounts",
          },
          {
            name: "Reports",
            src: "/images/isla-capital-reports.webp",
            alt: "Isla IntelOS reports with monthly payouts and score distributions by role",
          },
        ],
        label: "Isla IntelOS",
        caption: "Trader dashboard",
      },
      study: {
        challenge:
          "A student can become a funded trader, work with a coach, and belong to several divisions at once. If each program keeps its own record, a coach can lose the history behind a sudden change in performance.",
        approach:
          "I built Isla IntelOS around one profile per person. Coaches can follow a flag from the dashboard to the relevant scores, journal submission status, and account history. Administrators can adjust the scoring criteria for each role.",
        architecture:
          "Next.js renders the dashboard and profile views. Supabase Auth identifies the user, and PostgreSQL row-level security limits coaches to their assignments. A shared TypeScript engine calculates weighted scores and applies the same flag rules to the dashboard and individual profiles.",
        outcome:
          "Coaches can trace a score drop back to the two assessments that triggered it. Operations staff can export CSV and PDF reports covering monthly payouts, score distributions, breaches, and journal compliance.",
      },
      bullets: [
        "I compare scores within the same scoring model, so a change of role cannot trigger a warning just because the criteria changed.",
        "I built eight CSV importers around one validation pipeline. The preview identifies invalid rows and unresolved references before a user saves the data.",
      ],
    },
    {
      id: "atlas-nhd",
      preview: {
        kind: "screenshot",
        label: "AtlasNHD",
        caption: "Property reports",
        images: [
          {
            name: "Search",
            src: "/images/atlas-nhd-search.webp",
            alt: "AtlasNHD search form with a sample California address and an option to search by parcel number",
          },
          {
            name: "Matches",
            src: "/images/atlas-nhd-matches.webp",
            alt: "AtlasNHD property matches showing the city, county and parcel number for each address",
          },
          {
            name: "Reports",
            src: "/images/atlas-nhd-reports.webp",
            alt: "Report queue with a disclosure under review and completed reports ready to download",
          },
        ],
      },
      category: "enterprise",
      title: "AtlasNHD",
      description:
        "I built the ordering flow for AtlasNHD property reports and a developer portal where partners can test the same workflow through an API.",
      liveUrl: "https://atlasnhd.com/",
      bullets: [
        "The order form shows which reports are available for a property before checkout. Customers can track each report separately and open, download or email completed PDFs.",
        "I built a console for the Atlas Address API where partners can simulate orders with test keys and review usage by endpoint and API key.",
      ],
      stack: [
        "React",
        "TypeScript",
        "Vite",
        "Next.js",
        "TanStack Query",
        "REST APIs",
        "AWS",
      ],
      study: {
        challenge:
          "One property order can contain several reports. Some are ready immediately while others need review. Customers needed to know which files they could use, and partners needed a way to test orders before integrating the service.",
        approach:
          "I connected address and parcel search to a single order history. Each report has its own status and download actions. For partners, I built a developer portal with API key management, documentation and a console for trying requests.",
        architecture:
          "I carried the Next.js portal workflows into a React and TypeScript site built with Vite and served through Amazon S3 and CloudFront. TanStack Query checks the status of active reports. The backend records API usage by key and endpoint.",
        outcome:
          "Customers can download a completed report while another is still under review. Partners can test an order without placing a live one, then monitor how their integration uses the API.",
      },
    },
    {
      id: "vassist-ai",
      preview: {
        kind: "screenshot",
        images: [
          {
            name: "Homepage",
            src: "/images/vassist-ai-homepage.jpg",
            alt: "VAssist AI live homepage",
          },
        ],
        label: "VAssist / AI",
        caption: "AI workspace",
      },
      category: "product",
      title: "VAssist AI",
      description:
        "An 18-module SaaS platform bringing AI chat, CRM, invoicing, and subscription billing into one workspace, with secure isolation of each customer’s data.",
      bullets: [
        "Built an 18-module SaaS platform using Next.js, React, TypeScript, Supabase, and the Anthropic API, with AI chat, CRM, invoicing, and row-level security for multi-tenant data isolation.",
        "Integrated Stripe subscription billing, customer management, and the Customer Portal, with Zustand for shared state; supported real users and payments through testing, documentation, and UX improvements.",
      ],
      stack: [
        "Next.js",
        "React",
        "TypeScript",
        "Supabase",
        "Anthropic API",
        "Stripe",
        "Zustand",
      ],
      liveUrl: "https://vassist-ai.vercel.app/",
      study: {
        challenge:
          "Virtual assistants need to manage client relationships, everyday tasks, and invoices without mixing customers’ private information.",
        approach:
          "I organized tasks, meetings, and invoices around the client record. An assistant can turn meeting notes into a brief, draft a follow-up email, and check the client’s outstanding invoices in the same workspace.",
        architecture:
          "Next.js and Zustand manage the workspace. Supabase checks workspace membership through row-level security. A shared streaming endpoint connects chat and writing tools to the Anthropic API, and Stripe handles subscriptions.",
        outcome:
          "The workspace brings 18 modules together. Assistants can share a read-only client portal for meetings, files, and invoices, and manage their own subscription through Stripe.",
      },
    },
    {
      id: "atlas-portal",
      preview: {
        kind: "screenshot",
        portrait: true,
        label: "Atlas Portal",
        caption: "iOS + Android",
        images: [
          {
            name: "Dashboard",
            src: "/images/atlas-portal-dashboard.webp",
            alt: "Atlas Portal mobile dashboard with property lookup by address or parcel number",
          },
          {
            name: "Search",
            src: "/images/atlas-portal-search.webp",
            alt: "Atlas Portal suggesting a matching property and its parcel number for a sample address",
          },
          {
            name: "Reports",
            src: "/images/atlas-portal-reports.webp",
            alt: "Mobile report queue showing a completed disclosure and a cost report still processing",
          },
        ],
      },
      category: "enterprise",
      title: "Atlas Portal",
      description:
        "I led development of Atlas Portal for iOS and Android so customers can find a property, order reports and read the PDFs from their phones.",
      bullets: [
        "I delivered iOS beta builds through TestFlight and kept the mobile ordering and report screens aligned with the web portal.",
        "I integrated the Atlas SDI and Portal Admin APIs with session restoration so customers can return to their reports after closing the app.",
      ],
      stack: [
        "React Native",
        "Expo",
        "TypeScript",
        "TanStack Query",
        "Zustand",
      ],
      study: {
        challenge:
          "People working away from a desk need to look up a parcel, order a report, and come back later to check its status.",
        approach:
          "I led development of the mobile app, pairing map search with an order queue and a PDF viewer. Customers can confirm the property, leave while a report is being prepared and return to the same order.",
        architecture:
          "The React Native app uses Expo on both platforms. Atlas SDI supplies parcel search and Portal Admin handles sign-in and reports. TanStack Query checks active reports every five seconds and pauses polling in the background. Zustand holds local state.",
        outcome:
          "On iOS and Android, a customer can find a property by address or parcel number, order a report, and return to the same order to read the PDF.",
      },
    },
    {
      id: "design-genius",
      preview: {
        kind: "screenshot",
        images: [
          {
            name: "Homepage",
            src: "/images/design-genius-homepage.jpg",
            alt: "DesignGenius live homepage",
          },
        ],
        label: "DesignGenius",
        caption: "Rooms reimagined",
      },
      category: "product",
      title: "DesignGenius",
      description:
        "An AI-powered interior design platform with image generation and Stripe payments.",
      stack: [
        "Next.js",
        "Tailwind CSS",
        "TypeScript",
        "PostgreSQL",
        "Stripe",
        "Replicate",
      ],
      liveUrl: "https://design-genius.vercel.app/",
      repoUrl: "https://github.com/jodenrey/DesignGenius",
      study: {
        challenge:
          "It’s hard to picture how a different design style will look in an existing room from inspiration photos alone.",
        approach:
          "I built a workflow where people upload a room photo or sketch, choose a theme, and drag a comparison slider across the original and the generated design.",
        architecture:
          "A Next.js route sends the room image to Replicate. I used Prisma and PostgreSQL to track credits, Stripe Checkout for credit purchases, and cloud storage for saved designs.",
        outcome:
          "People can compare a new style with their own room and revisit previous designs. DesignGenius received the 2025 Best Thesis award.",
      },
    },
    {
      id: "vineyard-attendance",
      preview: {
        kind: "screenshot",
        label: "Vineyard Academy",
        caption: "Attendance",
        images: [
          {
            name: "Student",
            src: "/images/vineyard-student.webp",
            alt: "Vineyard student dashboard with a sample attendance calendar and monthly attendance trends",
          },
          {
            name: "Check-in",
            src: "/images/vineyard-checkin.webp",
            alt: "Vineyard sign-in screen showing the face scan and QR code verification steps",
          },
          {
            name: "Class",
            src: "/images/vineyard-class.webp",
            alt: "Teacher’s attendance register showing sample arrival times and present, late and absent statuses",
          },
          {
            name: "Admin",
            src: "/images/vineyard-admin.webp",
            alt: "Administrator dashboard with school totals and a chart comparing attendance across six grades",
          },
        ],
      },
      category: "tools",
      title: "Vineyard Academy Attendance System",
      description:
        "I built a school check-in system that pairs facial recognition with QR verification and records attendance against each class’s schedule.",
      stack: [
        "Next.js",
        "TypeScript",
        "Prisma",
        "PostgreSQL",
        "Python",
        "FastAPI",
        "InsightFace",
        "OpenCV",
      ],
      repoUrl:
        "https://github.com/jodenrey/vineyard-facialrecog-qrcode-attendance-system",
      study: {
        challenge:
          "A QR code can change hands, and the same arrival time can be late for one class and early for another. Vineyard Academy needed a way to verify who had arrived and apply the right schedule.",
        approach:
          "I designed a two-step check-in that compares the camera match with the account linked to the QR code. Once they match, the attendance service looks up the class schedule and checks the arrival time in the Philippines.",
        architecture:
          "A Python service uses FastAPI, OpenCV and InsightFace for face matching. Next.js handles sign-in and the three dashboards. Before saving a check-in, the attendance service uses Prisma to look for an existing record in PostgreSQL for that person and day.",
        outcome:
          "Students can check their own history, teachers can review a class, and administrators can filter school-wide records by grade, section and attendance status. Signing in again leaves the first arrival time intact.",
      },
      bullets: [
        "Grades 1–3 start at 7:30 a.m. and grades 4–6 at 12:35 p.m. The service marks arrivals at the scheduled start as on time and skips weekends.",
        "Password and camera sign-ins call the same attendance service, so both use the same schedule and duplicate checks.",
      ],
    },
    {
      id: "hro-dashboard",
      preview: {
        kind: "workflow",
        steps: ["Collect HR records", "Validate data", "Publish reports"],
      },
      category: "enterprise",
      title: "HRO Dashboard",
      description:
        "Internal HR analytics dashboard supporting 13,000+ employee records with real-time reporting, secure RBAC, and automated data validation workflows.",
      stack: [
        "Next.js",
        "TypeScript",
        "Tailwind CSS",
        "C#",
        ".NET",
        "SQL Server",
      ],
      study: {
        challenge:
          "Watsons needed a consistent view of more than 13,000 employee records. HR staff had to reconcile data from three systems before they could run reports.",
        approach:
          "I automated the recurring data checks and built a dashboard where HR staff can review current figures and generate CSV reports. Role-based permissions control which records each user can see.",
        architecture:
          "I built 15+ REST APIs and data pipelines in C# and .NET to connect Hatch/Cornerstone, Oracle HCM, and Know App. SQL Server stored procedures and scheduled jobs handle validation. Next.js and TypeScript power the reporting interface.",
        outcome:
          "The automated checks and scheduled jobs reduced manual processing by approximately 50% while supporting reporting across 13,000+ employee records.",
      },
      // Source code is private (company project).
    },
    {
      id: "web-scraping",
      preview: {
        kind: "workflow",
        steps: ["Fetch pages", "Extract records", "Explore the dataset"],
      },
      category: "tools",
      title: "Web Scraping Platform",
      description:
        "Automated extraction and processing of 10,000+ records with a dashboard for dataset visualization and API integration.",
      stack: [
        "Python",
        "Requests",
        "BeautifulSoup",
        "Pandas",
        "Next.js",
        "TypeScript",
      ],
      study: {
        challenge:
          "At Weberlly, collecting records by hand meant repeating the same lookup and copying steps thousands of times before anyone could explore the data.",
        approach:
          "I automated collection in Python and built a dashboard where the team could inspect the resulting dataset as it updated.",
        architecture:
          "Requests retrieves the pages, BeautifulSoup extracts fields from the HTML, and Pandas organizes the results into rows. REST APIs connect the processed records to a Next.js and TypeScript dashboard.",
        outcome:
          "The pipeline collected and processed more than 10,000 records, eliminating manual collection for that dataset.",
      },
    },
    {
      id: "edoc",
      preview: {
        kind: "workflow",
        steps: [
          "Set session capacity",
          "Book an appointment",
          "Issue a receipt",
        ],
      },
      category: "product",
      title: "eDoc E-Channeling System",
      description:
        "A doctor appointment system with separate portals for administrators, doctors, and patients, from scheduling to PDF receipts and reports.",
      stack: ["PHP", "MySQL", "HTML", "CSS", "JavaScript", "Composer"],
      repoUrl: "https://github.com/jodenrey/edoc",
      study: {
        challenge:
          "Administrators set a doctor’s schedule, patients choose a session, and clinic staff record payment. Each handoff needs to refer to the same appointment.",
        approach:
          "I split the workflow into three portals. Administrators set the date, time, and capacity of each session. Patients book against those sessions, and doctors can review their appointments and add remarks.",
        architecture:
          "PHP handlers store sessions and numbered appointments in MySQL. The payment workflow preserves the doctor’s remarks, and TCPDF generates a receipt using the appointment number.",
        outcome:
          "Patients can book a specific session and receive a matching PDF receipt. Staff can trace the booking and payment back to the same appointment.",
      },
    },
    {
      id: "hireit",
      preview: {
        kind: "workflow",
        steps: ["Post a project", "Confirm a shortlist", "Review the work"],
      },
      category: "product",
      title: "Hireit",
      description:
        "A college freelancing platform where lecturers post projects and students apply individually or in teams, with messaging and leaderboards.",
      stack: ["Laravel", "Vue.js", "Sass", "MySQL"],
      repoUrl: "https://github.com/jodenrey/Hireit",
      study: {
        challenge:
          "A lecturer might need one student for a small assignment or a team for a larger project. The selection process had to support both and still give each participant individual credit.",
        approach:
          "I built separate steps for shortlisting and confirming applicants. Lecturers and students can follow a project from hiring through completion, exchange messages, and review the work.",
        architecture:
          "Vue.js and Vuex manage the project views. Laravel controllers and policies handle applications, invitations, and reviews, with MySQL storing the relationships between projects, teams, and participants.",
        outcome:
          "A completed review updates each participant’s leaderboard points using the project difficulty, overall rating, and individual score. Teammates can earn different scores for the same project.",
      },
    },
  ] satisfies Project[],
  experience: [
    {
      role: "Full-Stack Developer",
      company: "Atlas Geotech LLC",
      period: "June 2026 — Present",
      location: "Los Angeles, California, United States",
      bullets: [
        "Led development of Atlas Portal and the AtlasNHD consumer site. Expanded the site’s address search from California to all 50 states and Washington, DC.",
        "Built Atlas Portal for iOS and Android with React Native and Expo. Released iOS betas through TestFlight with property search, order tracking and in-app PDF viewing.",
        "Combined FEMA, NOAA and USGS data in an interactive map so buyers can explore flood, wildfire and earthquake hazards alongside neighborhood information.",
        "Developed AtlasNHD’s report ordering flow in React and TypeScript, from property lookup to secure PDF delivery. Deployed the site on AWS using S3 and CloudFront.",
        "Built the Atlas Address API developer portal and backend usage tracking. Partners can manage API keys, simulate report orders and review requests by endpoint.",
      ],
    },
    {
      role: "Software Engineer",
      company: "ONETool Solutions, Inc.",
      period: "Mar 2026 — Dec 2026",
      location: "Makati, NCR, Philippines",
      bullets: [
        "Developed backend API integration services for a central-banking client, owning requirements analysis, testing, and production deployment; authored test data and system integration testing (SIT) documentation.",
        "Automated hourly data retrieval and downstream API calls with retries and exception handling; implemented secure REST integrations with configurable mTLS/SSL, timeouts, and endpoints.",
        "Deployed Docker-based Node.js services and provisioned Kubernetes clusters, configuring canary routing, mutual TLS (mTLS), and fault injection through declarative service-mesh policies.",
      ],
    },
    {
      role: "Software Developer",
      company: "Watsons Philippines",
      companyUrl: "https://www.watsons.com.ph/",
      period: "Aug 2025 — Mar 2026",
      location: "Pasay, NCR, Philippines",
      bullets: [
        "Developed the HRO Dashboard for 13,000+ employee records using Next.js, TypeScript, Tailwind CSS, C# .NET, and SQL Server, delivering real-time HR analytics and reporting.",
        "Built 15+ secure RESTful APIs and ETL pipelines integrating Hatch/Cornerstone, Oracle HCM, and Know App, processing 13,000+ records with automated validation and CSV generation.",
        "Reduced manual processing by approximately 50% with SQL Server stored procedures and scheduled jobs; implemented authentication and RBAC and supported SIT/UAT, documentation, and production enhancements.",
      ],
    },
    {
      role: "Freelance Software Engineer",
      company: "US Client",
      period: "Jan 2024 — Jul 2025",
      location: "United States (Client)",
      bullets: [
        "Delivered full-stack web applications using Next.js, TypeScript, Node.js, Python, and SQL databases, owning architecture through deployment and production support; integrated AI APIs and payment systems.",
        "Built automation pipelines with scheduled jobs, asynchronous processing, retries, and logging; implemented secure authentication, role-based access control, and API validation.",
      ],
    },
    {
      role: "Full-Stack Developer Intern",
      company: "Weberlly",
      companyUrl: "https://weberlly.com/",
      period: "Feb 2025 — May 2025",
      location: "San Jose del Monte, Bulacan, Philippines",
      bullets: [
        "Built a web scraping platform automating extraction of 10,000+ records with Python, Requests, BeautifulSoup, Pandas, and REST API integrations, eliminating manual data collection.",
        "Developed a real-time dataset dashboard using Next.js and TypeScript and deployed a responsive, SEO-optimized client website.",
      ],
    },
  ] as ExperienceItem[],
} as const;

export type SiteConfig = typeof siteConfig;
