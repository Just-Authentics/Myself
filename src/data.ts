export const profile = {
  name: "Prashant Jayant Rao",
  initials: "PR",
  headline: "Fraud Operations & AI-Assisted Developer",
  city: "Virar East, Maharashtra, India",
  fullAddress:
    "Room 114, Sukh Shanti Niwas, Sainath Nagar, Opp. Regensea Hotel, Virar-East, Tal. Vasai, Dist. Palghar - 401305",
  phone: "+91 9975690811",
  email: "pjrpvt@gmail.com",
  github: "https://github.com/Just-Authentics",
  store: "https://justauthentics.com",
  about:
    "Professional with a background in fraud operations (JP Morgan Chase) and customer service (Tech Mahindra, Concentrix), and hands-on experience building a personal web project.",
};

export const project = {
  name: "Pocket",
  summary:
    "A web app for monthly budget planning, with Firebase Authentication for user sign-in, deployed on Vercel with its own domain.",
  approach:
    "Built without hand-writing code, by directing GitHub Copilot in VS Code.",
  liveDemo: "https://pocket-nu-wheat.vercel.app/",
  sourceCode: "https://github.com/Just-Authentics/Pocket",
  tags: [
    "Firebase Authentication",
    "Vercel",
    "GitHub Copilot",
    "VS Code",
    "Web App",
  ],
};

export type Experience = {
  company: string;
  role: string;
  duration: string;
  description?: string;
  highlights?: string[];
  link?: { href: string; label: string };
};

export const experience: Experience[] = [
  {
    company: "Just Authentics LLP",
    role: "Founder / Business Operator",
    duration: "01-Sep-2026 – Present",
    description:
      "Authentic designer perfume reselling business that I run.",
    link: { href: "https://justauthentics.com", label: "Visit store" },
  },
  {
    company: "Concentrix",
    role: "Customer Service Specialist",
    duration: "30-Sep-2025 – Present",
    description:
      "Customer Service Specialist at Concentrix, delivering multi-process support across Optum HSA, United Healthcare Medicare, and ACAMS.",
    highlights: [
      "Optum HSA: Resolved customer queries on account transactions, investments, and technical issues.",
      "Cleared the Internal Development Plan and trained a batch of 25 transitioned agents, achieving 100% throughput.",
      "United Healthcare Medicare: Guided Medicare-eligible customers through insurance processes, including medical equipment, prescriptions, and plan awareness.",
      "ACAMS: Currently resolving customer queries via email regarding membership and certifications.",
    ],
  },
  {
    company: "JP Morgan Chase and Co.",
    role: "Fraud Specialist II, Consumer and Community Banking, FCPS",
    duration: "22-Jan-2024 – 08-May-2025",
    highlights: [
      "Handled Fraud Verifications Applications inbound and outbound; up-skilled for Customer Protection Group.",
      "Identified fraud trends and provided strong solutions to tackle them.",
      "Helped peers understand key process updates with emails and posts.",
      "Received multiple commendation calls from customers both in Fraud Verifications Applications Inbound and Customer Protection Group.",
      "Actively been a part of organizing fun and team bonding activities.",
      "Participated in various competitions within the organization including Foosball and Fashion Show.",
    ],
  },
  {
    company: "Tech Mahindra Limited",
    role: "Advisor, Customer Relations – Operations",
    duration: "08-Dec-2022 – 18-Jan-2024",
    description:
      "Delivered sales and customer support for Three (UK) telecom, advising customers on contract plans and devices tailored to their needs.",
    highlights: [
      "Sold handset contracts, tablets, and SIM-only plans across both post-service cross-sell transfers and direct inbound acquisition calls.",
      "Tailored plan recommendations to customer usage, lifestyle, and budget to maximize fit and value.",
      "Managed customer relations and operational support workflows throughout the sales cycle.",
    ],
  },
];

export const education = [
  {
    qualification:
      "Bachelor of Computer Applications (BCA) — Specialization in AI and ML",
    institution: "Vivekananda Global University",
    board: "",
    date: "Currently pursuing",
    score: "",
  },
  {
    qualification: "Higher Secondary Certificate (H.S.C.) — Commerce",
    institution: "Viva College, Virar (W)",
    board: "Maharashtra State Board",
    date: "February 2018",
    score: "78.15%",
  },
  {
    qualification: "Secondary School Certificate (S.S.C.)",
    institution: "John XXIII High School, Agashi Virar (W)",
    board: "Maharashtra State Board",
    date: "March 2012",
    score: "80.55%",
  },
];

export const skills = [
  "Strong Analytical Skills & Problem Solving",
  "Fast Learning & Adaptability",
  "Tech Savvy & AI-Assisted Development",
  "Good Communication in English",
  "Good Time Management",
  "MS Office",
];

export const details = {
  languages: ["English", "Hindi", "Marathi"],
  nationality: "Indian",
  hobbies: ["Gaming", "Badminton"],
  declaration:
    "I hereby declare that the above written particulars and information are best of my knowledge and belief.",
  declarationDate: "31-12-2026",
};

export const navLinks = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#education", label: "Education" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];
