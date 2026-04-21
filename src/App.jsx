import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  FaInstagram,
  FaFacebook,
  FaGithub,
  FaLinkedin,
  FaWhatsapp,
  FaGoogle,
} from "react-icons/fa";

import profile from "./assets/my profile.png";
// import skills from "./assets/skills.png";
import skills from "./assets/skills.jpg"
import educationImg from "./assets/education.jpg";
import experienceImg from "./assets/experience.jpg";
import qrImg from "./assets/qr.png";
import imsImg from "./assets/tesdb.png";

import {
  SiReact,
  SiJavascript,
  SiTailwindcss,
  SiHtml5,
  SiPython,
  SiDjango,
  SiFastapi,
  SiMysql,
  SiPostgresql,
  SiGit,
  SiGithub,
  SiVercel,
  SiNetlify,
  SiRender,
  SiLinux,
} from "react-icons/si";

/* ================= APP ================= */
export default function App() {
  const [dark, setDark] = useState(true);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  return (
    <div className={dark ? "bg-black text-white" : "bg-white text-black"}>
      <Navbar dark={dark} setDark={setDark} />
      <Hero />
      <Education />
      <Skills />
      <Projects />
      <Experience />
      <Footer />
    </div>
  );
}

/* ================= NAVBAR ================= */
function Navbar({ dark, setDark }) {
  return (
    <div className="sticky top-0 z-50 flex justify-between items-center px-6 py-4 bg-gray-900/90 backdrop-blur-md border-b border-blue-500/20">
      <h1 className="text-blue-400 font-bold text-xl">My Profile</h1>

      <div className="flex gap-6 items-center text-sm text-gray-300">
        <a href="#education">Education</a>
        <a href="#skills">Skills</a>
        <a href="#projects">Projects</a>
        <a href="#experience">Experience</a>

        <button
          onClick={() => setDark(!dark)}
          className="px-3 py-1 border border-blue-500 rounded"
        >
          {dark ? "🌙 Dark" : "☀️ Light"}
        </button>
      </div>
    </div>
  );
}

/* ================= HERO ================= */
function Hero() {
  return (
    <section className="min-h-screen flex items-center px-6 py-20">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center w-full">

        <div className="flex justify-center">
          <motion.img
            src={profile}
            className="w-72 h-72 rounded-full border-4 border-blue-500 shadow-xl"
            animate={{ y: [0, -10, 0] }}
            transition={{ repeat: Infinity, duration: 3 }}
          />
        </div>

        <motion.div className="bg-white/10 backdrop-blur-xl border border-blue-500/20 rounded-2xl p-8">
          <h1 className="text-4xl font-bold text-blue-400">
            Mohanraj Amarnath
          </h1>
          <p className="text-gray-300 mt-2">Python Fullstack Developer</p>

          <div className="mt-4 text-sm text-gray-400 space-y-1">
            <p>📞 9344983750</p>
            <p>📧 mohanraja23032003@gmail.com</p>
            <p>📍 Chennai, India</p>
          </div>

          <div className="flex gap-4 mt-6">
            <button className="px-5 py-2 bg-blue-500 rounded-lg">
              Hire Me
            </button>
            <button className="px-5 py-2 border border-blue-500 rounded-lg">
              Download CV
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ================= EDUCATION ================= */
function Education() {
  return (
    <section id="education" className="py-20 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">

        {/* LEFT CONTENT */}
        <div className="bg-white/10 border border-blue-500/20 p-6 rounded-2xl">

          <h2 className="text-3xl text-blue-400 font-bold mb-6">
            Education
          </h2>

          <div className="space-y-6 text-sm text-gray-300">

            {/* DEGREE */}
            <div>
              <h3 className="text-white font-semibold text-lg">
                🎓 C.Abdhul Hakeem College Mealvisharam
              </h3>
              <p className="text-gray-400">Bachelor Degree</p>
              <p>2020 - 2023 | 72.73%</p>
            </div>

            {/* HSC */}
            <div>
              <h3 className="text-white font-semibold text-lg">
                🏫 Arignar Anna Govt Higher Secondary School Dhamaraipakkam
              </h3>
              <p className="text-gray-400">Higher Secondary Certificate (HSC)</p>
              <p>87%</p>
            </div>

            {/* SSLC */}
            <div>
              <h3 className="text-white font-semibold text-lg">
                🏫 Arignar Anna Govt Higher Secondary School Dhamaraipakkam
              </h3>
              <p className="text-gray-400">SSLC (10th Standard)</p>
              <p>68%</p>
            </div>

          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="flex justify-center">
          <img
            src={educationImg}
            className="w-72 h-72 rounded-full border-4 border-blue-500 shadow-lg"
          />
        </div>

      </div>
    </section>
  );
}
/* ================= SKILLS ================= */
function Skills() {
  const skillData = {
    Frontend: [
      { name: "React", icon: <SiReact color="#61DBFB" /> },
      { name: "JavaScript", icon: <SiJavascript color="#F7DF1E" /> },
      { name: "Tailwind", icon: <SiTailwindcss color="#38BDF8" /> },
      { name: "HTML", icon: <SiHtml5 color="#E34F26" /> },
    ],

    Backend: [
      { name: "Python", icon: <SiPython color="#3776AB" /> },
      { name: "Django", icon: <SiDjango color="#092E20" /> },
      { name: "FastAPI", icon: <SiFastapi color="#009688" /> },
    ],

    Database: [
      { name: "MySQL", icon: <SiMysql color="#4479A1" /> },
      { name: "PostgreSQL", icon: <SiPostgresql color="#336791" /> },
    ],

    Tools: [
      { name: "Git", icon: <SiGit color="#F05032" /> },
      { name: "GitHub", icon: <SiGithub color="#fff" /> },
      { name: "Linux", icon: <SiLinux color="#FCC624" /> },
    ],

    Deployment: [
      { name: "Vercel", icon: <SiVercel color="white" /> },
      { name: "Netlify", icon: <SiNetlify color="#00C7B7" /> },
      { name: "Render", icon: <SiRender color="#46E3B7" /> },
    ],
  };

  return (
    <section id="skills" className="py-20 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">

        <div className="flex justify-center">
          <img
            src={skills}
            className="w-72 h-72 rounded-full border border-blue-500 object-cover"
          />
        </div>

        <div className="bg-white/10 border border-blue-500/20 p-6 rounded-2xl">
          <h2 className="text-3xl text-blue-400 font-bold mb-6">Skills</h2>

          {Object.entries(skillData).map(([cat, items]) => (
            <div key={cat} className="mb-5">
              <h3 className="text-gray-300 mb-3">{cat}</h3>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {items.map((s, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-3 p-3 bg-white/10 border border-blue-500/20 rounded-xl"
                  >
                    <span>{s.icon}</span>
                    <span className="text-sm">{s.name}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

function Projects() {
  const projects = [
    {
      title: "QR Code Generator",
      type: "Frontend Project",
      description:
        "A modern QR Code Generator built using React.js. It allows users to generate QR codes from text or URLs with instant preview and download option.",
      tech: ["React", "JavaScript", "CSS"],
      image: qrImg,
      github: "https://github.com/mohanraj23032003/QR-Generator.git",
      live: "https://qr-generator-theta-lilac.vercel.app/",
    },
    {
      title: "Institution Management System",
      type: "Full Stack Project",
      description:
        "A full-stack system built using Django and PostgreSQL to manage students, staff, attendance, and academic records with role-based access.",
      tech: ["HTML", "CSS", "JavaScript", "Python", "Django", "PostgreSQL"],
      image: imsImg,
      github: "https://github.com/AppGitUsers/tesdb_register.git",
      live: "https://sts.tesdbacademy.com/",
    },
  ];

  return (
    <section id="projects" className="py-20 px-6">
      <div className="max-w-6xl mx-auto">

        <h2 className="text-3xl text-blue-400 font-bold text-center mb-12">
          Projects
        </h2>

        <div className="space-y-14">

          {projects.map((project, i) => (
            <div
              key={i}
              className={`grid md:grid-cols-2 gap-10 items-center ${
                i % 2 !== 0 ? "md:grid-flow-dense" : ""
              }`}
            >

              {/* LEFT CONTENT */}
              <div className="bg-white/10 border border-blue-500/20 rounded-2xl p-6 backdrop-blur-xl">

                <h3 className="text-2xl font-bold text-white">
                  {project.title}
                </h3>

                <p className="text-blue-400 text-sm mt-1">
                  {project.type}
                </p>

                <p className="text-gray-300 mt-4 text-sm leading-relaxed">
                  {project.description}
                </p>

                {/* TECH */}
                <div className="flex flex-wrap gap-2 mt-4">
                  {project.tech.map((t, index) => (
                    <span
                      key={index}
                      className="text-xs px-3 py-1 bg-blue-500/20 border border-blue-500/30 rounded-full text-blue-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* BUTTONS */}
                <div className="flex gap-3 mt-6">

                  <a
                    href={project.github}
                    target="_blank"
                    className="px-4 py-2 bg-gray-800 rounded text-sm hover:bg-gray-700"
                  >
                    GitHub
                  </a>

                  <a
                    href={project.live}
                    target="_blank"
                    className="px-4 py-2 bg-blue-500 rounded text-sm hover:bg-blue-600"
                  >
                    Live Demo
                  </a>

                </div>

              </div>

              {/* RIGHT IMAGE */}
              <div className="flex justify-center">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-72 h-72 rounded-full border-4 border-blue-500 shadow-lg hover:scale-105 transition"
                />
              </div>

            </div>
          ))}

        </div>
      </div>
    </section>
  );
}

/* ================= EXPERIENCE ================= */
function Experience() {
  return (
    <section id="experience" className="py-20 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">

        <div className="flex justify-center">
          <img
            src={experienceImg}
            className="w-72 h-72 rounded-full border border-blue-500 object-cover"
          />
        </div>

        <div className="bg-white/10 border border-blue-500/20 p-6 rounded-2xl">
          <h2 className="text-3xl text-blue-400 font-bold mb-4">
            Experience
          </h2>

          <h3 className="text-xl font-semibold">Python Developer</h3>
          <p className="text-blue-400 text-sm">Appsocore Solution (2 Years)</p>

          <div className="text-sm text-gray-300 mt-4 space-y-2">
            <p>1. Python Full Stack Developer</p>
            <p>2. Django backend development</p>
            <p>3. React frontend apps</p>
            <p>4. PostgreSQL database design</p>
            <p>5. REST API development</p>
            <p>6. Institution Management System project</p>
            <p>7. Attendance system development</p>
            <p>8. Dashboard creation</p>
            <p>9. Scalable application design</p>
          </div>
        </div>

      </div>
    </section>
  );
}

/* ================= FOOTER (SMALL + STICKY STYLE) ================= */
function Footer() {
  return (
    <footer className="py-6 border-t border-blue-500/20 bg-gray-900">

      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">

        {/* LEFT - NAME */}
        <div className="text-sm text-gray-400 text-center md:text-left">
          © {new Date().getFullYear()} Mohanraj Amarnath | Python Fullstack Developer
        </div>

        {/* RIGHT - SOCIAL LINKS */}
        <div className="flex gap-4 text-lg">

          <a href="https://www.instagram.com/gang___star__mohan/?hl=en" target="_blank" className="hover:text-pink-500">
            <FaInstagram />
          </a>

          <a href="https://www.facebook.com/mohanmani.mohanmani.5243" target="_blank" className="hover:text-blue-500">
            <FaFacebook />
          </a>

          <a href="https://github.com/mohanraj23032003" target="_blank" className="hover:text-white">
            <FaGithub />
          </a>

          <a href="https://www.linkedin.com/in/mohanraj-a-54b45b268/" target="_blank" className="hover:text-blue-400">
            <FaLinkedin />
          </a>

          <a href="https://wa.me/9344983750" target="_blank" className="hover:text-green-400">
            <FaWhatsapp />
          </a>

          <a href="mailto:mohanraja23032003@gmail.com" className="hover:text-red-400">
            <FaGoogle />
          </a>

        </div>

      </div>
    </footer>
  );
}