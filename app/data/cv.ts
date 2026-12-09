// Curated from the supplied resume records; review notes and private evidence are omitted.
export const cv = {
  name: "Fred Hong",
  headline: "Full Stack Software Engineer",
  specialization: "Healthcare Interoperability · Application Integration",
  summary:
    "I build web applications, APIs, and integration solutions using TypeScript, React, and Node.js. My background spans commercial healthcare and e-commerce applications, FHIR-based research, and consent-aware health data exchange.",
  availability:
    "Canadian citizen · Open to relocation across Canada · Expected on-site or hybrid availability from early April 2027; earlier remote start subject to employer requirements.",
  experiences: [
    {
      id: "shift",
      company: "Shift Health Care Task Force",
      role: "Lead Engineer",
      startDate: "2024-09",
      endDate: "2025-06",
      displayDates: "Sep 2024 - Jun 2025",
      context: "Contract · Part-time · Remote",
      summary:
        "Contributed across application development, integrations, and deployment for healthcare interoperability demonstrations connecting FHIR servers, privacy services, and EHR-facing applications.",
      primaryWork: [
        "Adapted an EHR-to-EHR demonstration using Medplum, SMART on FHIR, patient context, consent decisions, and FHIR transactions.",
        "Enhanced notification worker compatibility across FHIR R4/R5-style payloads and server implementations, applying JSON Patch to security metadata.",
        "Contributed PostgreSQL schemas, migrations, and seed data using Drizzle; integrated consent and security-labelling services.",
        "Containerized and deployed partner-facing demonstration environments using Docker and Fly.io.",
      ],
    },
    {
      id: "asu",
      company: "Arizona State University",
      role: "Research Consultant",
      startDate: "2023-08",
      endDate: "2024-08",
      displayDates: "Aug 2023 - Aug 2024",
      context: "Contract · Part-time · Remote",
      summary:
        "Contributed technical modelling and software implementation to multidisciplinary FHIR-based consent research.",
      primaryWork: [
        "Developed Angular and TypeScript patient portal components for consent controls and previews; integrated clinical decision support requests and FHIR patient data retrieval.",
        "Modelled FHIR R5 profiles, extensions, terminology, and value sets using FHIR Shorthand and SUSHI.",
        "Contributed data mapping and implementation guides to a peer-reviewed journal article and a research preprint on FHIR consent.",
      ],
    },
    {
      id: "fluorescent",
      company: "Fluorescent Design Inc.",
      role: "Frontend Developer",
      startDate: "2023-01",
      endDate: "2023-07",
      displayDates: "Jan 2023 - Jul 2023",
      context: "Contract · Part-time · Remote · Vancouver, BC",
      summary:
        "Contributed frontend features to existing Shopify embedded applications.",
      primaryWork: [
        "Developed merchant-facing Bundle configuration and conditional product selection using React and Shopify APIs.",
        "Implemented authenticated Wishlist modal interactions and integrated JavaScript and TypeScript assets into existing storefront rendering.",
      ],
    },
    {
      id: "midato",
      company: "Midato Health",
      role: "Full Stack Engineer",
      startDate: "2022-01",
      endDate: "2022-12",
      displayDates: "Jan 2022 - Dec 2022",
      context: "Contract · Full-time",
      summary:
        "Contributed full-stack features to a production, multi-tenant healthcare application supporting patient consent and administrative workflows in an AWS serverless environment.",
      primaryWork: [
        "Refactored React and TypeScript state management using Redux Toolkit, RTK Query, local state, and URL search parameters.",
        "Implemented GraphQL queries, mutations, resolvers, and API tests for search, reporting, bulk operations, and patient preferences.",
        "Implemented organization-scoped access checks, DynamoDB pagination, and transactional writes for multilingual consent forms.",
        "Added and maintained automated tests within an existing CodeceptJS and Playwright framework.",
        "Led the migration from Create React App and Webpack to Vite across two frontend applications; the GitHub Actions deployment workflow duration decreased from approximately eight minutes to two minutes.",
      ],
    },
    {
      id: "datomar",
      company: "Datomar Labs Venture Studio",
      role: "Full Stack Developer",
      startDate: "2020-07",
      endDate: "2021-12",
      displayDates: "Jul 2020 - Dec 2021",
      context: "Contract · Full-time · Remote · Winnipeg, MB",
      summary:
        "Helped build a custom Shopify commerce platform spanning an interactive storefront, administration tools, and catalogue management.",
      primaryWork: [
        "Developed product filtering, comparison, and guided-selection experiences using Web Components, GraphQL, and Shopify APIs.",
        "Built Next.js and Node.js administration tools for product specifications, bulk CSV operations, and metafield workflows.",
        "Implemented Shopify OAuth integration, bulk GraphQL reads, file streams, and rate-limit-aware batch operations.",
      ],
    },
    {
      id: "bold",
      company: "Bold Commerce",
      role: "Support Developer",
      startDate: "2017-07",
      endDate: "2020-06",
      displayDates: "Jul 2017 - Jun 2020",
      context: "Permanent · Full-time · On-site · Winnipeg metropolitan area",
      summary:
        "Diagnosed and resolved production integration issues across Shopify themes, merchant customizations, and installed applications.",
      primaryWork: [
        "Troubleshot JavaScript, Liquid, DOM lifecycle, and theme–app compatibility issues in live merchant storefronts.",
        "Built reusable integration scripts and a vanilla JavaScript helper using DOM events and MutationObserver for dynamically rendered storefront content.",
        "Reimplemented client-side scripts for two Shopify apps in vanilla JavaScript to remove jQuery dependencies and documented reusable troubleshooting patterns.",
      ],
    },
    {
      id: "ido",
      company: "IDO Media",
      role: "Web Developer",
      startDate: "2015-01",
      endDate: "2017-06",
      displayDates: "Jan 2015 - Jun 2017",
      context: "Full-time · Web development and operations",
      summary:
        "Developed and maintained WordPress websites and supported web operations.",
      primaryWork: [
        "Developed custom WordPress functionality, including REST API extensions, ratings, and push notifications.",
        "Maintained company and client websites, hosting, migrations, and backups.",
      ],
    },
  ],
  education: [
    {
      institution: "Arizona State University",
      degree: "Master of Computer Science",
      year: "2024",
    },
    {
      institution: "Red River College (now RRC Polytech)",
      degree: "College Diploma in Web Development",
      year: "2014",
    },
    {
      institution: "Tianjin University of Finance and Economics",
      degree: "Bachelor of Science in Statistics",
      year: "2010",
    },
  ],
  skillCategories: [
    {
      id: "languages-frontend",
      label: "Languages & Frontend",
      skills: [
        "JavaScript",
        "TypeScript",
        "HTML5",
        "CSS3",
        "React",
        "Next.js",
        "Redux Toolkit",
        "RTK Query",
        "Angular",
        "Web Components / Haunted",
      ],
    },
    {
      id: "backend-apis",
      label: "Backend & APIs",
      skills: [
        "Node.js",
        "REST APIs",
        "GraphQL / Apollo",
      ],
    },
    {
      id: "databases",
      label: "Databases & Data",
      skills: [
        "SQL",
        "PostgreSQL",
        "DynamoDB",
        "Drizzle ORM",
      ],
    },
    {
      id: "cloud-tooling",
      label: "Cloud & Tooling",
      skills: [
        "AWS",
        "Amazon S3",
        "Amazon Cognito",
        "Fly.io",
        "Docker",
        "Git",
        "GitHub Actions",
        "CI/CD",
        "Vite",
      ],
    },
    {
      id: "testing-reliability",
      label: "Testing & Reliability",
      skills: [
        "Playwright",
        "CodeceptJS",
        "Unit Testing",
        "Integration Testing",
        "Production Debugging and Troubleshooting",
      ],
    },
    {
      id: "security-integration",
      label: "Security & Integration",
      skills: ["OAuth 2.0", "Application Authorization", "Systems Integration"],
    },
    {
      id: "healthcare",
      label: "Healthcare Interoperability",
      skills: [
        "HL7 FHIR R4/R5",
        "SMART on FHIR",
        "FHIR Shorthand / SUSHI",
        "FHIRPath",
        "Medplum",
        "HAPI FHIR",
        "FHIR Subscriptions",
        "FHIR Security Labels",
        "CDS Hooks",
        "Healthcare Consent Systems",
      ],
    },
    {
      id: "commerce",
      label: "E-commerce",
      skills: [
        "Shopify Platform and APIs",
        "Shopify Liquid",
        "Shopify Polaris / App Bridge",
      ],
    },
    {
      id: "independent-projects",
      label: "Independent and Collaborative Project Technologies",
      skills: [
        "UDAP",
        "X.509 / PKI",
        "Hono / HonoX",
        "Redis",
        "SQLite / libSQL",
        "BullMQ",
        "LiveKit",
        "LLM Application Development",
        "Vitest",
      ],
    },
  ],
  publications: [
    {
      id: "pediatric-consent-on-fhir-2024",
      title: "Pediatric Consent on FHIR",
      year: 2024,
      kind: "Peer-reviewed journal article",
      venue: "Applied Clinical Informatics, 15(2), 342–356",
      authors: [
        {
          name: "Voronov, A.",
          isCandidate: false,
        },
        {
          name: "Jafari, M.",
          isCandidate: false,
        },
        {
          name: "Zhao, L.",
          isCandidate: false,
        },
        {
          name: "Soliz, M.",
          isCandidate: false,
        },
        {
          name: "Hong, Q.",
          isCandidate: true,
        },
      ],
      authorListIsTruncated: true,
      contributions: [
        "Data mapping",
        "FHIR Shorthand artifacts",
        "FHIR Implementation Guide generation",
      ],
      url: "https://doi.org/10.1055/a-2291-1482",
    },
    {
      id: "informed-research-consent-framework-2024",
      title: "Informed Research Consent Framework and FHIR Validation",
      year: 2024,
      kind: "Research preprint (SSRN)",
      venue: "SSRN",
      authors: [
        {
          name: "Eluru, M.",
          isCandidate: false,
        },
        {
          name: "Hong, Q.",
          isCandidate: true,
        },
        {
          name: "Voronov, A.",
          isCandidate: false,
        },
        {
          name: "Jafari, M.",
          isCandidate: false,
        },
      ],
      authorListIsTruncated: true,
      contributions: [
        "Data mapping",
        "FHIR Shorthand artifacts",
        "FHIR Implementation Guide generation",
      ],
      url: "https://doi.org/10.2139/ssrn.4875644",
    },
  ],
} as const;

export type CvExperience = (typeof cv.experiences)[number];
