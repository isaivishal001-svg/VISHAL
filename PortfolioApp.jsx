import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

/**
 * Complete Modern Dark-Tech Portfolio Website
 * Built with React + Tailwind CSS + Framer Motion
 * 
 * Developer: ISAI VISHAL
 * Profile: Computer Science Engineering Student | Full-Stack & IoT Developer
 * Email: isaivishal001@gmail.com | Phone: +91-8919237472
 * GitHub: isaivishal001-svg | LinkedIn: Isai.Vishal
 */

// Skill Categories & Data from Resume
const SKILL_CATEGORIES = [
  {
    title: "Languages",
    skills: ["C++", "JavaScript", "C", "Python", "SQL"],
    color: "#06b6d4",
  },
  {
    title: "Frameworks & Web",
    skills: ["HTML and CSS", "Bootstrap", "NodeJS", "React"],
    color: "#3b82f6",
  },
  {
    title: "Tools & Platforms",
    skills: ["MySQL", "VS Code", "Git", "GitHub", "Stack Overflow"],
    color: "#a855f7",
  },
  {
    title: "Soft Skills",
    skills: ["Problem-Solving Skills", "Team Player", "Project Management", "Adaptability"],
    color: "#10b981",
  },
];

// Orbiting Skills for Hero Section
const ORBIT_SKILLS = [
  { name: "Python", color: "#38bdf8", glow: "rgba(56, 189, 248, 0.45)", position: "top-[-12px] left-[50%] -translate-x-1/2" },
  { name: "JavaScript", color: "#facc15", glow: "rgba(250, 204, 21, 0.45)", position: "top-[18%] right-[-24px] sm:right-[-32px]" },
  { name: "React", color: "#06b6d4", glow: "rgba(6, 182, 212, 0.45)", position: "bottom-[20%] right-[-20px] sm:right-[-28px]" },
  { name: "MySQL", color: "#0284c7", glow: "rgba(2, 132, 199, 0.45)", position: "bottom-[-12px] left-[50%] -translate-x-1/2" },
  { name: "MongoDB", color: "#22c55e", glow: "rgba(34, 197, 94, 0.45)", position: "bottom-[20%] left-[-20px] sm:left-[-28px]" },
  { name: "Git", color: "#f97316", glow: "rgba(249, 115, 22, 0.45)", position: "top-[18%] left-[-24px] sm:left-[-32px]" },
];

// Projects Data from Resume
const PROJECTS = [
  {
    id: "soil-iot",
    title: "Soil Fertility Monitoring System (ESP32 & IoT)",
    badge: "Academic Project",
    category: "IoT & Smart Agriculture",
    desc: "Built an ESP32-based system monitoring soil conditions and estimating soil fertility, integrating capacitive moisture, temperature, humidity, and Electrical Conductivity (EC) sensors with real-time Wi-Fi telemetry and web dashboard.",
    bullets: [
      "Developed an ESP32-based system for monitoring soil conditions and estimating soil fertility.",
      "Integrated soil moisture, temperature, humidity, and electrical conductivity (EC) sensors for real-time monitoring.",
      "Implemented Wi-Fi connectivity and a web-based interface to display sensor readings.",
      "Worked on sensor data processing and basic fertility classification.",
    ],
    tags: ["ESP32", "Arduino IDE", "C/C++", "DHT11", "Soil Moisture Sensor", "EC Sensor", "Wi-Fi"],
  },
  {
    id: "python-community",
    title: "Python Programming – Community Development Project",
    badge: "Academic / Community Project",
    category: "Community Development & Education",
    desc: "Introduced school students to basic programming and computer concepts using Python through hands-on guided lessons and interactive problem solving.",
    bullets: [
      "Introduced school students to basic programming and computer concepts using Python.",
      "Explained fundamental concepts including variables, data types, conditions, loops, functions, and basic problem solving.",
      "Designed simple beginner-friendly programming activities to improve students' understanding.",
    ],
    tags: ["Python", "Programming Fundamentals", "Curriculum Design", "Mentorship"],
  },
];

// Certificates Data from Resume
const CERTIFICATES = [
  {
    title: "Programming Fundamentals using Python – Part 1",
    issuer: "Course Credential",
    date: "August 13",
    tag: "Python Core",
  },
  {
    title: "Programming Fundamentals using Python – Part 2",
    issuer: "Course Credential",
    date: "August 19",
    tag: "Data Structures & OOP",
  },
  {
    title: "CS105: Introduction to Python",
    issuer: "Saylor Academy",
    date: "February 3",
    tag: "Computer Science",
  },
  {
    title: "Computer Programming",
    issuer: "Neo Colab",
    date: "May 20",
    tag: "Assessment Verified",
  },
];

// Education Data from Resume
const EDUCATION = [
  {
    institution: "Lovely Professional University",
    location: "Punjab, India",
    degree: "Bachelor of Technology - Computer Science and Engineering",
    score: "CGPA: 6.28",
    period: "Since August 2020",
    details: "Core Computer Science, IoT Architectures, Data Structures & Algorithms, Object-Oriented Programming, and Full-Stack Web Development.",
  },
  {
    institution: "Narayana College",
    location: "Vishakapatanam, Andhra Pradesh",
    degree: "Intermediate (MPC)",
    score: "Percentage: 89%",
    period: "April 2018 – March 2020",
    details: "Mathematics, Physics, and Chemistry (MPC) with distinction in analytical problem solving.",
  },
  {
    institution: "Suresh IIT Concept School",
    location: "Parvathipuram, Andhra Pradesh",
    degree: "Secondary School Certificate (10th)",
    score: "Percentage: 91%",
    period: "April 2016 – March 2018",
    details: "Secondary education with high distinction in science and mathematics foundations.",
  },
];

export default function PortfolioApp() {
  const canvasRef = useRef(null);
  const [activeNav, setActiveNav] = useState("Home");
  const [isMuted, setIsMuted] = useState(true);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [contactForm, setContactForm] = useState({ name: "", email: "", message: "" });
  const [formSubmitted, setFormSubmitted] = useState(false);

  // Background Constellation Canvas Effect
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let animationFrameId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    const particles = Array.from({ length: 65 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45,
      radius: Math.random() * 1.8 + 1,
      alpha: Math.random() * 0.5 + 0.2,
    }));

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      particles.forEach((p, idx) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(6, 182, 212, ${p.alpha})`;
        ctx.fill();

        for (let j = idx + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dist = Math.hypot(p.x - p2.x, p.y - p2.y);
          if (dist < 125) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(6, 182, 212, ${(1 - dist / 125) * 0.16})`;
            ctx.lineWidth = 0.75;
            ctx.stroke();
          }
        }
      });
      animationFrameId = requestAnimationFrame(render);
    };
    render();

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("isaivishal001@gmail.com");
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleSubmitContact = (e) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => {
      setFormSubmitted(false);
      setContactForm({ name: "", email: "", message: "" });
    }, 3500);
  };

  const navLinks = ["Home", "About", "Skills", "Projects", "Certificates", "Education", "Resume", "Contact"];

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white font-sans selection:bg-cyan-500/30 selection:text-cyan-200 relative overflow-x-hidden">
      
      {/* Background Interactive Network Constellation Canvas */}
      <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none z-0" />

      {/* Ambient Lighting Glows */}
      <div className="fixed top-[-100px] left-[-100px] w-[500px] h-[500px] rounded-full bg-cyan-500/10 blur-[140px] pointer-events-none" />
      <div className="fixed top-[30%] right-[-150px] w-[600px] h-[600px] rounded-full bg-purple-600/10 blur-[160px] pointer-events-none" />

      {/* ====================================================================
          1. NAVBAR (STICKY)
          ==================================================================== */}
      <header className="sticky top-0 z-50 w-full bg-[#0a0a0a]/90 backdrop-blur-md border-b border-white/[0.08] shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          
          {/* Logo */}
          <a href="#home" className="group font-mono text-lg sm:text-xl font-bold tracking-wider text-white flex items-center gap-1">
            <span className="text-cyan-400 font-extrabold group-hover:text-teal-300 transition-colors">&lt;</span>
            <span className="text-gray-100 group-hover:text-cyan-400 transition-colors">Isai.Vishal</span>
            <span className="text-cyan-400 font-extrabold group-hover:text-teal-300 transition-colors">/&gt;</span>
          </a>

          {/* Nav Items */}
          <nav className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                onClick={() => setActiveNav(link)}
                className={`text-sm font-medium transition-all relative py-1 ${
                  activeNav === link
                    ? "text-cyan-400 font-semibold after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-[2px] after:bg-gradient-to-r after:from-cyan-400 after:to-teal-400 after:rounded-full after:shadow-[0_0_8px_#06b6d4]"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                {link}
              </a>
            ))}
          </nav>

          {/* Audio Mute & Hire/Connect Button */}
          <div className="flex items-center gap-3.5">
            <button
              onClick={() => setIsMuted(!isMuted)}
              className="w-10 h-10 rounded-full bg-[#151515] border border-white/10 text-gray-400 hover:text-cyan-400 hover:border-cyan-400/40 flex items-center justify-center transition-all shadow-md"
              title={isMuted ? "Unmute Sound" : "Mute Sound"}
            >
              {isMuted ? "🔇" : "🔊"}
            </button>

            <a
              href="#contact"
              className="px-5 sm:px-6 py-2.5 rounded-full bg-gradient-to-r from-cyan-400 via-teal-400 to-cyan-300 text-[#0a0a0a] font-bold text-xs sm:text-sm shadow-[0_0_22px_rgba(6,182,212,0.45)] hover:shadow-[0_0_32px_rgba(6,182,212,0.7)] hover:scale-105 active:scale-95 transition-all duration-300"
            >
              Hire / Connect
            </a>
          </div>

        </div>
      </header>

      {/* ====================================================================
          2. HERO SECTION
          ==================================================================== */}
      <section id="home" className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-20 lg:pt-20 lg:pb-28 flex items-center min-h-[calc(100vh-5rem)]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-8 items-center w-full">
          
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.75 }}
            className="lg:col-span-7 flex flex-col items-start space-y-6"
          >
            {/* Pill Badge */}
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#0e161c] border border-teal-500/40 text-xs font-medium text-teal-200 shadow-[0_0_15px_rgba(20,184,166,0.25)]">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-80"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-teal-400"></span>
              </span>
              Available for Projects & Collaboration
            </div>

            {/* Name Heading with Cyan -> Purple Gradient */}
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-none">
              <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">
                ISAI VISHAL
              </span>
            </h1>

            {/* Terminal Subheading with Blinking Cursor */}
            <div className="flex items-center font-mono text-xl sm:text-2xl font-bold">
              <span className="text-cyan-400 mr-2 font-black">&gt;</span>
              <span className="text-teal-400 tracking-wide font-extrabold">Full-Stack &amp; IoT Developer</span>
              <span className="inline-block w-2.5 h-6 ml-1.5 bg-cyan-400 animate-[pulse_1s_infinite]"></span>
            </div>

            {/* Bio Paragraph */}
            <p className="text-base sm:text-lg text-gray-400 max-w-xl leading-relaxed">
              A passionate Computer Science Engineering student focused on building practical web applications, IoT-powered products, and modern digital experiences using <strong className="text-white">Python</strong>, <strong className="text-white">JavaScript</strong>, <strong className="text-white">React.js</strong>, and <strong className="text-white">C++</strong>.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#projects"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 via-teal-500 to-blue-600 text-white font-bold text-base shadow-[0_4px_25px_rgba(6,182,212,0.4)] hover:shadow-[0_6px_35px_rgba(6,182,212,0.65)] hover:scale-105 active:scale-95 transition-all"
              >
                <span>View Projects</span>
                <span>&rarr;</span>
              </a>

              <a
                href="assets/Isai_Vishal_Resume.pdf"
                download="Isai_Vishal_Resume.pdf"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl bg-[#141414] hover:bg-[#1f1f1f] text-cyan-200 border border-cyan-500/40 text-base font-semibold transition-all shadow-md"
              >
                <span>Download CV</span>
                <span className="text-cyan-400">⬇</span>
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl bg-[#121212] hover:bg-[#1a1a1a] text-gray-200 hover:text-white border border-white/15 hover:border-cyan-400/50 text-base font-semibold transition-all shadow-md"
              >
                <span>Contact Me</span>
                <span className="text-cyan-400">✈</span>
              </a>
            </div>

            {/* Social Icons Row */}
            <div className="flex items-center gap-3.5 pt-4">
              <a
                href="https://github.com/isaivishal001-svg"
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 rounded-full bg-[#141414] border border-white/10 hover:border-cyan-400 text-gray-300 hover:text-cyan-400 flex items-center justify-center transition-all duration-200 hover:scale-110 hover:shadow-[0_0_15px_rgba(6,182,212,0.4)]"
                title="GitHub (isaivishal001-svg)"
              >
                <svg className="w-5 h-5 fill-currentColor" viewBox="0 0 24 24"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/></svg>
              </a>

              <a
                href="https://linkedin.com/in/isai-vishal"
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 rounded-full bg-[#141414] border border-white/10 hover:border-cyan-400 text-gray-300 hover:text-cyan-400 flex items-center justify-center transition-all duration-200 hover:scale-110 hover:shadow-[0_0_15px_rgba(6,182,212,0.4)]"
                title="LinkedIn (Isai.Vishal)"
              >
                <svg className="w-5 h-5 fill-currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
              </a>

              <a
                href="mailto:isaivishal001@gmail.com"
                className="w-11 h-11 rounded-full bg-[#141414] border border-white/10 hover:border-cyan-400 text-gray-300 hover:text-cyan-400 flex items-center justify-center transition-all duration-200 hover:scale-110 hover:shadow-[0_0_15px_rgba(6,182,212,0.4)]"
                title="Email (isaivishal001@gmail.com)"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
              </a>

              <a
                href="tel:+918919237472"
                className="w-11 h-11 rounded-full bg-[#141414] border border-white/10 hover:border-cyan-400 text-gray-300 hover:text-cyan-400 flex items-center justify-center transition-all duration-200 hover:scale-110 hover:shadow-[0_0_15px_rgba(6,182,212,0.4)]"
                title="Phone (+91-8919237472)"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
              </a>
            </div>
          </motion.div>

          {/* Right Column: Circular Photo Frame with Orbiting Badges */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, x: 35 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.85, delay: 0.15 }}
            className="lg:col-span-5 flex justify-center items-center"
          >
            <div className="relative w-[300px] sm:w-[360px] md:w-[400px] aspect-square flex items-center justify-center">
              
              {/* Outer Rotating Halo Ring */}
              <div className="absolute inset-[-14px] rounded-full border-2 border-transparent border-t-cyan-400 border-r-purple-500 border-b-cyan-300 border-l-blue-600 animate-[spin_16s_linear_infinite] opacity-80 shadow-[0_0_35px_rgba(6,182,212,0.35)]" />
              
              {/* Inner Dashed Ring */}
              <div className="absolute inset-[-5px] rounded-full border border-dashed border-cyan-400/30 animate-[spin_28s_linear_infinite_reverse]" />

              {/* Photo Wrapper */}
              <div className="relative w-full h-full rounded-full overflow-hidden p-[4px] bg-gradient-to-tr from-cyan-400 via-blue-500 to-purple-600 shadow-[0_0_50px_rgba(6,182,212,0.25)]">
                <div className="w-full h-full rounded-full overflow-hidden bg-[#111111] relative">
                  <img
                    src="assets/profile.jpg"
                    alt="Isai Vishal - Full-Stack & IoT Developer"
                    className="w-full h-full object-cover object-[center_25%] filter saturate-[92%] contrast-[105%] brightness-[97%] transition-all duration-700 hover:scale-105 hover:saturate-100"
                  />
                  <div className="absolute inset-0 rounded-full pointer-events-none shadow-[inset_0_0_28px_rgba(10,10,10,0.75)]" />
                </div>
              </div>

              {/* Orbiting Skill Badges */}
              {ORBIT_SKILLS.map((skill, index) => (
                <motion.div
                  key={skill.name}
                  className={`absolute ${skill.position} z-20`}
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 3.5 + index * 0.4, repeat: Infinity, ease: "easeInOut" }}
                >
                  <div
                    className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#101010]/90 backdrop-blur-md border border-white/10 text-xs sm:text-sm font-semibold text-gray-200 shadow-lg hover:scale-110 transition-transform cursor-pointer"
                    style={{ boxShadow: `0 4px 18px ${skill.glow}`, borderColor: `${skill.color}66` }}
                  >
                    <span>{skill.name}</span>
                  </div>
                </motion.div>
              ))}

            </div>
          </motion.div>

        </div>
      </section>

      {/* ====================================================================
          3. ABOUT ME SECTION
          ==================================================================== */}
      <section id="about" className="relative z-10 py-20 bg-[#0d0d0d]/60 border-t border-b border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-14">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-xs font-mono text-cyan-400 mb-3">
              <span>01. ABOUT ME</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
              Driven by Technology, Innovation &amp; Education
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-7 space-y-5 text-gray-300 text-base sm:text-lg leading-relaxed">
              <div className="p-5 rounded-2xl bg-gradient-to-r from-cyan-950/40 to-blue-950/20 border border-cyan-500/20 text-cyan-200 font-medium italic">
                "CS Engineering student at Lovely Professional University, passionate about IoT systems, full-stack web development, and teaching programming to beginners."
              </div>

              <p>
                I am a <strong>Computer Science Engineering student at Lovely Professional University (LPU)</strong>, Punjab. With a strong grounding in core computer science concepts such as Data Structures, Object-Oriented Programming, and Database Systems, I specialize in combining embedded hardware (ESP32, Arduino) with modern full-stack web technologies.
              </p>

              <p>
                Beyond building technical systems, I have a genuine passion for <strong>teaching programming fundamentals to beginners</strong>. Through community development initiatives, I have guided school students into the world of logic, problem-solving, and Python programming through interactive, real-world examples.
              </p>

              {/* Stat Highlight Row: 2+ Projects, 4 Certifications, 6.28 CGPA */}
              <div className="grid grid-cols-3 gap-4 pt-4">
                <div className="p-4 rounded-xl bg-[#141414] border border-white/10 text-center">
                  <div className="text-2xl sm:text-3xl font-extrabold text-cyan-400">6.28</div>
                  <div className="text-xs sm:text-sm text-gray-400 font-medium mt-1">CGPA (LPU CSE)</div>
                </div>
                <div className="p-4 rounded-xl bg-[#141414] border border-white/10 text-center">
                  <div className="text-2xl sm:text-3xl font-extrabold text-teal-400">2+</div>
                  <div className="text-xs sm:text-sm text-gray-400 font-medium mt-1">Projects Built</div>
                </div>
                <div className="p-4 rounded-xl bg-[#141414] border border-white/10 text-center">
                  <div className="text-2xl sm:text-3xl font-extrabold text-purple-400">4</div>
                  <div className="text-xs sm:text-sm text-gray-400 font-medium mt-1">Certifications</div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-5 rounded-2xl bg-[#121212] border border-white/10 hover:border-cyan-400/40 transition-all">
                <div className="text-2xl mb-2">⚡</div>
                <h3 className="text-lg font-bold text-white mb-1">Full-Stack Dev</h3>
                <p className="text-xs sm:text-sm text-gray-400">Building fast, accessible web apps using React, Node.js, and modern CSS.</p>
              </div>

              <div className="p-5 rounded-2xl bg-[#121212] border border-white/10 hover:border-teal-400/40 transition-all">
                <div className="text-2xl mb-2">📡</div>
                <h3 className="text-lg font-bold text-white mb-1">IoT Systems</h3>
                <p className="text-xs sm:text-sm text-gray-400">Prototyping ESP32 & Arduino systems with live telemetry dashboards.</p>
              </div>

              <div className="p-5 rounded-2xl bg-[#121212] border border-white/10 hover:border-purple-400/40 transition-all">
                <div className="text-2xl mb-2">🎓</div>
                <h3 className="text-lg font-bold text-white mb-1">Teaching & Mentorship</h3>
                <p className="text-xs sm:text-sm text-gray-400">Simplifying Python loops, data types, and logic building for school students.</p>
              </div>

              <div className="p-5 rounded-2xl bg-[#121212] border border-white/10 hover:border-blue-400/40 transition-all">
                <div className="text-2xl mb-2">💡</div>
                <h3 className="text-lg font-bold text-white mb-1">Problem Solving</h3>
                <p className="text-xs sm:text-sm text-gray-400">Developing efficient algorithmic solutions in C++, Python, and SQL.</p>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* ====================================================================
          4. SKILLS SECTION
          ==================================================================== */}
      <section id="skills" className="relative z-10 py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-xs font-mono text-cyan-400 mb-3">
            <span>02. TECHNICAL SKILLS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
            Skills &amp; Technologies
          </h2>
          <p className="text-gray-400 mt-2 text-sm sm:text-base">Categorized proficiencies from coursework, software engineering, and IoT projects.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SKILL_CATEGORIES.map((cat) => (
            <div
              key={cat.title}
              className="p-6 rounded-2xl bg-[#121212] border border-white/10 hover:border-cyan-400/40 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <h3 className="text-lg font-bold text-white mb-4 pb-2 border-b border-white/10 flex items-center justify-between">
                  <span>{cat.title}</span>
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: cat.color }} />
                </h3>

                <div className="flex flex-wrap gap-2">
                  {cat.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1.5 rounded-lg bg-[#1a1a1a] text-xs sm:text-sm font-medium text-gray-300 border border-white/5 hover:border-cyan-400/40 hover:text-white transition-all"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ====================================================================
          5. PROJECTS SECTION
          ==================================================================== */}
      <section id="projects" className="relative z-10 py-20 bg-[#0d0d0d]/60 border-t border-b border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-14">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-xs font-mono text-cyan-400 mb-3">
              <span>03. PORTFOLIO WORK</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
              Featured Projects
            </h2>
            <p className="text-gray-400 mt-2 text-sm sm:text-base">Engineering systems covering smart IoT agriculture and educational outreach.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {PROJECTS.map((proj) => (
              <div
                key={proj.id}
                className="rounded-2xl bg-[#121212] border border-white/10 overflow-hidden hover:border-cyan-400/40 hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between shadow-xl"
              >
                <div className="p-6 sm:p-8">
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="px-3 py-1 rounded-full bg-cyan-500/15 border border-cyan-500/30 text-xs font-semibold text-cyan-300">
                      {proj.badge}
                    </span>
                    <span className="text-xs text-gray-500 font-mono">{proj.category}</span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold text-white mb-3">
                    {proj.title}
                  </h3>

                  <p className="text-sm text-gray-400 leading-relaxed mb-6">
                    {proj.desc}
                  </p>

                  <ul className="space-y-2 mb-6">
                    {proj.bullets.map((bullet, i) => (
                      <li key={i} className="text-xs sm:text-sm text-gray-300 flex items-start gap-2">
                        <span className="text-cyan-400 mt-0.5">•</span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2 pt-2">
                    {proj.tags.map((tag) => (
                      <span key={tag} className="px-2.5 py-1 rounded-md bg-[#1c1c1c] text-xs text-gray-300 border border-white/5 font-mono">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="px-6 sm:px-8 py-4 bg-[#161616] border-t border-white/5 flex items-center justify-between">
                  <button
                    onClick={() => setSelectedProject(proj)}
                    className="text-xs sm:text-sm font-semibold text-cyan-400 hover:text-teal-300 transition-colors flex items-center gap-1.5"
                  >
                    <span>View Full Specs</span>
                    <span>&rarr;</span>
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ====================================================================
          6. CERTIFICATES SECTION
          ==================================================================== */}
      <section id="certificates" className="relative z-10 py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-xs font-mono text-cyan-400 mb-3">
            <span>04. CREDENTIALS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
            Certifications &amp; Courses
          </h2>
          <p className="text-gray-400 mt-2 text-sm sm:text-base">Verified coursework in programming fundamentals and technical assessments.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {CERTIFICATES.map((cert) => (
            <div
              key={cert.title}
              className="p-6 rounded-2xl bg-[#121212] border border-white/10 hover:border-cyan-400/40 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 mb-4 font-bold text-lg">
                  ✓
                </div>
                <h3 className="text-base font-bold text-white mb-2 leading-snug">
                  {cert.title}
                </h3>
                <div className="text-xs text-cyan-300 font-medium mb-1">{cert.issuer}</div>
              </div>

              <div className="pt-4 mt-4 border-t border-white/5 flex items-center justify-between text-xs text-gray-500 font-mono">
                <span>{cert.date}</span>
                <span className="text-gray-400">{cert.tag}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ====================================================================
          7. EDUCATION SECTION
          ==================================================================== */}
      <section id="education" className="relative z-10 py-20 bg-[#0d0d0d]/60 border-t border-b border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-14">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-xs font-mono text-cyan-400 mb-3">
              <span>05. ACADEMIC JOURNEY</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
              Education &amp; Qualifications
            </h2>
          </div>

          <div className="max-w-3xl mx-auto space-y-6">
            {EDUCATION.map((edu, idx) => (
              <div
                key={edu.institution}
                className="p-6 sm:p-8 rounded-2xl bg-[#121212] border border-white/10 hover:border-cyan-400/40 transition-all flex flex-col sm:flex-row sm:items-start justify-between gap-4"
              >
                <div className="space-y-2">
                  <div className="flex items-center gap-3">
                    <span className="w-8 h-8 rounded-lg bg-cyan-500/10 text-cyan-400 flex items-center justify-center font-bold text-sm">
                      {idx + 1}
                    </span>
                    <h3 className="text-lg sm:text-xl font-bold text-white">
                      {edu.institution}
                    </h3>
                  </div>

                  <div className="text-sm font-medium text-cyan-300">
                    {edu.degree}
                  </div>

                  <p className="text-xs sm:text-sm text-gray-400 leading-relaxed pt-1">
                    {edu.details}
                  </p>

                  <div className="text-xs text-gray-500 font-mono pt-1">
                    📍 {edu.location}
                  </div>
                </div>

                <div className="sm:text-right shrink-0">
                  <div className="inline-block px-3 py-1 rounded-full bg-cyan-400/10 border border-cyan-400/30 text-cyan-300 font-bold text-xs sm:text-sm">
                    {edu.score}
                  </div>
                  <div className="text-xs text-gray-500 font-mono mt-1.5">{edu.period}</div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ====================================================================
          8. RESUME SECTION
          ==================================================================== */}
      <section id="resume" className="relative z-10 py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-xs font-mono text-cyan-400 mb-3">
            <span>06. CURRICULUM VITAE</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
            My Resume
          </h2>
          <p className="text-gray-400 mt-2 text-sm sm:text-base">Want the full picture? Download my complete resume below.</p>
        </div>

        <div className="max-w-4xl mx-auto bg-[#111111] border border-cyan-500/30 hover:border-cyan-400/50 rounded-2xl p-6 sm:p-8 shadow-[0_10px_40px_rgba(0,0,0,0.6)] transition-all">
          
          {/* Action Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-4 mb-6">
            <a
              href="assets/Isai_Vishal_Resume.pdf"
              download="Isai_Vishal_Resume.pdf"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-400 via-teal-400 to-cyan-300 text-[#0a0a0a] font-bold text-sm shadow-[0_0_20px_rgba(6,182,212,0.4)] hover:scale-105 active:scale-95 transition-all"
            >
              <span>Download PDF</span>
              <span>⬇</span>
            </a>

            <a
              href="assets/Isai_Vishal_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#1a1a1a] hover:bg-[#252525] text-white border border-white/10 font-semibold text-sm transition-all"
            >
              <span>View Online</span>
              <span>👁</span>
            </a>
          </div>

          {/* Embedded PDF iframe */}
          <div className="w-full rounded-xl overflow-hidden border border-white/10 bg-[#1a1a1a]">
            <iframe
              src="assets/Isai_Vishal_Resume.pdf"
              title="Isai Vishal Resume Preview"
              className="w-full h-[400px] sm:h-[600px] border-0 bg-white"
              loading="lazy"
            />
          </div>

          <p className="text-center text-xs text-gray-500 font-mono mt-4">
            ℹ️ PDF preview may not display on all mobile devices — please download to view.
          </p>

        </div>
      </section>

      {/* ====================================================================
          9. CONTACT SECTION
          ==================================================================== */}
      <section id="contact" className="relative z-10 py-20 bg-[#0d0d0d]/60 border-t border-b border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-xs font-mono text-cyan-400 mb-3">
              <span>07. CONTACT ME</span>
            </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
            Let's Connect &amp; Build Together
          </h2>
          <p className="text-gray-400 mt-2 text-sm sm:text-base">Reach out for project collaborations, software opportunities, or questions!</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Direct Info */}
          <div className="lg:col-span-5 space-y-4">
            <a
              href="mailto:isaivishal001@gmail.com"
              className="p-5 rounded-2xl bg-[#121212] border border-white/10 hover:border-cyan-400/50 transition-all flex items-center gap-4 group"
            >
              <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 flex items-center justify-center text-xl group-hover:scale-110 transition-transform">
                ✉
              </div>
              <div>
                <div className="text-xs text-gray-400 font-mono">DIRECT EMAIL</div>
                <div className="text-sm sm:text-base font-bold text-white group-hover:text-cyan-300 transition-colors">
                  isaivishal001@gmail.com
                </div>
              </div>
            </a>

            <a
              href="tel:+918919237472"
              className="p-5 rounded-2xl bg-[#121212] border border-white/10 hover:border-cyan-400/50 transition-all flex items-center gap-4 group"
            >
              <div className="w-12 h-12 rounded-xl bg-teal-500/10 border border-teal-500/20 text-teal-400 flex items-center justify-center text-xl group-hover:scale-110 transition-transform">
                📞
              </div>
              <div>
                <div className="text-xs text-gray-400 font-mono">PHONE / WHATSAPP</div>
                <div className="text-sm sm:text-base font-bold text-white group-hover:text-teal-300 transition-colors">
                  +91-8919237472
                </div>
              </div>
            </a>

            <a
              href="https://linkedin.com/in/isai-vishal"
              target="_blank"
              rel="noopener noreferrer"
              className="p-5 rounded-2xl bg-[#121212] border border-white/10 hover:border-blue-400/50 transition-all flex items-center gap-4 group"
            >
              <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-400 flex items-center justify-center text-xl group-hover:scale-110 transition-transform">
                💼
              </div>
              <div>
                <div className="text-xs text-gray-400 font-mono">LINKEDIN</div>
                <div className="text-sm sm:text-base font-bold text-white group-hover:text-blue-300 transition-colors">
                  linkedin.com/in/isai-vishal
                </div>
              </div>
            </a>

            <a
              href="https://github.com/isaivishal001-svg"
              target="_blank"
              rel="noopener noreferrer"
              className="p-5 rounded-2xl bg-[#121212] border border-white/10 hover:border-purple-400/50 transition-all flex items-center gap-4 group"
            >
              <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-400 flex items-center justify-center text-xl group-hover:scale-110 transition-transform">
                🐙
              </div>
              <div>
                <div className="text-xs text-gray-400 font-mono">GITHUB</div>
                <div className="text-sm sm:text-base font-bold text-white group-hover:text-purple-300 transition-colors">
                  github.com/isaivishal001-svg
                </div>
              </div>
            </a>

            <button
              onClick={handleCopyEmail}
              className="w-full py-3.5 rounded-xl bg-[#161616] hover:bg-[#202020] text-gray-200 border border-white/10 text-sm font-semibold transition-all flex items-center justify-center gap-2 shadow-md"
            >
              <span>{copiedEmail ? "✓ Email Copied to Clipboard!" : "📋 Copy Email Address"}</span>
            </button>
          </div>

          {/* Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmitContact}
              className="p-6 sm:p-8 rounded-2xl bg-[#121212] border border-white/10 space-y-5 shadow-xl"
            >
              <div>
                <label className="block text-xs font-mono text-gray-400 uppercase mb-2">Your Name</label>
                <input
                  type="text"
                  required
                  value={contactForm.name}
                  onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                  placeholder="e.g. Alex Johnson"
                  className="w-full px-4 py-3 rounded-xl bg-[#181818] border border-white/10 focus:border-cyan-400 focus:outline-none text-white text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-gray-400 uppercase mb-2">Your Email</label>
                <input
                  type="email"
                  required
                  value={contactForm.email}
                  onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                  placeholder="alex@example.com"
                  className="w-full px-4 py-3 rounded-xl bg-[#181818] border border-white/10 focus:border-cyan-400 focus:outline-none text-white text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-gray-400 uppercase mb-2">Your Message</label>
                <textarea
                  rows="4"
                  required
                  value={contactForm.message}
                  onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                  placeholder="Hello Isai, I saw your portfolio and would like to discuss..."
                  className="w-full px-4 py-3 rounded-xl bg-[#181818] border border-white/10 focus:border-cyan-400 focus:outline-none text-white text-sm resize-none"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full py-4 rounded-xl bg-gradient-to-r from-cyan-400 via-teal-400 to-cyan-300 text-[#0a0a0a] font-bold text-sm shadow-[0_0_20px_rgba(6,182,212,0.4)] hover:shadow-[0_0_30px_rgba(6,182,212,0.65)] hover:scale-[1.01] active:scale-[0.99] transition-all"
              >
                {formSubmitted ? "✓ Message Sent Successfully!" : "Send Message ✈"}
              </button>
            </form>
          </div>

        </div>
      </section>

      {/* ====================================================================
          FOOTER
          ==================================================================== */}
      <footer className="relative z-10 py-10 border-t border-white/10 bg-[#070707] text-center text-xs sm:text-sm text-gray-500 font-mono">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-white font-bold tracking-wider">
            &lt; Isai.Vishal /&gt;
          </div>
          <div>
            &copy; {new Date().getFullYear()} Isai Vishal &bull; Computer Science Engineering &bull; LPU
          </div>
          <div className="flex items-center gap-4 text-gray-400">
            <a href="https://github.com/isaivishal001-svg" target="_blank" rel="noopener noreferrer" className="hover:text-cyan-400">GitHub</a>
            <a href="https://linkedin.com/in/isai-vishal" target="_blank" rel="noopener noreferrer" className="hover:text-cyan-400">LinkedIn</a>
            <a href="mailto:isaivishal001@gmail.com" className="hover:text-cyan-400">Email</a>
          </div>
        </div>
      </footer>

      {/* Project Details Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-[#141414] border border-cyan-500/30 rounded-2xl max-w-xl w-full p-6 sm:p-8 shadow-2xl relative"
            >
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 text-gray-400 hover:text-white text-xl"
              >
                &times;
              </button>

              <span className="px-3 py-1 rounded-full bg-cyan-500/15 text-cyan-300 text-xs font-semibold">
                {selectedProject.badge}
              </span>

              <h3 className="text-xl sm:text-2xl font-bold text-white mt-3 mb-4">
                {selectedProject.title}
              </h3>

              <p className="text-sm text-gray-300 mb-5 leading-relaxed">
                {selectedProject.desc}
              </p>

              <h4 className="text-xs font-mono uppercase text-cyan-400 mb-2">Key Engineering Highlights:</h4>
              <ul className="space-y-2 mb-6">
                {selectedProject.bullets.map((b, i) => (
                  <li key={i} className="text-xs sm:text-sm text-gray-300 flex items-start gap-2">
                    <span className="text-cyan-400">•</span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2">
                {selectedProject.tags.map((tag) => (
                  <span key={tag} className="px-2.5 py-1 rounded-md bg-[#1e1e1e] text-xs text-gray-300 border border-white/10 font-mono">
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
