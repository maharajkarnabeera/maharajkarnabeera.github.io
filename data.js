/* © 2026 Maharaj Karna Beera. All rights reserved. Unauthorised copying or reuse is prohibited. See LICENSE. */
/* ============================================================
   ✏️  EDIT THIS FILE TO UPDATE YOUR PORTFOLIO
   Everything on the site (text, links, projects, skills...)
   comes from here. Change the values, save, and you're done.
   Tip: keep the quotes "" and commas , exactly as they are.
   ============================================================ */

window.PORTFOLIO = {
  /* ---------- Basics ---------- */
  name: "Maharaj Karna Beera",
  initials: "MK",                 // shown in the logo & avatar when there's no image

  /* 📷 To replace "MK" with your picture:
       1. Upload your image into the "assets" folder (e.g. assets/me.jpg — square works best)
       2. Put its path below, e.g.  photo: "assets/me.jpg",
     The name must match exactly, including capital letters and .jpg / .png.
     If the image is missing or the path is wrong, the site simply shows "MK" again. */
  photo: "",                      // big profile picture + small logo in the top bar
  logo: "",                       // optional: a different image for the small top-bar logo only
  roles: [                        // rotates in the hero heading
    "Full-Stack .NET Developer",    // first one is also shown on the profile card & browser tab
    "Software Engineer",
    "Frontend Developer"
  ],
  tagline:
    "I build secure, scalable enterprise web applications with C#, ASP.NET Core, React and Azure — turning complex business workflows into fast, reliable software.",
  location: "Hyderabad, India",
  email: "maharajkarnabeera24@gmail.com",
  resume: "assets/resume.pdf",    // leave "" to hide the Résumé button
  available: true,                // shows the "Open to opportunities" badge

  socials: [
    { label: "LinkedIn", icon: "linkedin", url: "https://www.linkedin.com/in/maharaj-karna-beera/" },
    { label: "GitHub",   icon: "github",   url: "https://github.com/maharajkarnabeera" },
    { label: "Email",    icon: "mail",     url: "mailto:maharajkarnabeera24@gmail.com" }
  ],

  stats: [
    { value: "3+",  label: "Years experience" },
    // { value: "5", label: "Awards & recognitions" },   // ← put your count in "5" and remove the // to show it
    { value: "63%", label: "Faster migration delivery" }
  ],

  /* ---------- About ---------- */
  about: {
    paragraphs: [
      "I'm a full-stack developer with 3+ years of experience delivering enterprise web applications using C#, ASP.NET Core, React, TypeScript, SQL Server and Azure.",
      "At Bosch Global Software Technologies I build applications for Rolls-Royce — owning features end to end, from UI and REST APIs to data access, approval workflows, document generation and email automation. I'm at home with CQRS, Clean Architecture and Vertical Slice design, and I enjoy taking legacy systems into modern .NET.",
      "I hold a B.Tech in Computer Science (GPA 8.45) and I'm Microsoft Certified: Azure Fundamentals (AZ-900)."
    ],
    highlights: [
      { title: "End-to-end ownership", text: "Delivered complete products solo — from requirements through UAT." },
      { title: "Clean architecture",   text: "CQRS, Clean Architecture and Vertical Slice patterns on .NET 9/10." },
      { title: "Secure by design",     text: "Entra ID (OIDC), RBAC and claims-based authorization." }
    ]
  },

  /* ---------- Skills ---------- */
  skills: [
    { group: "Frontend",           items: ["React", "TypeScript", "JavaScript", "React Query", "Zustand", "Tailwind CSS", "shadcn/ui", "Blazor Server", "Telerik UI"] },
    { group: "Backend",            items: ["C#", "ASP.NET Core", ".NET 9 / 10", "REST APIs", "FastEndpoints", "Validation", "Structured logging"] },
    { group: "Data & Architecture", items: ["SQL Server", "Azure SQL", "EF Core", "LINQ", "Cosmos DB", "CQRS", "Clean Architecture", "Vertical Slice"] },
    { group: "Security & Cloud",   items: ["Entra ID (Azure AD)", "OIDC", "RBAC", "Claims-based auth", "Azure App Service", "Azure Logic Apps"] }
  ],

  /* ---------- Projects ----------
     client: small label above the title (optional)
     icon: picture on the cover. Pick one of:
           calendar, database, users, card, migrate, chat, workflow, shield,
           chart, cloud, mobile, cart, rocket, code, web
     logo: optional — your own logo image instead of the icon, e.g. "assets/gcmmt-logo.png"
     image: "" shows a generated glass cover. Use e.g. "assets/project1.jpg" for a screenshot.
     live / code: leave "" to hide that button. */
  projects: [
    {
      title: "Global Product Training Scheduler",
      icon: "calendar",
      client: "Rolls-Royce · Bosch",
      description: "A single scheduler that plans product training across regions and departments — booking rooms, engines and sessions on one calendar. I designed and built the whole scheduler component, boosting scheduling efficiency by 45% and cutting resource conflicts by 80%.",
      tags: [".NET", "Blazor", "Telerik"],
      image: "", live: "", code: ""
    },
    {
      title: "GCMMT — Customer Master Data",
      icon: "database",
      client: "Rolls-Royce · Bosch",
      description: "Global Customer Master Data Management system for creating, updating and archiving customer records across Rolls-Royce, with multi-stage approval flows, reminders, email triggers and document & report generation. Worked full-stack across UI, APIs and data.",
      tags: [".NET", "Workflows", "SQL Server"],
      image: "", live: "", code: ""
    },
    {
      title: "Business Card Configurator",
      icon: "card",
      client: "Rolls-Royce · Bosch",
      description: "On-premise app for ordering business cards across the organisation, with role-based approval flows, IDM-powered user search, automatic card generation and email notifications. I migrated it solo from the Simplifier low-code platform to .NET 9 and Blazor, end to end, reaching UAT in 3 weeks against a 2-month estimate (about 63% faster).",
      tags: [".NET", "Blazor", "Workflows", "Migration"],
      image: "", live: "", code: ""
    },
    {
      title: "Legacy Desktop → .NET 10 Migration",
      icon: "migrate",
      client: "Rolls-Royce · Bosch · In progress",
      description: "Migrating internal legacy desktop applications from .NET Framework 4.8 to modern .NET 10, improving maintainability, performance and long-term supportability.",
      tags: [".NET", "Migration"],
      image: "", live: "", code: ""
    },
    {
      title: "The Good Social",
      icon: "chat",
      client: "Asteri Technologies",
      description: "Built 10+ responsive React/TypeScript screens — onboarding, comments and reactions. Smart caching with React Query and Zustand cut redundant API calls by ~60%, and token-refresh handling reduced auth failures by ~80%.",
      tags: ["React", "TypeScript"],
      image: "", live: "", code: ""
    }
  ],

  /* ---------- Experience / Education ---------- */
  experience: [
    {
      role: "Associate Consultant",
      company: "Bosch Global Software Technologies",
      period: "Apr 2025 — Present",
      points: [
        "Develop enterprise .NET applications for Rolls-Royce — web UI, business logic, REST APIs and SQL Server data access.",
        "Build FastEndpoints APIs with validation, standardised error handling and structured logging using CQRS, Clean Architecture and Vertical Slice patterns.",
        "Secure apps with Azure AD (OIDC) and role/claims-based authorization; automate approvals with Azure Logic Apps, PDF/Word generation and SMTP email workflows.",
        "Delivered a .NET 10 Blazor/Telerik global scheduling module in 1 month (+45% efficiency, −80% conflicts)."
      ]
    },
    {
      role: "Frontend Developer",
      company: "Asteri Technologies",
      period: "Feb 2025 — Apr 2025",
      points: [
        "Built 10+ responsive React/TypeScript screens with reusable, mobile-first components.",
        "Reduced redundant API calls by ~60% with React Query + Zustand and auth failures by ~80% with token-refresh handling."
      ]
    },
    {
      role: "Associate Software Engineer",
      company: "TA Digital",
      period: "Feb 2023 — Apr 2024",
      points: [
        "Delivered full-stack React and ASP.NET Core features from design through deployment.",
        "Designed RESTful CRUD APIs with validation, centralised error handling and SQL Server persistence."
      ]
    },
    {
      role: "Software Engineering Intern",
      company: "Mindtree",
      period: "Feb 2022 — May 2022",
      points: ["Built responsive React components with hooks and backend integration; took part in code reviews and sprint planning."]
    },
    {
      role: "B.Tech, Computer Science & Engineering",
      company: "SRKR Engineering College",
      period: "2018 — 2022",
      points: ["GPA 8.45 / 10 · Microsoft Certified: Azure Fundamentals (AZ-900)"]
    }
  ],

  /* ---------- Contact ---------- */
  contact: {
    heading: "Let's build something great together.",
    text: "Looking for a full-stack .NET & React developer, or have a project in mind? I'd love to hear from you."
  }
};
