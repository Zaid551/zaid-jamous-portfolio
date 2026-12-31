export const HERO_SKILLS = [
  "React",
  "TypeScript",
  "JavaScript",
  "Tailwind CSS",
  "Bootstrap",
  "HTML5",
  "CSS3",
  "Sass",
  "NestJS",
  "MongoDB",
  "REST APIs",
  "JWT",
  "Git",
  "GitHub",
  "Postman",
  "Figma",
  "Vercel",
];

export const SKILL_GROUPS = [
  {
    id: "frontend",
    title: "Frontend",
    tagline: "what people touch",
    blurb:
      "Responsive, reusable interfaces that handle real data and error states, from design to production.",
    items: [
      "React.js",
      "TypeScript",
      "JavaScript (ES6+)",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "Bootstrap 5",
      "Sass",
      "React Hook Form",
      "Zod",
    ],
    practice:
      "Sanad (React and TypeScript), OmniStore (Home, Checkout and dashboard pages) and CraveDash (Home and Profile pages, sign-up and login forms with React Hook Form and Zod, and keeping the team's pages consistent).",
  },
  {
    id: "backend",
    title: "Backend & APIs",
    tagline: "what keeps it honest",
    blurb:
      "REST endpoints backed by MongoDB, with authentication and validation where they matter.",
    items: [
      "NestJS",
      "MongoDB",
      "RESTful APIs",
      "JWT Authentication",
      "bcrypt",
    ],
    practice:
      "OmniStore: the cart REST endpoint in NestJS (TypeScript, MongoDB), plus teamwork on the Sanad API.",
  },
  {
    id: "tools",
    title: "Tools & Design",
    tagline: "how a team ships",
    blurb:
      "Git-based collaboration, API testing with Postman, and turning UI designs into working screens.",
    items: [
      "Git",
      "GitHub",
      "VS Code",
      "Postman",
      "Figma",
      "Responsive Design",
    ],
    practice:
      "Git and GitHub workflows with Agile habits across the Bytes4Future program and the Tamkeen internship.",
  },
];

export const PROJECTS = [
  {
    title: "Sanad",
    subtitle: "Pharmacy Inventory & Exchange Platform",
    category: "Full-Stack",
    role: "Front-End and UI consistency",
    timeline: "Nov – Dec 2026",
    team: "Allaith, Jawa, Ziena and Me · Bytes4Future",
    stack: "React · NestJS · MongoDB",
    description:
      "A platform that helps rural pharmacies track medicine stock and expiry dates, receive alerts, and request medicine exchanges.",
    highlights: [
      "Built the React and TypeScript front-end of the platform.",
      "Worked alongside teammates building the NestJS REST API (MongoDB, JWT authentication).",
    ],
    tech: [
      "React.js",
      "TypeScript",
      "Tailwind CSS",
      "React Router",
      "Leaflet",
      "NestJS",
      "MongoDB",
      "JWT",
    ],
    image: "/projects/sanad/sanad.webp",
    screenshots: [
      { src: "/projects/sanad/sanad-signUp.webp", label: "Sign Up & Sign In" },
      { src: "/projects/sanad/sanad-dashboard.webp", label: "Dashboard" },
      { src: "/projects/sanad/sanad-inventory.webp", label: "Inventory" },
      { src: "/projects/sanad/sanad-exchange.webp", label: "Exchange" },
      { src: "/projects/sanad/sanad-alert.webp", label: "Alert" },
    ],    github: "https://github.com/Allaith-lio/Sanad_Project",
    demo: "https://sanad-project-eight.vercel.app/",
  },
    {
    title: "Borcelle",
    subtitle: "E-Commerce Web Application",
    category: "Front-End",
    role: "Front-End Developer",
    type: "Front-end project",
    description:
      "An online store with product filtering, cart, wishlist, and authentication, built from reusable React components, with an admin dashboard.",
    highlights: [
      "Built product filtering, cart, wishlist, and authentication features.",
      "Developed reusable React components and an admin dashboard.",
    ],
    tech: [
      "React.js",
      "JavaScript (ES6+)",
      "Swiper.js",
      "Bootstrap 5",
      "HTML5",
      "CSS3",
    ],
    featured: true,
    views: [
      { label: "Storefront", image: "/projects/borcelle/borcelle.webp", caption: "The home page" },
      { label: "Products", image: "/projects/borcelle/borcelle-products.webp", caption: "Products page" },
      { label: "Cart", image: "/projects/borcelle/borcelle-cart.webp", caption: "Cart and wishlist flow" },
      { label: "Dashboard", image: "/projects/borcelle/borcelle-admin.webp", caption: "Admin dashboard" },
    ],
    image: "/projects/borcelle/borcelle.webp",
    github: "https://github.com/zaid551/Borcelle-Ecommerce",
    demo: "https://borcelle-ecommerce-nz8r.vercel.app/",
  },

  {
    title: "CraveDash",
    subtitle: "Food Ordering App for Syrian Kitchens",
    category: "Front-End",
    role: "Front-End and UI consistency",
    timeline: "Oct – Nov 2026",
    team: "Allaith, Jawa, Ziena, Nour and Me · Bytes4Future",
    stack: "React · NestJS · MongoDB",
    description:
      "A food-ordering web app: browse restaurants, search the menu, fill a cart, and follow an order through delivery.",
    highlights: [
      "Built the Home and Profile pages, with search results, the header and the cart drawer.",
      "Took care of the front-end integration: after teammates finished their pages, adjusted shared components and styles so the whole app feels consistent.",
      "Built the sign-up and login forms with React Hook Form and Zod, reusable form fields and photo upload at registration.",
    ],
    tech: [
      "React.js",
      "Tailwind CSS",
      "React Router",
      "React Hook Form",
      "Zod",
    ],
    image: "/projects/craveDash/craveDash.webp",
    screenshots: [
      { src: "/projects/craveDash/craveDash-restaurant.webp", label: "Restaurant" },
      { src: "/projects/craveDash/craveDash-cart.webp", label: "Cart" },
      { src: "/projects/craveDash/craveDash-order.webp", label: "Order Tracking" },
      { src: "/projects/craveDash/craveDash-profile.webp", label: "Profile" },
      { src: "/projects/craveDash/craveDash-admin.webp", label: "Dashboard" },
    ],
    github: "https://github.com/Allaith-lio/foodOrder",
  },
  {
    title: "OmniStore",
    subtitle: "Multi-Branch E-Commerce Platform",
    category: "Full-Stack",
    role: "Front-End and Back-End Developer",
    timeline: "Oct – Nov 2026",
    team: "Allaith, Jawa, Ziena, Nour and Me · Bytes4Future",
    stack: "React · NestJS · MongoDB",
    description:
      "An online store with branches in Latakia, Damascus, and Tartus, each with its own products, and an admin dashboard to manage products, delivery orders, and users.",
    highlights: [
      "Built the Home and Checkout pages and dashboard features in React.",
      "Took care of the front-end integration: after teammates finished their pages, adjusted shared components and styles so the whole app feels consistent.",
      "Developed the cart REST endpoint in NestJS (TypeScript, MongoDB).",
    ],
    tech: [
      "React.js",
      "Vite",
      "Tailwind CSS",
      "NestJS",
      "TypeScript",
      "MongoDB",
      "Passport/JWT",
      "class-validator",
      "Jest",
    ],
    image: "/projects/omniStore/omniStore.webp",
    screenshots: [
      { src: "/projects/omniStore/omniStore-cart.webp", label: "Cart Page" },
      { src: "/projects/omniStore/omniStore-products.webp", label: "Products Page" },
      { src: "/projects/omniStore/omniStore-profile.webp", label: "Profile Page" },
      { src: "/projects/omniStore/omniStore-dashboard.webp", label: "Dashboard" },
    ],
    github: "https://github.com/Allaith-lio/Store",
  },
];

export const EXPERIENCES = [
  {
    role: "Full-Stack Developer Trainee",
    company: "Bytes4Future, Aga Khan Foundation",
    location: "Latakia, Syria",
    period: "Aug 2026 – Dec 2026",
    points: [
      "Selected for the competitive Bytes4Future scholarship by Aga Khan Foundation.",
      "Built end-to-end web applications with React.js, TypeScript, Tailwind CSS, and NestJS.",
      "Collaborated in team-based projects using Git and Agile workflows.",
    ],
  },
  {
    role: "Front-End Developer Intern",
    company: "Tamkeen – Empowering the Syrian Programmer",
    location: "Remote",
    period: "Nov 2025 – May 2026",
    points: [
      "Built responsive React.js applications and reusable UI components.",
      "Integrated RESTful APIs and handled data and error states.",
      "Implemented UI designs with Bootstrap 5 across devices.",
      "Used Git/GitHub and Agile workflows within a collaborative team.",
    ],
  },
  {
    role: "Freelance Arabic Proofreader",
    company: "Jadal Literary Platform",
    location: "Remote",
    period: "Sep 2021 – Jan 2025",
    points: [
      "Edited Arabic literary and translated manuscripts, improving linguistic accuracy, clarity, and consistency.",
      "Collaborated with translators and editorial teams to maintain publication quality and meet deadlines.",
    ],
  },
];