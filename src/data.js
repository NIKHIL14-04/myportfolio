// ✏️ Edit everything about you here. The whole site updates automatically.
export const profile = {
  name: "Nikhil Rajput",
  role: "Full Stack Developer",
  email: "devnikhilsingh108@gmail.com",
  phone: "+91 77248 53618",
  whatsapp: "917724853618",
  location: "Indore, Madhya Pradesh, India",
  github: "https://github.com/NIKHIL14-04",
  linkedin: "https://www.linkedin.com/in/nikhilrajput14/", // e.g. "https://linkedin.com/in/yourname"
  resume: "", // put resume.pdf in /public and set "/resume.pdf"
  tagline:
    "I build fast, secure web apps — ERP systems, CMS platforms and e-commerce products — with React, Next.js, NestJS and Node.js.",
  typing: ["React & Next.js frontends", "NestJS & Node.js APIs", "secure ERP systems", "role-based CMS platforms"],
};

export const stats = [
  { n: 3, label: "Years experience" },
  { n: 5, label: "Major projects" },
  { n: 2, label: "Companies" },
  { n: 15, label: "Technologies" },
];

export const services = [
  { icon: "💻", title: "Web Applications", text: "Fast, responsive React and Next.js apps with smooth UX and cross-browser support.", points: ["React.js & Next.js", "Responsive UI", "Redux state management"] },
  { icon: "⚙️", title: "Backend & REST APIs", text: "Secure NestJS and Express.js APIs with clean database design.", points: ["NestJS / Express.js", "JWT auth & 2FA", "MongoDB, MySQL, PostgreSQL"] },
  { icon: "📊", title: "Admin Dashboards & CMS", text: "Role-based dashboards to create, publish and moderate content.", points: ["Role-based access", "Content workflows", "Secure REST APIs"] },
  { icon: "🏢", title: "ERP & Business Tools", text: "Attendance, access control and data management systems.", points: ["Attendance tracking", "Access control", "Google Authenticator 2FA"] },
];

export const skills = {
  "🎨 Frontend": ["React.js", "Next.js", "Redux", "JavaScript", "HTML5", "CSS3", "Bootstrap", "Material UI", "jQuery"],
  "🛠 Backend": ["Node.js", "Express.js", "NestJS", "REST APIs", "JWT / Auth", "2FA (TOTP)"],
  "🗄 Databases": ["MongoDB", "MySQL", "PostgreSQL", "Prisma"],
  "🧰 Tools & Practices": ["Git", "Jira", "Agile", "Debugging", "Responsive design", "Cross-browser"],
};

export const jobs = [
  {
    date: "DEC 2024 — DEC 2025", title: "Associate Software Engineer", company: "ESP Softtech Pvt Ltd.",
    points: [
      "Built an ERP with React and NestJS for employee data, attendance and access control.",
      "Added Two-Factor Authentication using Google Authenticator (TOTP).",
      "Developed a role-based CMS with Next.js and NestJS.",
      "Built the Express.js backend for a BSC-based token platform.",
    ],
  },
  {
    date: "JAN 2023 — SEP 2024", title: "Associate Software Engineer", company: "Startappss Pvt Ltd.",
    points: [
      "Built the admin dashboard portal and shopping cart for Al-Futtaim Auto.",
      "Integrated APIs with React, Redux and Material UI; optimised performance and cross-browser support.",
      "Developed the frontend of TravelbyBit, a hotel and flight booking app with crypto payments.",
    ],
  },
];

export const education = [
  { title: "Master of Computer Application", place: "RGPV, Bhopal", date: "2019 — 2021" },
  { title: "Bachelor of Computer Application", place: "MCRPV, Bhopal", date: "2015 — 2018" },
];

export const projects = [
  { name: "Employee ERP", emoji: "🏢", role: "Full Stack · React & NestJS", text: "Centralised employee data, attendance tracking and access control, with Google Authenticator 2FA for secure logins.", tags: ["React", "NestJS", "TOTP"], grad: "#5b4bff,#8b7dff", live: "", code: "" },
  { name: "HowSociable CMS", emoji: "📝", role: "Full Stack · Next.js & NestJS", text: "Role-based admin dashboard to create, publish and moderate content, served through authenticated REST APIs.", tags: ["Next.js", "NestJS", "REST"], grad: "#00a9c9,#5b4bff", live: "", code: "" },
  { name: "Al-Futtaim Auto", emoji: "🚗", role: "Full Stack · React, Node, MongoDB", text: "E-commerce platform for a Dubai business group, merging 6 websites. Built the admin portal and shopping cart.", tags: ["React", "Redux", "MongoDB"], grad: "#ff5fa2,#ff8a5b", live: "", code: "" },
  { name: "TravelbyBit", emoji: "✈️", role: "Frontend · React", text: "Hotel and flight booking web app that accepts card payments and crypto (BTC, BNB, LTC, USDT).", tags: ["React", "Payments"], grad: "#0ea5a4,#00a9c9", live: "", code: "" },
  { name: "GTP Token", emoji: "🪙", role: "Backend · Express.js", text: "Backend for a BSC-based digital asset with staking, burning and utility features.", tags: ["Express.js", "BSC"], grad: "#f59e0b,#ff5fa2", live: "", code: "" },
];
