import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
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
import logo from "./assets/logo.png"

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
      <CursorGlow /> 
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
    const [scroll, setScroll] = useState(false);
      useEffect(() => {
        window.addEventListener("scroll", () => {
          setScroll(window.scrollY > 50);
        });
      }, []);
  return (
    <div className={`sticky top-0 z-50 flex justify-between items-center px-6 py-4 backdrop-blur-md transition
      ${scroll ? "bg-gray-900 shadow-lg" : "bg-transparent"}`}>
        <img
          src={logo}   // 👉 you can change to logo.png later
          alt="logo"
          className="w-10 h-10 rounded-full border border-blue-500"
        />

      <div className="flex gap-6 items-center text-sm text-gray-300">
        <a href="#about">About Me</a>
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

// import { motion } from "framer-motion";

function CursorGlow() {
  const [pos, setPos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const move = (e) => setPos({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <motion.div
      className="pointer-events-none fixed top-0 left-0 z-50"
      animate={{
        x: pos.x - 150,
        y: pos.y - 150,
      }}
      transition={{ type: "spring", stiffness: 100, damping: 20 }}
    >
      <div className="w-[300px] h-[300px] bg-blue-500 opacity-20 blur-[120px] rounded-full"></div>
    </motion.div>
  );
}

/* ================= HERO ================= */
function Hero() {
  return (
    <section id="about" className="min-h-screen flex items-center px-6 py-20">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center w-full">

        <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
          <div className="w-[500px] h-[500px] bg-blue-500 opacity-20 blur-[120px] rounded-full absolute top-10 left-10"></div>
          <div className="w-[400px] h-[400px] bg-purple-500 opacity-20 blur-[120px] rounded-full absolute bottom-10 right-10"></div>
        </div>

        <div className="flex justify-center">
          <motion.img
            src={profile}
            className="w-72 h-72 rounded-full border-4 border-blue-500 shadow-xl"
            animate={{ y: [0, -10, 0] }}
            transition={{ repeat: Infinity, duration: 3 }}
          />
        </div>

        <motion.div className="bg-white/10 backdrop-blur-xl border border-blue-500/20 rounded-2xl p-8">
          {/* <h1 className="text-4xl font-bold text-blue-400">
            Mohanraj Amarnath
          </h1>
          <p className="text-gray-300 mt-2">Python Fullstack Developer</p> */}
          <h1 className="text-5xl font-bold">
            Hi, I'm <span className="text-blue-400">Mohanraj</span>
          </h1>

          <TypeAnimation
            sequence={[
              "Python Fullstack Developer",
              2000,
              "React Developer",
              2000,
              "Django Developer",
              2000,
            ]}
            wrapper="span"
            speed={50}
            repeat={Infinity}
            className="text-gray-300 block mt-2"
          />

          <div className="mt-4 text-sm text-gray-400 space-y-1">
            <p>📞 ********50</p>
            <p>📧 **********@gmail.com</p>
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
        <motion.div
          className="bg-white/10 border border-blue-500/20 p-6 rounded-2xl backdrop-blur-xl"
          initial={{ opacity: 0, x: -80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl text-blue-400 font-bold mb-6">
            Education
          </h2>

          <div className="space-y-6 text-sm text-gray-300">

            {[
              {
                title: "🎓 C.Abdhul Hakeem College Mealvisharam",
                sub: "Bachelor Degree",
                info: "2020 - 2023 | 72.73%",
              },
              {
                title: "🏫 Arignar Anna Govt Higher Secondary School",
                sub: "Higher Secondary Certificate (HSC)",
                info: "87%",
              },
              {
                title: "🏫 Arignar Anna Govt Higher Secondary School",
                sub: "SSLC (10th Standard)",
                info: "68%",
              },
            ].map((edu, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.05 }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.2 }}
                className="p-4 rounded-xl bg-white/5 border border-blue-500/10 hover:shadow-blue-500/20 hover:shadow-lg transition"
              >
                <h3 className="text-white font-semibold text-lg">
                  {edu.title}
                </h3>
                <p className="text-gray-400">{edu.sub}</p>
                <p>{edu.info}</p>
              </motion.div>
            ))}

          </div>
        </motion.div>

        {/* RIGHT IMAGE */}
        <motion.div
          className="flex justify-center"
          initial={{ opacity: 0, x: 80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <motion.img
            src={educationImg}
            className="w-72 h-72 rounded-full border-4 border-blue-500 shadow-lg"
            animate={{ y: [0, -10, 0] }}
            transition={{ repeat: Infinity, duration: 3 }}
          />
        </motion.div>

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
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">

        {/* LEFT IMAGE */}
        <div className="flex justify-center">
          <motion.img
            src={skills}
            className="w-72 h-72 rounded-full border-4 border-blue-500 shadow-lg"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
          />
        </div>

        {/* RIGHT CONTENT */}
        <motion.div
          className="bg-white/10 border border-blue-500/20 p-6 rounded-2xl backdrop-blur-xl"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl text-blue-400 font-bold mb-6">
            Skills
          </h2>

          {Object.entries(skillData).map(([cat, items]) => (
            <div key={cat} className="mb-6">

              <h3 className="text-gray-300 mb-3 font-semibold">
                {cat}
              </h3>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">

                {items.map((s, i) => (
                  <motion.div
                    key={i}
                    whileHover={{ scale: 1.1 }}
                    className="flex items-center gap-3 p-3 bg-white/10 border border-blue-500/20 rounded-xl hover:shadow-blue-500/30 hover:shadow-lg transition"
                  >
                    <span className="text-xl">{s.icon}</span>
                    <span className="text-sm">{s.name}</span>
                  </motion.div>
                ))}

              </div>

            </div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}

function Projects() {
  const projects = [
    {
      title: "Institution Management System", // OLDEST
      year: "2023",
      type: "Full Stack Project",
      description:
        "A full-stack system built using Django and PostgreSQL to manage students, staff, attendance, and academic records.",
      tech: ["HTML", "CSS", "JavaScript", "Python", "Django", "PostgreSQL"],
      image: imsImg,
      // github: "https://github.com/AppGitUsers/tesdb_register.git",
      // live: "https://sts.tesdbacademy.com/",
    },
    {
      title: "QR Code Generator",
      year: "2024",
      type: "Frontend Project",
      description:
        "QR Code Generator using React. Users can generate and download QR codes instantly.",
      tech: ["React", "JavaScript", "CSS"],
      image: qrImg,
      github: "https://github.com/mohanraj23032003/QR-Generator.git",
      live: "https://qr-generator-theta-lilac.vercel.app/",
    },
  ];

  return (
    <section id="projects" className="py-16 px-6 bg-black">
      <div className="max-w-6xl mx-auto">

        <h2 className="text-3xl font-bold text-blue-400 text-center mb-10">
          Projects
        </h2>

        <div className="grid md:grid-cols-2 gap-8">

          {projects.map((project, i) => (
            <div
              key={i}
              className="bg-gray-900 border border-gray-700 rounded-xl p-5 hover:shadow-lg transition"
            >
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-48 object-cover rounded-lg mb-4"
              />

              <h3 className="text-xl font-bold text-white">
                {project.title}
              </h3>

              <p className="text-sm text-blue-400 mt-1">
                {project.type} • {project.year}
              </p>

              <p className="text-gray-300 text-sm mt-3">
                {project.description}
              </p>

              {/* TECH */}
              <div className="flex flex-wrap gap-2 mt-3">
                {project.tech.map((t, index) => (
                  <span
                    key={index}
                    className="text-xs bg-gray-800 px-2 py-1 rounded text-gray-300"
                  >
                    {t}
                  </span>
                ))}
              </div>

              {/* BUTTONS */}
              <div className="flex gap-3 mt-5">

                <a
                  href={project.github}
                  target="_blank"
                  className="px-3 py-1 border border-gray-500 rounded text-sm hover:bg-gray-800"
                >
                  GitHub
                </a>

                <a
                  href={project.live}
                  target="_blank"
                  className="px-3 py-1 bg-blue-500 rounded text-sm hover:bg-blue-600"
                >
                  Live
                </a>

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

        {/* IMAGE */}
        <motion.div
          className="flex justify-center"
          initial={{ opacity: 0, x: -80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <motion.img
            src={experienceImg}
            className="w-72 h-72 rounded-full border border-blue-500 object-cover shadow-lg"
            animate={{ y: [0, -10, 0] }}
            transition={{ repeat: Infinity, duration: 3 }}
          />
        </motion.div>

        {/* CONTENT */}
        <motion.div
          className="bg-white/10 border border-blue-500/20 p-6 rounded-2xl backdrop-blur-xl"
          initial={{ opacity: 0, x: 80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl text-blue-400 font-bold mb-4">
            Experience
          </h2>

          <h3 className="text-xl font-semibold">Python Developer</h3>
          <p className="text-blue-400 text-sm">Appsocore Solution (2 Years)</p>

          {/* STAGGER ANIMATION */}
          <div className="text-sm text-gray-300 mt-4 space-y-2">
            {[
              "Python Full Stack Developer",
              "Django backend development",
              "React frontend apps",
              "PostgreSQL database design",
              "REST API development",
              "Institution Management System project",
              "Attendance system development",
              "Dashboard creation",
              "Scalable application design",
            ].map((item, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                {i + 1}. {item}
              </motion.p>
            ))}
          </div>

        </motion.div>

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

          {/* <a href="https://www.instagram.com/gang___star__mohan/?hl=en" target="_blank" className="hover:text-pink-500">
            <FaInstagram />
          </a> */}
          <a href="#" className="hover:text-pink-500">
            <FaInstagram />
          </a>

          {/* <a href="https://www.facebook.com/mohanmani.mohanmani.5243" target="_blank" className="hover:text-blue-500">
            <FaFacebook />
          </a> */}
          <a href="#" className="hover:text-blue-500">
            <FaFacebook />
          </a>

          {/* <a href="https://github.com/mohanraj23032003" target="_blank" className="hover:text-white">
            <FaGithub />
          </a> */}
          <a href="#" className="hover:text-white">
            <FaGithub />
          </a>
{/* 
          <a href="https://www.linkedin.com/in/mohanraj-a-54b45b268/" target="_blank" className="hover:text-blue-400">
            <FaLinkedin />
          </a> */}
          <a href="#" className="hover:text-blue-400">
            <FaLinkedin />
          </a>
{/* 
          <a href="https://wa.me/9344983750" target="_blank" className="hover:text-green-400">
            <FaWhatsapp />
          </a> */}
          <a href="#" className="hover:text-green-400">
            <FaWhatsapp />
          </a>
{/* 
          <a href="mailto:mohanraja23032003@gmail.com" className="hover:text-red-400">
            <FaGoogle />
          </a> */}
          <a href="#" className="hover:text-red-400">
            <FaGoogle />
          </a>

        </div>

      </div>
    </footer>
  );
}