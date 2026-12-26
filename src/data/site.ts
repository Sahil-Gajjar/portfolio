// All website text lives here. Edit this file to update the site.

/** Colour set: "plum", "yellow" or "navy". Change this one word to switch the whole site. */
export const theme: "yellow" | "plum" | "navy" = "plum";

const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const site = {
  url:
    process.env.NEXT_PUBLIC_SITE_URL ||
    (vercelUrl ? `https://${vercelUrl}` : "http://localhost:3000"),
  name: "Sahil Gajjar",
  role: "Full Stack Developer (MERN)",
  intro:
    "Based in Surat, India, with 2+ years of experience in React, Node.js, MongoDB and AWS. Open to new opportunities.",
  location: "Surat, Gujarat, India",
  description:
    "Sahil Gajjar is a Full Stack MERN Developer in Surat, India, with 2+ years of experience in React, Node.js, MongoDB and AWS.",
  email: "gajjarsahil73@gmail.com",
  phone: "+91 84605 71518",
  phoneHref: "tel:+918460571518",
  // Opens a WhatsApp chat with this number and a ready-made first message.
  whatsapp: `https://wa.me/918460571518?text=${encodeURIComponent("Hi Sahil, I saw your portfolio and would like to talk.")}`,
  github: "https://github.com/Sahil-Gajjar",
  linkedin: "https://www.linkedin.com/in/sahil-gajjar-a03150303",
  resume: "/Sahil-Gajjar-Resume.pdf",
};

export const nav = [
  { label: "Projects", href: "/#projects" },
  { label: "About", href: "/#about" },
  { label: "Experience", href: "/#experience" },
  { label: "Skills", href: "/#skills" },
  { label: "Achievements", href: "/#achievements" },
];

/** Career numbers in the About section. */
export const impact = [
  { value: 2, label: "Years of experience", detail: "MERN stack and AWS" },
  { value: 3, label: "Projects worked on", detail: "Banking, loans and AI" },
  { value: 5, label: "Events and certificates", detail: "Including Odoo Hackathon" },
];

export const about = [
  "I’m a Full Stack Developer at WebOsmotic in Surat. My main project is CredoVerify, a loan verification platform that I designed from scratch: the interface, the APIs, the database and the access rules for 5 user roles.",
  "I hold a B.E. in Computer Engineering and follow my work all the way through, from the first client discussion to the live release on AWS.",
];

export const skills = [
  {
    title: "Frontend",
    items: ["JavaScript (ES6+)", "TypeScript", "React.js", "Next.js", "Redux Toolkit", "RTK Query", "Tailwind CSS", "Bootstrap", "HTML", "CSS"],
  },
  {
    title: "Backend",
    items: ["Node.js", "Express.js", "NestJS", "REST APIs", "JWT authentication", "Role-based access control"],
  },
  { title: "Database", items: ["MongoDB", "Mongoose", "PostgreSQL", "MySQL"] },
  { title: "Cloud", items: ["AWS EC2", "AWS S3", "AWS Lambda", "AWS SNS", "AWS SES"] },
  { title: "Tools", items: ["Git", "GitHub", "Postman"] },
];

export const learning = [
  { title: "System design", text: "How larger applications scale, cache and stay reliable." },
  { title: "Docker and CI/CD", text: "Packaging applications and automating their releases." },
  { title: "Advanced DSA", text: "Regular data structures and algorithms practice." },
];

export const experience = [
  {
    company: "WebOsmotic Private Limited",
    role: "MERN Stack Developer",
    place: "Adajan, Surat",
    period: "Nov 2024 – Present",
    points: [
      "Build and maintain full-stack web applications for banking and loan verification clients.",
      "Work directly with clients to understand requirements, plan features and share progress.",
      "Handle production deployments on AWS EC2 and fix live issues.",
      "Design REST APIs and MongoDB schemas, and set up notification workflows with AWS Lambda and SNS.",
    ],
  },
  {
    company: "SetBlue",
    role: "Intern",
    place: "Surat",
    period: "Jul 2024 – Aug 2024",
    points: [
      "Worked on frontend and backend features in ongoing client projects.",
      "Built and improved React components with Tailwind CSS to make the interface faster and easier to use.",
    ],
  },
];

/** Where a screenshot appears on the case study page. */
export type ScreenshotSlot = "overview" | "flow" | "architecture";

export type Project = {
  slug: string;
  name: string;
  period: string;
  tagline: string;
  summary: string;
  card: "brand" | "sand";
  stack: string[];
  facts: { value: string; label: string }[];
  /** Optional numbers for the home page card. */
  stats?: { value: number; label: string }[];
  problem: string;
  solution: string;
  flow: { title: string; text: string }[];
  architecture: {
    client: { title: string; text: string };
    api: { title: string; text: string };
    services: { title: string; text: string }[];
    note: string;
  };
  contributions: { title: string; text: string }[];
  /** Optional, for projects that anyone can open. */
  links?: { live: string; code: string };
  /**
   * Real screenshots only. Put the file in public/projects and add it here, for example
   * { src: "/projects/credoverify-list.webp", alt: "What it shows", slot: "flow" }.
   * The space stays hidden while there are none. Without a slot it appears after the solution.
   */
  screenshots?: { src: string; alt: string; slot?: ScreenshotSlot }[];
  /** Optional heading for the steps on the case study page. */
  flowTitle?: string;
};

export const projects: Project[] = [
  {
    slug: "credoverify",
    name: "CredoVerify",
    period: "Company project, Nov 2024 – Present",
    tagline: "Loan verification, moved from manual checks to one digital workflow.",
    summary:
      "A full-stack platform where agencies check and validate loan applications before they reach the bank. I designed its architecture from scratch.",
    card: "brand",
    stack: ["React.js", "Node.js", "Express.js", "MongoDB", "AWS EC2", "AWS S3", "AWS Lambda", "AWS SNS"],
    stats: [
      { value: 45000, label: "loan applications processed" },
      { value: 3000, label: "agencies across India" },
      { value: 300, label: "platform users" },
    ],
    facts: [
      { value: "45,000+", label: "loan applications processed" },
      { value: "3,000+", label: "agencies across India" },
      { value: "5", label: "user roles with separate access" },
    ],
    screenshots: [],
    problem:
      "Loan applications were verified through a manual process before being sent to banks.",
    solution:
      "CredoVerify replaced that with a digital workflow. Agencies check and validate each application on the platform, and only then does it go to the bank.",
    flow: [
      { title: "Application", text: "A loan application enters the platform." },
      { title: "Agency check", text: "An agency checks the application details." },
      { title: "Validation", text: "The agency validates the application." },
      { title: "Bank", text: "The verified application is sent to the bank." },
    ],
    architecture: {
      client: { title: "React.js", text: "Interface for 5 user roles" },
      api: { title: "Node.js + Express", text: "REST APIs, authentication and role checks, hosted on EC2" },
      services: [
        { title: "MongoDB", text: "Application data" },
        { title: "AWS S3", text: "File storage" },
        { title: "AWS Lambda + SNS", text: "Notifications and emails" },
      ],
      note: "Simplified view. Internal details are left out on purpose.",
    },
    contributions: [
      { title: "Architecture", text: "Designed the complete structure from scratch, from interface to database." },
      { title: "Role-based access", text: "Set up permissions for 5 user roles, so people see only what their role allows." },
      { title: "Data and APIs", text: "Designed the MongoDB schema and the backend APIs." },
      { title: "Notifications", text: "Used SNS with Lambda to send notifications and emails." },
      { title: "Deployment", text: "Hosted the platform on EC2, with files stored in S3." },
      { title: "Live support", text: "Maintain the platform and fix production issues." },
    ],
  },
  {
    slug: "bank-portal",
    name: "Bank Portal",
    period: "Oct 2026 – Present",
    tagline: "One internal dashboard to create, track and manage loan applications.",
    summary:
      "An internal bank dashboard built from scratch and connected to CredoVerify, so loan data is shared between both systems.",
    card: "sand",
    stack: ["React.js", "Node.js", "Express.js", "MongoDB", "AWS S3", "JWT"],
    facts: [
      { value: "2", label: "user roles with separate access" },
      { value: "Full stack", label: "frontend, backend APIs and database" },
    ],
    screenshots: [],
    problem:
      "Loan applications had to be created, tracked and managed in one internal place, and stay connected to the verification platform.",
    solution:
      "I built the dashboard from scratch, covering the frontend, backend APIs and database, then connected it with CredoVerify to share loan data.",
    flow: [
      { title: "Create", text: "A loan application is created in the portal." },
      { title: "Share", text: "Loan data is shared with CredoVerify." },
      { title: "Track", text: "The application is tracked and managed from the dashboard." },
    ],
    architecture: {
      client: { title: "React.js", text: "Internal dashboard for 2 user roles" },
      api: { title: "Node.js + Express", text: "REST APIs with JWT authentication and role checks" },
      services: [
        { title: "MongoDB", text: "Loan application data" },
        { title: "AWS S3", text: "Images and documents" },
        { title: "CredoVerify", text: "Shared loan data" },
      ],
      note: "Simplified view. Internal details are left out on purpose.",
    },
    contributions: [
      { title: "Full build", text: "Built the frontend, backend APIs and MongoDB database from scratch." },
      { title: "Secure access", text: "Added JWT authentication and role-based access for 2 user roles." },
      { title: "Integration", text: "Connected the portal with CredoVerify to share loan data." },
      { title: "Debugging", text: "Resolve issues across the frontend, backend and database." },
    ],
  },
  {
    slug: "ask-my-resume",
    name: "Ask My Resume",
    period: "Personal project, Dec 2026",
    tagline: "Upload a resume, ask it questions and match it with a job.",
    summary:
      "An open-source AI app that answers questions using only what a resume says, and shows which job requirements it proves.",
    card: "brand",
    stack: ["Next.js", "React.js", "TypeScript", "Node.js", "Gemini API", "Tailwind CSS", "Vercel"],
    links: { live: "https://ask-my-resume-sahil.vercel.app/", code: "https://github.com/Sahil-Gajjar/ask-my-resume" },
    screenshots: [
      { src: "/projects/ask-my-resume-match.webp", alt: "Ask My Resume comparing a sample resume with a job: 5 of 8 requirements found, each with a quote from the resume" },
      { src: "/projects/ask-my-resume-home.webp", alt: "Ask My Resume home page with an upload box and an example chat" },
    ],
    facts: [
      { value: "Open source", label: "MIT License, code on GitHub" },
      { value: "No login", label: "and the app doesn’t save resumes" },
      { value: "3", label: "AI models with automatic switching" },
    ],
    problem:
      "Reading a resume takes time, and general AI chatbots can invent skills or experience that the resume never mentions.",
    solution:
      "Ask My Resume answers only from the uploaded PDF and says so when something isn’t there. It can also compare the resume with a job description, and the server checks every quote before showing it as proof.",
    flowTitle: "How it works",
    flow: [
      { title: "Upload", text: "A resume PDF is read on the server and not saved." },
      { title: "Ask", text: "Questions are answered only from the resume." },
      { title: "Match", text: "A job description is compared with the resume." },
      { title: "Check", text: "Each quote must really be in the resume." },
    ],
    architecture: {
      client: { title: "React.js", text: "Upload, chat and job match screens" },
      api: { title: "Next.js API routes", text: "Node.js endpoints that keep the API key private, limit requests and check the AI’s quotes" },
      services: [
        { title: "Gemini API", text: "Answers and job comparison" },
        { title: "unpdf", text: "Reads text from the PDF" },
      ],
      note: "There is no database, because resumes are never stored.",
    },
    contributions: [
      { title: "Honest answers", text: "Set strict rules so the AI says when the resume doesn’t mention something." },
      { title: "Checked proof", text: "Every quote is compared with the resume text, so invented proof is never shown." },
      { title: "Model switching", text: "When one AI model reaches its free limit or is busy, the next one takes over." },
      { title: "Hidden instructions", text: "Text inside a resume is treated as information, so it can’t give the AI orders." },
      { title: "Clear errors", text: "Scanned, locked, damaged and oversized files each get a helpful message." },
      { title: "Deployment", text: "Deployed on Vercel, with the code open on GitHub." },
    ],
  },
];

/** Made-up data for the CredoVerify illustration. Nothing here comes from the real platform. */
export const credoSample = {
  title: "Loan application",
  id: "Sample",
  fields: [
    { label: "Applicant", value: "Sample Person" },
    { label: "Loan type", value: "Home loan" },
    { label: "Amount", value: "₹12,34,567" },
    { label: "Documents", value: "3 files" },
  ],
  checks: ["Applicant details", "Loan details", "Documents"],
  /** What stays behind at each stop after the application moves on. */
  traces: ["Received", "Checked", "Validated"],
  note: "Illustration with sample data. This is not a real application or a screenshot.",
};

/** Made-up records for the Bank Portal illustration. */
export const syncSample = {
  from: "Bank Portal",
  to: "CredoVerify",
  rows: ["Sample loan 1", "Sample loan 2", "Sample loan 3"],
  note: "Illustration with sample data: loan records created in the portal are shared with CredoVerify.",
};

export const certificates = [
  {
    title: "Odoo Hackathon 2026",
    text: "Certificate from the on-site final at Odoo India HQ, Gandhinagar.",
    image: "/certificates/odoo-hackathon-2026.webp",
    width: 657,
    height: 466,
  },
  {
    title: "Smart India Hackathon 2024",
    text: "Cleared the internal round at BMU, Surat.",
    image: "/certificates/smart-india-hackathon-2024.webp",
    width: 1300,
    height: 919,
  },
  {
    title: "Goldman Sachs job simulation",
    text: "Software Engineering virtual experience on Forage, August 2024.",
    image: "/certificates/goldman-sachs-forage.webp",
    width: 1300,
    height: 919,
  },
];

export const otherCertifications = [
  { title: "Problem Solving (Basic)", issuer: "HackerRank" },
  { title: "Web Design for Web Developers", issuer: "Udemy" },
  { title: "Developing Back-End Apps with Node.js & Express", issuer: "IBM on Coursera" },
];

export const education = [
  { period: "2021 – 2025", title: "B.E. Computer Engineering", text: "Bhagwan Arihant Institute of Technology, Surat. CGPA 8.33." },
  { period: "2020 – 2021", title: "12th (HSC)", text: "Jeevan Bharti Pravrutti Vidyalaya. 78.92%." },
  { period: "2018 – 2019", title: "10th (SSC)", text: "Jeevan Bharti Pravrutti Vidyalaya. 76.83%." },
];
