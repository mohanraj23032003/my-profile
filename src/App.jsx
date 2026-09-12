import { useState, useEffect, useRef } from "react";
import {
  Moon,
  Sun,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
} from "lucide-react";

/* Small inline social icons — avoids relying on brand icons in lucide-react,
   which are dropped/renamed across versions. */
const IconBase = ({ size = 15, children, ...rest }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    {...rest}
  >
    {children}
  </svg>
);

const Instagram = (p) => (
  <IconBase {...p}>
    <path d="M12 2c2.72 0 3.06.01 4.12.06 1.06.05 1.79.22 2.43.47.66.26 1.22.6 1.77 1.15.55.55.9 1.11 1.15 1.77.25.64.42 1.37.47 2.43.05 1.06.06 1.4.06 4.12s-.01 3.06-.06 4.12c-.05 1.06-.22 1.79-.47 2.43a4.9 4.9 0 0 1-1.15 1.77 4.9 4.9 0 0 1-1.77 1.15c-.64.25-1.37.42-2.43.47-1.06.05-1.4.06-4.12.06s-3.06-.01-4.12-.06c-1.06-.05-1.79-.22-2.43-.47a4.9 4.9 0 0 1-1.77-1.15 4.9 4.9 0 0 1-1.15-1.77c-.25-.64-.42-1.37-.47-2.43C2.01 15.06 2 14.72 2 12s.01-3.06.06-4.12c.05-1.06.22-1.79.47-2.43.26-.66.6-1.22 1.15-1.77A4.9 4.9 0 0 1 5.45.53C6.09.28 6.82.11 7.88.06 8.94.01 9.28 0 12 0Zm0 5a5 5 0 1 0 0 10 5 5 0 0 0 0-10Zm0 8.2a3.2 3.2 0 1 1 0-6.4 3.2 3.2 0 0 1 0 6.4Zm5.2-8.4a1.17 1.17 0 1 1 0-2.33 1.17 1.17 0 0 1 0 2.33Z" />
  </IconBase>
);

const Facebook = (p) => (
  <IconBase {...p}>
    <path d="M13.5 21v-7.5h2.5l.4-3H13.5V8.4c0-.87.24-1.46 1.5-1.46h1.6V4.27C16.32 4.19 15.4 4.1 14.3 4.1c-2.3 0-3.9 1.4-3.9 4v2.4H8v3h2.4V21h3.1Z" />
  </IconBase>
);

const Github = (p) => (
  <IconBase {...p}>
    <path d="M12 2C6.48 2 2 6.58 2 12.2c0 4.5 2.87 8.32 6.84 9.67.5.1.68-.22.68-.49 0-.24-.01-1.04-.01-1.88-2.78.62-3.37-1.21-3.37-1.21-.45-1.18-1.11-1.49-1.11-1.49-.9-.63.07-.62.07-.62 1 .07 1.53 1.05 1.53 1.05.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.37-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.31.1-2.73 0 0 .84-.28 2.75 1.05a9.3 9.3 0 0 1 5 0c1.91-1.33 2.75-1.05 2.75-1.05.55 1.42.2 2.47.1 2.73.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.8-4.57 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.6.69.49A10.02 10.02 0 0 0 22 12.2C22 6.58 17.52 2 12 2Z" />
  </IconBase>
);

const Linkedin = (p) => (
  <IconBase {...p}>
    <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3V9Zm6.5 0h3.83v1.64h.06c.53-1 1.85-2.06 3.8-2.06 4.07 0 4.81 2.68 4.81 6.16V21h-4v-5.34c0-1.27-.02-2.9-1.77-2.9-1.77 0-2.04 1.38-2.04 2.81V21h-4V9Z" />
  </IconBase>
);

const MessageCircle = (p) => (
  <IconBase {...p}>
    <path d="M12 2a10 10 0 0 0-8.66 15L2 22l5.2-1.3A10 10 0 1 0 12 2Zm5.3 14.2c-.24.68-1.4 1.3-1.94 1.34-.5.05-1.12.07-1.8-.11-.42-.11-.96-.31-1.65-.6-2.9-1.25-4.8-4.16-4.94-4.35-.14-.19-1.18-1.57-1.18-3 0-1.42.75-2.12 1.02-2.41.26-.28.57-.36.76-.36h.55c.18 0 .42-.03.64.5.24.57.8 1.98.87 2.13.07.14.12.31.02.5-.1.19-.15.31-.29.48-.14.17-.3.38-.43.5-.14.14-.29.29-.13.57.17.28.75 1.24 1.6 2 1.1.99 2.03 1.3 2.31 1.44.28.14.44.12.6-.07.17-.19.72-.84.91-1.13.19-.28.38-.24.64-.14.26.09 1.65.78 1.94.92.28.14.47.21.54.33.07.12.07.68-.17 1.36Z" />
  </IconBase>
);

const Mail = (p) => (
  <IconBase {...p}>
    <path d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Zm16 4.24-7.53 5.02a1 1 0 0 1-1.1 0L4 8.24V18h16V8.24ZM4.4 6l7.6 5.06L19.6 6H4.4Z" />
  </IconBase>
);

import profile from "./assets/my profile.png";
import skillsImg from "./assets/skills.jpg";
import educationImg from "./assets/education.jpg";
import experienceImg from "./assets/experience.jpg";
import qrImg from "./assets/qr.png";
import imsImg from "./assets/tesdb.png";
import resimg from "./assets/restaurent.png"
import detailImg from "./assets/Detail.png"
import Gymimg from "./assets/Gympro.png"
import logo from "./assets/logo.png";

/* =========================================================
   CONTENT — edit here
   ========================================================= */

const ROLES = [
  "Python Fullstack Developer",
  "React Developer",
  "Django Developer",
];

const CONTACT = {
  phone: "+91 ________50",
  email: "____________@gmail.com",
  location: "Chennai, India",
};

const EDUCATION = [
  {
    title: "C. Abdul Hakeem College, Melvisharam",
    sub: "Bachelor Degree",
    info: "2020 – 2023",
    score: "72.73%",
  },
  {
    title: "Arignar Anna Govt. Higher Secondary School",
    sub: "Higher Secondary Certificate (HSC)",
    info: "",
    score: "87%",
  },
  {
    title: "Arignar Anna Govt. Higher Secondary School",
    sub: "SSLC (10th Standard)",
    info: "",
    score: "68%",
  },
];

const SKILL_GROUPS = {
  Frontend: ["React", "JavaScript", "Tailwind CSS", "HTML"],
  Backend: ["Python", "Django", "FastAPI"],
  Database: ["MySQL", "PostgreSQL", "SQL"],
  Tools: ["Git", "GitHub", "Linux", "Docker", "Jenkins"],
  Deployment: ["Vercel", "Netlify", "Render"],
};

// Fill in the empty ones — image is optional (leave null for a styled placeholder).
const PROJECTS = [
  {
    title: "Institution Management System",
    year: "2023",
    type: "Full Stack Project",
    description:
      "A full-stack system built with Django and PostgreSQL to manage students, staff, attendance, and academic records.",
    tech: ["HTML", "CSS", "JavaScript", "Python", "Django", "PostgreSQL"],
    image: imsImg,
    github: "",
    live: "",
  },
  {
    title: "QR Code Generator",
    year: "2024",
    type: "Frontend Project",
    description:
      "A React app that generates and downloads QR codes instantly from any text or link.",
    tech: ["React", "JavaScript", "CSS"],
    image: qrImg,
    github: "https://github.com/mohanraj23032003/QR-Generator.git",
    live: "https://qr-generator-theta-lilac.vercel.app/",
  },
  {
    title: "Detailing CRM",
    year: "2026",
    type: "Fullstack Project",
    description:
      "Booking workflow, invoices, service tracking and (CRM detail.appscoresolutions.com)",
    tech: ["React,Python,Django,Postgresql"],
    image: detailImg,
    github: "",
    live: "",
  },
  {
    title: "Restaurant CRM",
    year: "2026",
    type: "Fullstack Project",
    description:
      " Order processing, inventory, billing, customer management and reporting.(res.appscoresolutions.com)",
    tech: ["React,Python,Django,Postgresql"],
    image: resimg,
    github: "",
    live: "",
  },
  {
    title: "GymPro",
    year: "2026",
    type: "Fullstack Project",
    description:
      " Membership management, trainer allocation, attendance, billing and payment tracking.(gympro.appscoresolutions.com)",
    tech: ["React,Python,Django,Postgresql"],
    image: Gymimg,
    github: "",
    live: "",
  },
  {
    title: "Business Websites",
    year: "2026",
    type: "Fullstack Projects",
    description:
      "Designed and deployed 10+ responsive corporate websites.(appscoresolutions.com)",
    tech: ["React,Python,Django,Postgresql"],
    image: null,
    github: "",
    live: "",
  },
];

const EXPERIENCE = {
  role: "Python Developer",
  company: "Appsocore Solution",
  duration: "2 Years",
  points: [
    "Python full-stack development",
    "Django backend development",
    "React frontend applications",
    "PostgreSQL database design",
    "REST API development",
    "Institution Management System project",
    "Attendance system development",
    "Dashboard creation",
    "Scalable application design",
  ],
};

const SOCIALS = [
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Facebook, href: "#", label: "Facebook" },
  { icon: Github, href: "#", label: "GitHub" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
  { icon: MessageCircle, href: "#", label: "WhatsApp" },
  { icon: Mail, href: "#", label: "Email" },
];

/* =========================================================
   APP
   ========================================================= */

export default function App() {
  const [dark, setDark] = useState(true);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  return (
    <div
      className={
        dark ? "bg-[#0B0F1A] text-[#F4F1EA]" : "bg-[#F4F1EA] text-[#0B0F1A]"
      }
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      <GlobalStyles />
      <Navbar dark={dark} setDark={setDark} />
      <Hero dark={dark} />
      <Education dark={dark} />
      <Skills dark={dark} />
      <Projects dark={dark} />
      <Experience dark={dark} />
      <Footer dark={dark} />
    </div>
  );
}

function GlobalStyles() {
  return (
    <style>{`
      @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600&display=swap');
      .display-font { font-family: 'Space Grotesk', sans-serif; }
      .grad-text {
        background: linear-gradient(100deg, #FF6B5B 0%, #FFB25B 50%, #35D0C0 100%);
        -webkit-background-clip: text;
        background-clip: text;
        color: transparent;
      }
      .grad-ring {
        background: linear-gradient(135deg, #FF6B5B, #FFB25B 50%, #35D0C0);
      }
      .blob {
        border-radius: 2.5rem;
      }
      @media (prefers-reduced-motion: no-preference) {
        .fade-in { animation: fadeIn 0.7s ease both; }
      }
      @keyframes fadeIn { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: none; } }
    `}</style>
  );
}

/* ================= NAVBAR ================= */
function Navbar({ dark, setDark }) {
  const [scroll, setScroll] = useState(false);
  useEffect(() => {
    const onScroll = () => setScroll(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    ["About", "#about"],
    ["Education", "#education"],
    ["Skills", "#skills"],
    ["Projects", "#projects"],
    ["Experience", "#experience"],
  ];

  return (
    <div
      className={`sticky top-0 z-50 flex justify-between items-center px-6 md:px-10 py-4 transition-colors duration-300
      ${scroll ? (dark ? "bg-[#0B0F1A]/90 backdrop-blur-md border-b border-white/10" : "bg-[#F4F1EA]/90 backdrop-blur-md border-b border-black/10") : "bg-transparent"}`}
    >
      <a href="#about" className="flex items-center gap-2">
        <span className="w-9 h-9 rounded-xl grad-ring flex items-center justify-center display-font font-semibold text-[#0B0F1A] text-sm">
          MA
        </span>
      </a>

      <div
        className={`hidden md:flex gap-8 items-center text-sm ${dark ? "text-[#C7CEDB]" : "text-[#4A4A4A]"}`}
      >
        {links.map(([label, href]) => (
          <a key={href} href={href} className="relative group">
            {label}
            <span className="absolute -bottom-1 left-0 w-0 h-[2px] grad-ring transition-all duration-300 group-hover:w-full" />
          </a>
        ))}
      </div>

      <button
        onClick={() => setDark(!dark)}
        aria-label="Toggle theme"
        className={`w-9 h-9 rounded-full flex items-center justify-center border ${dark ? "border-white/20" : "border-black/20"}`}
      >
        {dark ? <Sun size={16} /> : <Moon size={16} />}
      </button>
    </div>
  );
}

/* ================= HERO ================= */
function Hero({ dark }) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [display, setDisplay] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = ROLES[roleIndex];
    const speed = deleting ? 35 : 65;
    const timeout = setTimeout(() => {
      if (!deleting) {
        const next = current.slice(0, display.length + 1);
        setDisplay(next);
        if (next === current) setTimeout(() => setDeleting(true), 1400);
      } else {
        const next = current.slice(0, display.length - 1);
        setDisplay(next);
        if (next === "") {
          setDeleting(false);
          setRoleIndex((i) => (i + 1) % ROLES.length);
        }
      }
    }, speed);
    return () => clearTimeout(timeout);
  }, [display, deleting, roleIndex]);

  return (
    <section
      id="about"
      className="relative min-h-screen flex items-center px-6 md:px-10 py-24 overflow-hidden"
    >
      <div
        className="absolute -top-32 -left-32 w-[500px] h-[500px] rounded-full blur-[140px] opacity-30"
        style={{
          background: "radial-gradient(circle, #FF6B5B, transparent 70%)",
        }}
      />
      <div
        className="absolute bottom-0 right-0 w-[420px] h-[420px] rounded-full blur-[140px] opacity-30"
        style={{
          background: "radial-gradient(circle, #35D0C0, transparent 70%)",
        }}
      />

      <div className="max-w-6xl mx-auto grid md:grid-cols-[1.1fr_0.9fr] gap-16 items-center w-full relative">
        <div className="fade-in order-2 md:order-1">
          <p
            className={`text-sm mb-3 ${dark ? "text-[#93A0B8]" : "text-[#6B6B6B]"}`}
          >
            Portfolio
          </p>
          <h1 className="display-font text-5xl md:text-6xl font-semibold leading-[1.05]">
            Mohanraj
            <br />
            Amarnath
          </h1>

          <div className="h-9 mt-4">
            <span className="grad-text display-font text-xl md:text-2xl font-medium">
              {display}
              <span className="inline-block w-[2px] h-6 bg-current ml-1 align-middle animate-pulse" />
            </span>
          </div>

          <p
            className={`mt-5 max-w-md text-[15px] leading-relaxed ${dark ? "text-[#C7CEDB]" : "text-[#4A4A4A]"}`}
          >
            I build full-stack web applications end to end — from Django and
            PostgreSQL on the backend to React interfaces people actually enjoy
            using.
          </p>

          <div
            className={`mt-6 text-sm space-y-1.5 ${dark ? "text-[#93A0B8]" : "text-[#6B6B6B]"}`}
          >
            <p>{CONTACT.phone}</p>
            <p>{CONTACT.email}</p>
            <p>{CONTACT.location}</p>
          </div>

          <div className="flex flex-wrap gap-4 mt-8">
            <a
              href="#projects"
              className="px-6 py-3 rounded-full grad-ring text-[#0B0F1A] text-sm font-medium hover:opacity-90 transition"
            >
              View my work
            </a>
            <a
              href="#"
              className={`px-6 py-3 rounded-full border text-sm font-medium transition ${dark ? "border-white/25 hover:bg-white/5" : "border-black/25 hover:bg-black/5"}`}
            >
              Download CV
            </a>
          </div>
        </div>

        <div className="order-1 md:order-2 flex justify-center">
          <div className="relative w-80 h-80 md:w-[26rem] md:h-[26rem]">
            <div className="absolute inset-0 blob grad-ring opacity-90" />
            <div
              className={`absolute inset-[6px] w-[calc(100%-12px)] h-[calc(100%-12px)] blob flex items-center justify-center overflow-hidden ${dark ? "bg-[#0B0F1A]" : "bg-[#F4F1EA]"}`}
            >
              <img
                src={profile}
                alt="Mohanraj Amarnath"
                className="w-full h-full object-contain object-center"
                style={{ display: "block" }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ================= EDUCATION ================= */
function Education({ dark }) {
  return (
    <section id="education" className="py-24 px-6 md:px-10">
      <div className="max-w-6xl mx-auto grid md:grid-cols-[0.9fr_1.1fr] gap-14 items-center">
        <div className="flex justify-center order-2 md:order-1">
          <div className="relative w-72 h-72 md:w-80 md:h-80">
            <div className="absolute inset-0 blob grad-ring opacity-80" />
            <div
              className={`absolute inset-[5px] w-[calc(100%-10px)] h-[calc(100%-10px)] blob flex items-center justify-center overflow-hidden ${dark ? "bg-[#0B0F1A]" : "bg-[#F4F1EA]"}`}
            >
              <img
                src={educationImg}
                alt="Education"
                className="w-full h-full object-contain object-center"
                style={{ display: "block" }}
              />
            </div>
          </div>
        </div>

        <div className="order-1 md:order-2">
          <h2 className="display-font text-3xl font-semibold mb-8">
            Education
          </h2>

          <div className="relative pl-6 space-y-8 border-l border-dashed border-current/20">
            {EDUCATION.map((edu, i) => (
              <div key={i} className="relative">
                <span className="absolute -left-[29px] top-1 w-3 h-3 rounded-full grad-ring" />
                <h3 className="font-semibold text-[17px]">{edu.title}</h3>
                <p
                  className={`text-sm mt-0.5 ${dark ? "text-[#93A0B8]" : "text-[#6B6B6B]"}`}
                >
                  {edu.sub}
                </p>
                <p className="text-sm mt-1">
                  {edu.info && (
                    <span
                      className={dark ? "text-[#93A0B8]" : "text-[#6B6B6B]"}
                    >
                      {edu.info} ·{" "}
                    </span>
                  )}
                  <span className="grad-text font-medium">{edu.score}</span>
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ================= SKILLS ================= */
function Skills({ dark }) {
  const categories = Object.keys(SKILL_GROUPS);
  const [active, setActive] = useState(categories[0]);

  return (
    <section id="skills" className="py-24 px-6 md:px-10">
      <div className="max-w-6xl mx-auto grid md:grid-cols-[0.9fr_1.1fr] gap-14 items-center">
        <div className="flex justify-center">
          <div className="relative w-72 h-72 md:w-80 md:h-80">
            <div className="absolute inset-0 blob grad-ring opacity-80" />
            <div
              className={`absolute inset-[5px] w-[calc(100%-10px)] h-[calc(100%-10px)] blob flex items-center justify-center overflow-hidden ${dark ? "bg-[#0B0F1A]" : "bg-[#F4F1EA]"}`}
            >
              <img
                src={skillsImg}
                alt="Skills"
                className="w-full h-full object-contain object-center"
                style={{ display: "block" }}
              />
            </div>
          </div>
        </div>

        <div>
          <h2 className="display-font text-3xl font-semibold mb-6">Skills</h2>

          <div className="flex flex-wrap gap-2 mb-6">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`px-4 py-1.5 rounded-full text-sm transition border
                  ${
                    active === cat
                      ? "grad-ring text-[#0B0F1A] border-transparent font-medium"
                      : dark
                        ? "border-white/20 text-[#C7CEDB] hover:bg-white/5"
                        : "border-black/20 text-[#4A4A4A] hover:bg-black/5"
                  }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap gap-3">
            {SKILL_GROUPS[active].map((skill) => (
              <span
                key={skill}
                className={`px-4 py-2 rounded-xl text-sm border ${dark ? "border-white/10 bg-white/5" : "border-black/10 bg-black/5"}`}
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ================= PROJECTS (carousel) ================= */
function Projects({ dark }) {
  const [index, setIndex] = useState(0);
  const total = PROJECTS.length;
  const project = PROJECTS[index];
  const touchX = useRef(null);

  const go = (dir) => setIndex((i) => (i + dir + total) % total);

  return (
    <section id="projects" className="py-24 px-6 md:px-10">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-end justify-between mb-10">
          <h2 className="display-font text-3xl font-semibold">Projects</h2>
          <span
            className={`text-sm display-font ${dark ? "text-[#93A0B8]" : "text-[#6B6B6B]"}`}
          >
            {String(index + 1).padStart(2, "0")} /{" "}
            {String(total).padStart(2, "0")}
          </span>
        </div>

        <div
          className="relative"
          onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (touchX.current == null) return;
            const diff = e.changedTouches[0].clientX - touchX.current;
            if (diff > 50) go(-1);
            if (diff < -50) go(1);
            touchX.current = null;
          }}
        >
          <div
            key={index}
            className={`fade-in grid md:grid-cols-[1fr_1.1fr] gap-8 rounded-2xl p-6 md:p-8 border
              ${dark ? "border-white/10 bg-white/[0.03]" : "border-black/10 bg-black/[0.02]"}`}
          >
            <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden">
              {project.image ? (
                <img
                  src={project.image}
                  alt={project.title || "Project"}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full grad-ring flex items-center justify-center opacity-90">
                  <span className="display-font text-[#0B0F1A] text-sm font-medium">
                    Add a screenshot
                  </span>
                </div>
              )}
            </div>

            <div className="flex flex-col">
              <p
                className={`text-sm mb-1 ${dark ? "text-[#93A0B8]" : "text-[#6B6B6B]"}`}
              >
                {project.type || "Project type"}{" "}
                {project.year && `· ${project.year}`}
              </p>
              <h3 className="display-font text-2xl font-semibold">
                {project.title || "Untitled project"}
              </h3>
              <p
                className={`mt-3 text-[15px] leading-relaxed ${dark ? "text-[#C7CEDB]" : "text-[#4A4A4A]"}`}
              >
                {project.description ||
                  "Add a short description of what this project does."}
              </p>

              {project.tech.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-4">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className={`text-xs px-2.5 py-1 rounded-md ${dark ? "bg-white/10" : "bg-black/10"}`}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              )}

              <div className="flex gap-4 mt-auto pt-6">
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className={`inline-flex items-center gap-1.5 text-sm px-4 py-2 rounded-full border ${dark ? "border-white/20 hover:bg-white/5" : "border-black/20 hover:bg-black/5"}`}
                  >
                    <Github size={14} /> Code
                  </a>
                )}
                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm px-4 py-2 rounded-full grad-ring text-[#0B0F1A] font-medium"
                  >
                    Live <ExternalLink size={14} />
                  </a>
                )}
              </div>
            </div>
          </div>

          <button
            onClick={() => go(-1)}
            aria-label="Previous project"
            className={`hidden md:flex absolute top-1/2 -left-14 -translate-y-1/2 w-10 h-10 rounded-full items-center justify-center border ${dark ? "border-white/20 hover:bg-white/5" : "border-black/20 hover:bg-black/5"}`}
          >
            <ChevronLeft size={18} />
          </button>
          <button
            onClick={() => go(1)}
            aria-label="Next project"
            className={`hidden md:flex absolute top-1/2 -right-14 -translate-y-1/2 w-10 h-10 rounded-full items-center justify-center border ${dark ? "border-white/20 hover:bg-white/5" : "border-black/20 hover:bg-black/5"}`}
          >
            <ChevronRight size={18} />
          </button>
        </div>

        <div className="flex md:hidden justify-center gap-4 mt-6">
          <button
            onClick={() => go(-1)}
            className="w-9 h-9 rounded-full border border-current/20 flex items-center justify-center"
          >
            <ChevronLeft size={16} />
          </button>
          <button
            onClick={() => go(1)}
            className="w-9 h-9 rounded-full border border-current/20 flex items-center justify-center"
          >
            <ChevronRight size={16} />
          </button>
        </div>

        <div className="flex justify-center gap-2 mt-6">
          {PROJECTS.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              aria-label={`Go to project ${i + 1}`}
              className={`h-1.5 rounded-full transition-all ${i === index ? "w-6 grad-ring" : "w-1.5 bg-current/20"}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ================= EXPERIENCE ================= */
function Experience({ dark }) {
  return (
    <section id="experience" className="py-24 px-6 md:px-10">
      <div className="max-w-6xl mx-auto grid md:grid-cols-[0.9fr_1.1fr] gap-14 items-center">
        <div className="flex justify-center order-2 md:order-1">
          <div className="relative w-72 h-72 md:w-80 md:h-80">
            <div className="absolute inset-0 blob grad-ring opacity-80" />
            <div
              className={`absolute inset-[5px] w-[calc(100%-10px)] h-[calc(100%-10px)] blob flex items-center justify-center overflow-hidden ${dark ? "bg-[#0B0F1A]" : "bg-[#F4F1EA]"}`}
            >
              <img
                src={experienceImg}
                alt="Experience"
                className="w-full h-full object-contain object-center"
                style={{ display: "block" }}
              />
            </div>
          </div>
        </div>

        <div className="order-1 md:order-2">
          <h2 className="display-font text-3xl font-semibold mb-2">
            Experience
          </h2>
          <h3 className="text-lg font-medium">{EXPERIENCE.role}</h3>
          <p className="grad-text text-sm font-medium mb-6">
            {EXPERIENCE.company} · {EXPERIENCE.duration}
          </p>

          <div className="grid sm:grid-cols-2 gap-x-6 gap-y-3">
            {EXPERIENCE.points.map((point, i) => (
              <div key={i} className="flex items-start gap-2.5 text-sm">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-sm grad-ring flex-shrink-0" />
                <span className={dark ? "text-[#C7CEDB]" : "text-[#4A4A4A]"}>
                  {point}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ================= FOOTER ================= */
function Footer({ dark }) {
  return (
    <footer
      className={`py-8 px-6 md:px-10 border-t ${dark ? "border-white/10" : "border-black/10"}`}
    >
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <p className={`text-sm ${dark ? "text-[#93A0B8]" : "text-[#6B6B6B]"}`}>
          © {new Date().getFullYear()} Mohanraj Amarnath — Python Fullstack
          Developer
        </p>

        <div className="flex gap-3">
          {SOCIALS.map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              aria-label={label}
              className={`w-9 h-9 rounded-full flex items-center justify-center border transition
                ${dark ? "border-white/15 hover:bg-white/10" : "border-black/15 hover:bg-black/10"}`}
            >
              <Icon size={15} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
