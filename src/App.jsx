import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import {
  Github,
  Linkedin,
  Twitter,
  Mail,
  ExternalLink,
  Download,
  Menu,
  X,
  Award,
  Link as LinkIcon,
} from "lucide-react";

// --- DATA ---
const DATA = {
  name: "Nafreen Anjum",
  title: "Frontend Developer",
  intro:
    "I am a passionate and dedicated Frontend Developer specializing in creating dynamic, accessible, and high-performance web applications. With a strong foundation in React, JavaScript, and modern web technologies, I love transforming complex ideas into elegant, user-friendly interfaces. My focus is on building seamless digital experiences that are not only visually appealing but also fast and scalable.",
  location: "New Delhi, India",
  email: "nafreenanjum23@gmail.com",
  phone: "+91 9971025340",
  photo: import.meta.env.BASE_URL + "profile photo.jpg",
  resume:
    "https://drive.google.com/file/d/1oq8nxIXIAO5rAEVNXlwLFva7wtWyyifa/view?usp=sharing",
  socials: {
    github: "https://github.com/nafreenanjum",
    linkedin: "https://www.linkedin.com/in/nafreen-anjum-7b293b25a/",
    twitter: "https://twitter.com/",
    leetcode: "https://leetcode.com/u/nafreenanjum/",
  },
  skills: [
    "React.js",
    "JavaScript",
    "HTML",
    "CSS",
    "Bootstrap",
    "Tailwind CSS",
    "Git & GitHub",
    "Node.js",
    "Express.js",
    "MongoDB",
    "SQL",
  ],
};

const PROJECTS = [
  {
    name: "Shopper — MERN E-commerce",
    brief:
      "Full-stack store with authentication, an admin dashboard, product CRUD, Stripe payments, and a Gemini AI chatbot.",
    live: "https://github.com/nafreenanjum/fullstackproject1/tree/main",
    repo: "https://github.com/nafreenanjum/fullstackproject1/tree/main",
    tags: ["MERN", "Stripe", "Context API", "React Router"],
  },
  {
    name: "MEDI-CARE — Healthcare Platform",
    brief:
      "A platform for appointments, virtual consultations, and an AI assistant to guide patients and doctors.",
    live: "https://medicare-frontend-3jvp.onrender.com/",
    repo: "https://github.com/nafreenanjum/medi_care_frontend",
    tags: ["React", "Node", "Express", "MongoDB", "Gemini AI"],
  },
];

const EXPERIENCE = [
  
  {
    role: "Social Media and Technical Coordinator",
    company: "Kalakriti, NIET",
    duration: "Nov 2022-June 2026",
    description: "Managed the Instagram account for a 28-member society, analyzing performance to enhance visibility. Implemented a data-driven content strategy that resulted in a significant increase in user engagement, a 400% increase in average likes and a 70% increase in average comments."
  },
  {
    role: "Web Developer Intern",
    company: "PRASUNET COMPANY",
    duration: "June 2024 - Present",
    description: "Contributed to the development of interactive web applications using modern web technologies. Designed and implemented a fully responsive landing page, ensuring cross-browser compatibility and mobile optimization. Gained hands-on experience in front-end development, improving skills in HTML, CSS, and JavaScript."
  },
  {
  role: "Open Source Contributor",
  company: "GirlScript Summer of Code",
  duration: "May 2023 - Aug 2023",
  description: "Contributed to multiple open-source projects, fixed bugs, added features, and collaborated with developers. Gained strong experience in Git, GitHub, and teamwork."
}

];



const CERTS = [
  {
    name: "The Complete Web Development Bootcamp (2023)",
    link: "https://drive.google.com/file/d/1Ei7EcLRWySvOtK-WO1defY-BEu4KTVMb/view?usp=sharing",
  },
  {
    name: "Java Programming — Coursera",
    link: "https://drive.google.com/file/d/1_1psKQzLtRkn85wRncNZoCErUiVH8oK9/view?usp=sharing",
  },
  {
    name: "Reseach Paper Publication",
    link: "https://drive.google.com/file/d/1UxvEl69bgqMXXkIxG-n0JjFLcqwRQV8f/view?usp=sharing",
  }

];

const nav = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  
  { id: "resume", label: "Resume" },
  { id: "contact", label: "Contact" },
];

// --- Animation Variants ---
const sectionVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: "easeOut",
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.5,
      ease: "easeOut",
    },
  },
};

const staggerVariants = {
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const mobileNavVariants = {
  open: { x: 0 },
  closed: { x: "100%" },
};

// Custom Hook for typing effect
const useTypingEffect = (text, speed = 50) => {
  const [displayedText, setDisplayedText] = useState("");
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (index < text.length) {
      const timeoutId = setTimeout(() => {
        setDisplayedText((prev) => prev + text.charAt(index));
        setIndex((prev) => prev + 1);
      }, speed);
      return () => clearTimeout(timeoutId);
    }
  }, [text, index, speed]);

  return displayedText;
};

export default function App() {
  const [open, setOpen] = useState(false);
  const typingText = useTypingEffect(DATA.title, 60);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <div className="min-h-screen selection:bg-fuchsia-500/30 selection:text-white bg-zinc-950 text-white font-inter relative overflow-hidden">
      {/* Background Gradient Animation */}
      <div className="absolute inset-0 z-0 bg-gradient-to-br from-zinc-950 via-gray-900 to-indigo-950 opacity-60 animate-gradient-shift"></div>
      
      {/* Floating Particles */}
      <div className="absolute inset-0 z-10">
        <div className="absolute w-8 h-8 rounded-full bg-fuchsia-500 blur-xl opacity-40 animate-particle-1"></div>
        <div className="absolute w-12 h-12 rounded-full bg-blue-500 blur-xl opacity-30 animate-particle-2"></div>
        <div className="absolute w-10 h-10 rounded-full bg-fuchsia-500 blur-xl opacity-50 animate-particle-3"></div>
      </div>

      {/* Interactive Cursor Glow */}
      <div
        className="fixed w-48 h-48 rounded-full bg-blue-500 blur-[100px] opacity-20 transition-all duration-300 pointer-events-none z-[99]"
        style={{
          transform: `translate(${mousePosition.x - 96}px, ${mousePosition.y - 96}px)`,
        }}
      ></div>

      {/* Navbar with subtle backdrop blur */}
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-white/5 border-b border-zinc-800">
        <div className="section flex items-center justify-between py-3">
          <a href="#home" className="font-semibold tracking-tight text-xl text-fuchsia-400 transition-colors hover:text-white">
            NAFREEN<span className="text-zinc-400">.</span>
          </a>
          {/* Desktop navigation */}
          <nav className="hidden md:flex items-center gap-6 text-sm text-zinc-300">
            {nav.map((n) => (
              <a
                key={n.id}
                href={`#${n.id}`}
                className="hover:text-fuchsia-400 transition-colors"
              >
                {n.label}
              </a>
            ))}
          </nav>
          {/* Mobile menu button */}
          <motion.button
            className="md:hidden p-2 rounded-lg hover:bg-zinc-800 transition"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            whileTap={{ scale: 0.9 }}
          >
            <Menu size={22} />
          </motion.button>
        </div>
      </header>

      {/* Mobile Menu (full-screen overlay) */}
      <AnimatePresence>
        {open && (
          <motion.nav
            initial="closed"
            animate="open"
            exit="closed"
            variants={mobileNavVariants}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="fixed inset-0 z-[100] bg-zinc-950 flex flex-col items-center justify-center space-y-8 text-2xl"
          >
            <button
              className="absolute top-6 right-6 p-2"
              onClick={() => setOpen(false)}
              aria-label="Close menu"
            >
              <X size={32} />
            </button>
            {nav.map((n) => (
              <a
                key={n.id}
                href={`#${n.id}`}
                onClick={() => setOpen(false)}
                className="text-zinc-300 hover:text-white transition-colors"
              >
                {n.label}
              </a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <motion.section
        id="home"
        className="section pt-20 pb-12 relative z-10"
        initial="hidden"
        animate="visible"
        variants={sectionVariants}
      >
        <div className="grid md:grid-cols-2 gap-10 items-center">
          {/* Left column with animated text */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-400 to-blue-400 animate-text-glow">
              {DATA.name}
            </h1>
            <p className="mt-2 text-xl text-fuchsia-400 font-semibold">{typingText}</p>
            <p className="mt-5 text-zinc-300 max-w-xl leading-relaxed">{DATA.intro}</p>
            <motion.div
              className="mt-6 flex flex-wrap gap-3"
              initial="hidden"
              animate="visible"
              variants={staggerVariants}
            >
              <motion.a 
                href={DATA.socials.github} 
                target="_blank" 
                className="button-link" 
                variants={cardVariants}
                whileHover={{ scale: 1.1, boxShadow: "0 0 15px rgba(232, 121, 249, 0.4)" }}
              >
                GitHub
              </motion.a>
              <motion.a 
                href={DATA.socials.linkedin} 
                target="_blank" 
                className="button-link" 
                variants={cardVariants}
                whileHover={{ scale: 1.1, boxShadow: "0 0 15px rgba(232, 121, 249, 0.4)" }}
              >
                LinkedIn
              </motion.a>
              <motion.a 
                href={DATA.socials.leetcode} 
                target="_blank" 
                className="button-link" 
                variants={cardVariants}
                whileHover={{ scale: 1.1, boxShadow: "0 0 15px rgba(232, 121, 249, 0.4)" }}
              >
                LeetCode
              </motion.a>
            </motion.div>
            <div className="mt-8 flex gap-3">
              <motion.a
                href="#projects"
                className="neon-button"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                View Projects
              </motion.a>
              <motion.a
                href="#contact"
                className="neon-button-outline"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Contact
              </motion.a>
            </div>
          </motion.div>
          {/* Right column with photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="justify-self-center relative"
          >
            <img
              src={DATA.photo}
              alt="Nafreen Anjum"
              className="w-56 h-56 sm:w-80 sm:h-80 object-cover rounded-full border-4 border-fuchsia-500 shadow-xl shadow-fuchsia-500/20 z-20 relative"
            />
             <div className="absolute inset-0 w-full h-full rounded-full glow-animation"></div>
          </motion.div>
        </div>
      </motion.section>

      {/* About Section */}
      <motion.section
        id="about"
        className="section py-14 relative z-10"
        initial="hidden"
        whileInView="visible"
        variants={sectionVariants}
        viewport={{ once: true, amount: 0.2 }}
      >
        <motion.div
          className="glass-card p-6 md:p-10"
          variants={cardVariants}
        >
          <h2 className="text-2xl font-semibold mb-4 text-fuchsia-400 animate-text-glow">About Me</h2>
        <p className="text-zinc-300 leading-relaxed w-full text-justify">
  As a Frontend Developer, my passion lies in crafting seamless,
  accessible, and delightful user experiences. I thrive on bringing
  designs to life with clean, efficient code and a deep understanding of
  modern web technologies. I am constantly learning and adapting to
  new tools to build applications that are not only performant but also
  joyful to interact with.
</p>

          {/* Skills Section */}


        </motion.div>
      </motion.section>
      <motion.section
  id="skills"
  className="section py-14 relative z-10"
  initial="hidden"
  whileInView="visible"
  variants={sectionVariants}
  viewport={{ once: true, amount: 0.2 }}
>
  <h2 className="text-2xl font-semibold mb-8 text-fuchsia-400 animate-text-glow text-center">
    Skills
  </h2>

  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-8 place-items-center">
    {[
      { name: "JavaScript", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
      { name: "React.js", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
      { name: "HTML", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
      { name: "CSS", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
      { name: "Bootstrap", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg" },
      { name: "TailwindCSS", logo: "/tailwindcss-mark.d52e9897.svg" },

      { name: "Git", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" },
      { name: "Node.js", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" },
      { name: "Express.js", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg" },
      { name: "MongoDB", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" },
      { name: "SQL", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" },
    ].map((skill, i) => (
      <motion.div
        key={i}
        className="flex flex-col items-center gap-2 glass-card p-4 rounded-xl"
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 4, repeat: Infinity, delay: i * 0.2 }}
      >
        <img src={skill.logo} alt={skill.name} className="w-14 h-14" />
        <p className="text-gray-300 text-sm">{skill.name}</p>
      </motion.div>
    ))}
  </div>
</motion.section>

      {/* Experience Section */}
      <motion.section
        id="experience"
        className="section py-14 relative z-10"
        initial="hidden"
        whileInView="visible"
        variants={sectionVariants}
        viewport={{ once: true, amount: 0.2 }}
      >
        <h2 className="text-2xl font-semibold mb-6 text-fuchsia-400 animate-text-glow">Experience</h2>
        <motion.div
          className="grid gap-6"
          variants={staggerVariants}
        >
          {EXPERIENCE.map((exp, index) => (
            <motion.div
              key={index}
              className="card p-5 rounded-xl bg-white/5 border border-zinc-800 backdrop-blur-xl transition-all hover:bg-white/10 hover:border-fuchsia-500/50"
              variants={cardVariants}
              whileHover={{ y: -5, scale: 1.02 }}
            >
              <div className="flex justify-between items-start">
                <h3 className="font-medium text-lg text-fuchsia-300">{exp.role} at {exp.company}</h3>
                <span className="text-sm text-zinc-400">{exp.duration}</span>
              </div>
              <p className="text-sm text-zinc-300 mt-2">{exp.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </motion.section>

      {/* Projects Section */}
      <motion.section
        id="projects"
        className="section py-14 relative z-10"
        initial="hidden"
        whileInView="visible"
        variants={sectionVariants}
        viewport={{ once: true, amount: 0.2 }}
      >
        <h2 className="text-2xl font-semibold mb-6 text-fuchsia-400 animate-text-glow">Projects</h2>
        <motion.div
          className="grid sm:grid-cols-2 gap-6"
          variants={staggerVariants}
        >
          {PROJECTS.map((p) => (
            <motion.div
              key={p.name}
              className="glass-card p-5"
              variants={cardVariants}
              whileHover={{ y: -5, scale: 1.02, boxShadow: "0 10px 20px rgba(0,0,0,0.2)" }}
            >
              <h3 className="font-medium text-lg text-fuchsia-300">{p.name}</h3>
              <p className="text-sm text-zinc-300 mt-2">{p.brief}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <motion.span 
                    key={t} 
                    className="badge glass-badge"
                    whileHover={{ scale: 1.1 }}
                  >
                    {t}
                  </motion.span>
                ))}
              </div>
              <div className="mt-4 flex gap-4 items-center">
                <motion.a 
                  className="link text-zinc-400 hover:text-fuchsia-300 transition-colors" 
                  href={p.live} 
                  target="_blank"
                  whileHover={{ scale: 1.05 }}
                >
                  <ExternalLink size={16} /> Live
                </motion.a>
                <motion.a 
                  className="link text-zinc-400 hover:text-fuchsia-300 transition-colors" 
                  href={p.repo} 
                  target="_blank"
                  whileHover={{ scale: 1.05 }}
                >
                  <Github size={16} /> Code
                </motion.a>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </motion.section>

      {/* Certifications Section */}
      <motion.section
        id="certs"
        className="section py-14 relative z-10"
        initial="hidden"
        whileInView="visible"
        variants={sectionVariants}
        viewport={{ once: true, amount: 0.2 }}
      >
        <h2 className="text-2xl font-semibold mb-6 text-fuchsia-400 animate-text-glow">
          Certifications & Achievements
        </h2>
        <motion.div
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={staggerVariants}
        >
          {CERTS.map((c) => (
            <motion.div
              key={c.name}
              className="glass-card p-5"
              variants={cardVariants}
              whileHover={{ y: -3, scale: 1.01 }}
            >
              <div className="flex items-center gap-2">
                <Award size={20} className="text-fuchsia-300" />
                <span className="font-medium text-fuchsia-300">{c.name}</span>
              </div>
              <motion.a 
                className="link mt-3 text-zinc-400 hover:text-fuchsia-300 transition-colors" 
                href={c.link} 
                target="_blank"
                whileHover={{ scale: 1.05 }}
              >
                <LinkIcon size={16} /> View
              </motion.a>
            </motion.div>
          ))}
        </motion.div>
      </motion.section>
      
      {/* Resume Section with Glow Effect */}
      <motion.section
        id="resume"
        className="section py-14 relative z-10"
        initial="hidden"
        whileInView="visible"
        variants={sectionVariants}
        viewport={{ once: true, amount: 0.2 }}
      >
        <motion.div
          className="glass-card p-6 flex flex-col sm:flex-row items-center justify-between gap-4"
          variants={cardVariants}
        >
          <div>
            <h2 className="text-2xl font-semibold text-fuchsia-400 animate-text-glow">Resume</h2>
            <p className="text-zinc-300 text-sm mt-1">
              Download my latest resume with skills, projects, and achievements.
            </p>
          </div>
          <motion.a
            href={DATA.resume}
            target="_blank"
            className="neon-button"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Download size={18} /> Download
          </motion.a>
        </motion.div>
      </motion.section>

      {/* Contact Section */}
      <motion.section
        id="contact"
        className="section py-14 relative z-10"
        initial="hidden"
        whileInView="visible"
        variants={sectionVariants}
        viewport={{ once: true, amount: 0.2 }}
      >
        <h2 className="text-2xl font-semibold mb-6 text-fuchsia-400 animate-text-glow">Contact</h2>
        <motion.div
          className="glass-card p-6"
          variants={cardVariants}
        >
          <p className="text-zinc-300 leading-relaxed">
            Want to collaborate on a project or have an opportunity? I’m open to
            internships and new challenges. Feel free to reach out to me!
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <motion.a 
              className="link text-zinc-400 hover:text-fuchsia-300 transition-colors" 
              href={`mailto:${DATA.email}`}
              whileHover={{ scale: 1.1 }}
            >
              <Mail size={18} /> Email
            </motion.a>
            <motion.a 
              className="link text-zinc-400 hover:text-fuchsia-300 transition-colors" 
              href={DATA.socials.linkedin} 
              target="_blank"
              whileHover={{ scale: 1.1 }}
            >
              <Linkedin size={18} /> LinkedIn
            </motion.a>
            <motion.a 
              className="link text-zinc-400 hover:text-fuchsia-300 transition-colors" 
              href={DATA.socials.github} 
              target="_blank"
              whileHover={{ scale: 1.1 }}
            >
              <Github size={18} /> GitHub
            </motion.a>
            <motion.a 
              className="link text-zinc-400 hover:text-fuchsia-300 transition-colors" 
              href={DATA.socials.twitter} 
              target="_blank"
              whileHover={{ scale: 1.1 }}
            >
              <Twitter size={18} /> Twitter
            </motion.a>
          </div>
        </motion.div>
      </motion.section>

      {/* Footer is intentionally removed per user request */}

      <style>
        {`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');
        
        body {
          margin: 0;
          padding: 0;
          background: #0d0c1d; /* Fallback for browsers without animation support */
          overflow-x: hidden;
        }

        .section {
          max-width: 72rem;
          margin-left: auto;
          margin-right: auto;
          padding-left: 1.5rem;
          padding-right: 1.5rem;
        }

        .badge {
          display: inline-flex;
          align-items: center;
          border-radius: 9999px;
          padding: 0.25rem 0.75rem;
          font-size: 0.75rem;
          font-weight: 500;
          color: #d4d4d8;
          background-color: #27272a;
          border: 1px solid #3f3f46;
          transition: background-color 0.3s, border-color 0.3s;
        }
        
        .glass-card {
            border-radius: 1.5rem;
            background: rgba(4, 5, 23, 0.5); /* Semi-transparent dark background */
            border: 1px solid rgba(63, 63, 70, 0.4); /* Subtle border for definition */
            backdrop-filter: blur(10px);
            -webkit-backdrop-filter: blur(10px);
            box-shadow: 0 4px 30px rgba(0, 0, 0, 0.1);
            transition: all 0.3s ease-in-out;
        }
        .glass-card:hover {
            border-color: #e879f9;
            box-shadow: 0 0 20px rgba(232, 121, 249, 0.5), 0 0 10px rgba(59, 130, 246, 0.5);
        }

        .glass-badge {
            background-color: rgba(30, 41, 59, 0.5);
            border-color: rgba(63, 63, 70, 0.4);
            backdrop-filter: blur(5px);
            -webkit-backdrop-filter: blur(5px);
            transition: all 0.3s ease;
        }
        .glass-badge:hover {
            background-color: #e879f9;
            color: #1f2937;
            border-color: #e879f9;
            box-shadow: 0 0 10px #e879f9;
        }

        .neon-button {
            display: inline-flex;
            align-items: center;
            gap: 0.5rem;
            padding: 0.5rem 1.5rem;
            border-radius: 0.75rem;
            font-weight: 500;
            background-color: #e879f9;
            color: #1f2937;
            box-shadow: 0 0 10px #e879f9, 0 0 20px #e879f9;
            transition: all 0.3s ease-in-out;
        }
        .neon-button:hover {
            transform: scale(1.05);
            background-color: #d845ff;
            box-shadow: 0 0 15px #e879f9, 0 0 25px #e879f9, 0 0 35px #e879f9;
        }
        .neon-button-outline {
            display: inline-flex;
            align-items: center;
            gap: 0.5rem;
            padding: 0.5rem 1.5rem;
            border-radius: 0.75rem;
            font-weight: 500;
            background: transparent;
            color: #3b82f6;
            border: 2px solid #3b82f6;
            box-shadow: 0 0 10px rgba(59, 130, 246, 0.6);
            transition: all 0.3s ease-in-out;
        }
        .neon-button-outline:hover {
            transform: scale(1.05);
            color: #e879f9;
            border-color: #e879f9;
            box-shadow: 0 0 15px #e879f9;
        }

        .button-link {
            display: inline-flex;
            align-items: center;
            border-radius: 9999px;
            padding: 0.25rem 0.75rem;
            font-size: 0.75rem;
            font-weight: 500;
            color: #d4d4d8;
            background-color: #27272a;
            border: 1px solid #3f3f46;
            transition: background-color 0.3s, border-color 0.3s;
        }

        .link {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
        }

        /* Keyframes for animations */
        @keyframes gradient-shift {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .animate-gradient-shift {
          animation: gradient-shift 15s ease infinite;
          background-size: 400% 400%;
        }

        @keyframes text-glow {
          0%, 100% { text-shadow: 0 0 5px #e879f9, 0 0 10px #3b82f6; }
          50% { text-shadow: 0 0 10px #e879f9, 0 0 20px #3b82f6; }
        }

        @keyframes particle-movement-1 {
            0% { transform: translate(10vw, 80vh); opacity: 0.5; }
            33% { transform: translate(50vw, 10vh); opacity: 0.3; }
            66% { transform: translate(80vw, 60vh); opacity: 0.6; }
            100% { transform: translate(10vw, 80vh); opacity: 0.5; }
        }
        .animate-particle-1 { animation: particle-movement-1 20s ease-in-out infinite; }
        
        @keyframes particle-movement-2 {
            0% { transform: translate(90vw, 20vh); opacity: 0.4; }
            40% { transform: translate(20vw, 90vh); opacity: 0.6; }
            80% { transform: translate(70vw, 40vh); opacity: 0.3; }
            100% { transform: translate(90vw, 20vh); opacity: 0.4; }
        }
        .animate-particle-2 { animation: particle-movement-2 25s linear infinite; }

        @keyframes particle-movement-3 {
            0% { transform: translate(30vw, 50vh); opacity: 0.3; }
            50% { transform: translate(60vw, 10vh); opacity: 0.5; }
            100% { transform: translate(30vw, 50vh); opacity: 0.3; }
        }
        .animate-particle-3 { animation: particle-movement-3 18s ease-in-out infinite; }

        @keyframes glow-pulse {
            0% { box-shadow: 0 0 10px rgba(232, 121, 249, 0.4); }
            50% { box-shadow: 0 0 20px rgba(232, 121, 249, 0.6); }
            100% { box-shadow: 0 0 10px rgba(232, 121, 249, 0.4); }
        }
        .glow-animation {
            animation: glow-pulse 3s ease-in-out infinite;
        }

        `}
      </style>
    </div>
  );
}

