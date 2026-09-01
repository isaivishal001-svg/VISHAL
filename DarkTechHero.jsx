import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

/**
 * DarkTechHero Component
 * Modern Dark-Tech Portfolio Hero Section with Interactive Constellation Canvas,
 * Rotating Halo Ring, Orbiting Skill Badges, and Monochrome User Headshot
 * Tech Stack: React + Tailwind CSS + Framer Motion
 */

const ORBIT_SKILLS = [
  {
    name: "Python",
    color: "#38bdf8",
    glow: "rgba(56, 189, 248, 0.45)",
    position: "top-[-12px] left-[50%] -translate-x-1/2",
    icon: (
      <svg className="w-4 h-4 text-[#38bdf8]" viewBox="0 0 24 24" fill="currentColor">
        <path d="M11.914 0C5.82 0 6.2 2.656 6.2 2.656l.008 2.752h5.81v.825H3.92S0 5.789 0 11.968c0 6.18 3.403 5.96 3.403 5.96h2.034v-2.87c0-3.284 2.83-3.284 2.83-3.284h5.727s2.72.046 2.72-2.67V2.656S17.18 0 11.914 0zm-3.22 1.696c.57 0 1.034.464 1.034 1.034a1.035 1.035 0 1 1-2.068 0c0-.57.464-1.034 1.034-1.034zm3.392 20.608c6.094 0 5.714-2.656 5.714-2.656l-.008-2.752h-5.81v-.825h8.098s3.92.444 3.92-5.735c0-6.18-3.403-5.96-3.403-5.96h-2.034v2.87c0 3.284-2.83 3.284-2.83 3.284h-5.727s-2.72-.046-2.72 2.67v6.447s-.474 2.656 4.79 2.656zm3.22-1.696a1.035 1.035 0 1 1 0-2.068 1.035 1.035 0 0 1 0 2.068z" />
      </svg>
    ),
  },
  {
    name: "JavaScript",
    color: "#facc15",
    glow: "rgba(250, 204, 21, 0.45)",
    position: "top-[18%] right-[-24px] sm:right-[-32px]",
    icon: (
      <svg className="w-4 h-4 text-[#facc15]" viewBox="0 0 24 24" fill="currentColor">
        <path d="M0 0h24v24H0V0zm22.034 18.276c-.175-1.095-.888-2.015-3.003-2.873-.736-.345-1.554-.585-1.797-1.14-.091-.33-.105-.51-.046-.705.15-.646.915-.84 1.515-.66.39.12.75.42.976.81l1.634-1.05c-.48-.84-1.245-1.35-2.22-1.515-.555-.09-1.335-.045-1.92.345-.885.6-1.155 1.5-1.005 2.445.24 1.545 1.62 2.16 2.685 2.595.84.36 1.485.645 1.62 1.2.225.885-.39 1.395-1.425 1.395-.84 0-1.425-.375-1.815-1.035l-1.635 1.02c.54 1.11 1.47 1.74 2.805 1.83 1.23.09 2.535-.45 2.835-1.86v-.06zm-8.324-4.83h-2.19v5.985c0 1.26-.06 2.055-.42 2.535-.42.54-1.095.66-1.74.555-.54-.09-1.005-.405-1.245-.855l-1.635 1.05c.57 1.095 1.485 1.695 2.82 1.77 1.32.075 2.76-.48 3.09-1.92.12-.51.135-1.395.135-2.31V13.446h.015z" />
      </svg>
    ),
  },
  {
    name: "React",
    color: "#06b6d4",
    glow: "rgba(6, 182, 212, 0.45)",
    position: "bottom-[20%] right-[-20px] sm:right-[-28px]",
    icon: (
      <svg className="w-4 h-4 text-[#06b6d4]" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2.5a4.5 4.5 0 0 0-4.5 4.5c0 .28.03.55.08.82A15.86 15.86 0 0 0 2.5 12a15.86 15.86 0 0 0 5.08 4.18c-.05.27-.08.54-.08.82a4.5 4.5 0 0 0 9 0c0-.28-.03-.55-.08-.82A15.86 15.86 0 0 0 21.5 12a15.86 15.86 0 0 0-5.08-4.18c.05-.27.08-.54.08-.82A4.5 4.5 0 0 0 12 2.5zm0 6a3.5 3.5 0 1 1 0 7 3.5 3.5 0 0 1 0-7z" />
      </svg>
    ),
  },
  {
    name: "MySQL",
    color: "#0284c7",
    glow: "rgba(2, 132, 199, 0.45)",
    position: "bottom-[-12px] left-[50%] -translate-x-1/2",
    icon: (
      <svg className="w-4 h-4 text-[#0284c7]" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 0a12 12 0 1 0 12 12A12.013 12.013 0 0 0 12 0zm5.12 16.14a4.12 4.12 0 0 1-3.64 1.86c-2.48 0-4.32-1.76-4.32-4.34 0-2.72 1.94-4.44 4.54-4.44 1.86 0 3.26.96 3.76 2.34l-1.92.82c-.32-.82-1.02-1.28-1.84-1.28-1.28 0-2.26.98-2.26 2.56s.98 2.5 2.2 2.5c.84 0 1.54-.46 1.88-1.28l1.6.88z" />
      </svg>
    ),
  },
  {
    name: "MongoDB",
    color: "#22c55e",
    glow: "rgba(34, 197, 94, 0.45)",
    position: "bottom-[20%] left-[-20px] sm:left-[-28px]",
    icon: (
      <svg className="w-4 h-4 text-[#22c55e]" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12.44 0a11.18 11.18 0 0 0-2.4.45c-2.25.75-4.2 2.34-5.25 4.5A11.9 11.9 0 0 0 4 10.3c0 3.65 1.7 6.95 4.45 9.15 1.15.9 2.45 1.55 3.85 1.9.15.05.2.05.25 0 .05-.05.05-.15.05-.25v-8.2c0-.1 0-.15-.05-.2L8.7 8.85c-.15-.15-.15-.4 0-.55.15-.15.4-.15.55 0l3.85 3.85c.1.1.25.1.35 0l3.85-3.85c.15-.15.4-.15.55 0 .15.15.15.4 0 .55l-3.85 3.85c-.05.05-.05.1-.05.2v8.2c0 .1 0 .2.05.25.05.05.1.05.25 0 1.4-.35 2.7-1 3.85-1.9 2.75-2.2 4.45-5.5 4.45-9.15 0-1.85-.45-3.65-1.25-5.35-1.05-2.16-3-3.75-5.25-4.5A11.18 11.18 0 0 0 12.44 0z" />
      </svg>
    ),
  },
  {
    name: "Git",
    color: "#f97316",
    glow: "rgba(249, 115, 22, 0.45)",
    position: "top-[18%] left-[-24px] sm:left-[-32px]",
    icon: (
      <svg className="w-4 h-4 text-[#f97316]" viewBox="0 0 24 24" fill="currentColor">
        <path d="M23.546 10.93L13.067.452a1.5 1.5 0 0 0-2.124 0L8.82 2.57l3.05 3.05a1.78 1.78 0 0 1 2.25 2.25l2.94 2.94a1.78 1.78 0 0 1 1.74 2.87l-2.03 2.03a1.78 1.78 0 0 1-2.52-2.52l-2.88-2.88v-4.1l-2.8 2.8v3.52a1.78 1.78 0 1 1-1.5 0V8.37l-6.6 6.6a1.5 1.5 0 0 0 0 2.12l10.48 10.48a1.5 1.5 0 0 0 2.12 0l10.48-10.48a1.5 1.5 0 0 0 0-2.16z" />
      </svg>
    ),
  },
];

export default function DarkTechHero({
  name = "ISAI VISHAL",
  imageSrc = "assets/profile.jpg",
  onConnectClick = () => {},
  onViewProjectsClick = () => {},
}) {
  const canvasRef = useRef(null);
  const [isMuted, setIsMuted] = useState(true);
  const [activeNav, setActiveNav] = useState("Home");

  // Constellation Network Canvas Animation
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

    const particles = [];
    const particleCount = Math.min(Math.floor((width * height) / 15000), 75);

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.45,
        vy: (Math.random() - 0.5) * 0.45,
        radius: Math.random() * 1.8 + 1,
        alpha: Math.random() * 0.5 + 0.25,
      });
    }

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
          const dx = p.x - p2.x;
          const dy = p.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(6, 182, 212, ${(1 - dist / 120) * 0.18})`;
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

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Certificates", href: "#certificates" },
    { name: "Education", href: "#education" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white font-sans selection:bg-cyan-500/30 selection:text-cyan-200 relative overflow-hidden">
      
      {/* Background Interactive Constellation Network Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 pointer-events-none z-0"
      />

      {/* Subtle Ambient Radial Glows */}
      <div className="absolute top-[-100px] left-[-100px] w-[500px] h-[500px] rounded-full bg-cyan-500/10 blur-[130px] pointer-events-none" />
      <div className="absolute top-[20%] right-[-150px] w-[600px] h-[600px] rounded-full bg-purple-600/10 blur-[150px] pointer-events-none" />

      {/* ====================================================================
          1. NAVBAR (TOP)
          ==================================================================== */}
      <header className="sticky top-0 z-50 w-full bg-[#0a0a0a]/85 backdrop-blur-md border-b border-white/[0.08] shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          
          {/* Left: Logo styled as < Isai.Vishal /> */}
          <a href="#home" className="group font-mono text-lg font-bold tracking-wider text-white transition-colors flex items-center gap-1">
            <span className="text-cyan-400 font-extrabold group-hover:text-teal-300 transition-colors">&lt;</span>
            <span className="text-gray-100 group-hover:text-cyan-400 transition-colors">Isai.Vishal</span>
            <span className="text-cyan-400 font-extrabold group-hover:text-teal-300 transition-colors">/&gt;</span>
          </a>

          {/* Center: Nav links with Home Underlined/Active (Teal) */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => {
              const isActive = activeNav === link.name;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setActiveNav(link.name)}
                  className={`text-sm font-medium transition-all relative py-1 ${
                    isActive
                      ? "text-cyan-400 font-semibold after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-[2px] after:bg-gradient-to-r after:from-cyan-400 after:to-teal-400 after:rounded-full after:shadow-[0_0_8px_#06b6d4]"
                      : "text-gray-400 hover:text-white"
                  }`}
                >
                  {link.name}
                </a>
              );
            })}
          </nav>

          {/* Right: Sound Toggle + Bright Cyan Gradient Pill Button */}
          <div className="flex items-center gap-3.5">
            <button
              onClick={() => setIsMuted(!isMuted)}
              className="w-10 h-10 rounded-full bg-[#151515] border border-white/10 text-gray-400 hover:text-cyan-400 hover:border-cyan-400/40 hover:bg-[#1f1f1f] flex items-center justify-center transition-all shadow-md"
              aria-label="Toggle Sound"
              title={isMuted ? "Unmute Audio" : "Mute Audio"}
            >
              {isMuted ? (
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2" />
                </svg>
              ) : (
                <svg className="w-4 h-4 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                </svg>
              )}
            </button>

            {/* Bright Cyan Gradient Pill Button */}
            <button
              onClick={onConnectClick}
              className="px-6 py-2.5 rounded-full bg-gradient-to-r from-cyan-400 via-teal-400 to-cyan-300 text-[#0a0a0a] font-bold text-sm shadow-[0_0_22px_rgba(6,182,212,0.45)] hover:shadow-[0_0_32px_rgba(6,182,212,0.7)] hover:scale-105 active:scale-95 transition-all duration-300"
            >
              Hire / Connect
            </button>
          </div>

        </div>
      </header>

      {/* ====================================================================
          2. HERO CONTENT (TWO-COLUMN TECH LAYOUT)
          ==================================================================== */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-24 lg:pt-20 lg:pb-32 flex items-center min-h-[calc(100vh-5rem)]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-8 items-center w-full">
          
          {/* LEFT COLUMN */}
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col items-start space-y-6"
          >
            {/* Small Pill Badge with Teal Outline & Glow */}
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#0e161c] border border-teal-500/40 text-xs font-medium text-teal-200 shadow-[0_0_15px_rgba(20,184,166,0.25)]">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-80"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-teal-400"></span>
              </span>
              Available for Projects & Collaboration
            </div>

            {/* Large Bold Uppercase Name with Cyan → Blue → Purple Gradient */}
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-none">
              <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent drop-shadow-sm">
                {name}
              </span>
            </h1>

            {/* Terminal Style Line in Bold Teal Monospace: > Full-Stack & IoT Developer with Blinking Cursor */}
            <div className="flex items-center font-mono text-xl sm:text-2xl font-bold">
              <span className="text-cyan-400 mr-2 font-black">&gt;</span>
              <span className="text-teal-400 tracking-wide font-extrabold">Full-Stack &amp; IoT Developer</span>
              <span className="inline-block w-2.5 h-6 ml-1.5 bg-cyan-400 animate-[pulse_1s_infinite]"></span>
            </div>

            {/* Paragraph in Gray with Bold Technologies */}
            <p className="text-base sm:text-lg text-gray-400 max-w-xl leading-relaxed">
              A passionate developer focused on building practical web applications, IoT-powered products, and modern digital experiences using technologies such as <strong className="text-white font-semibold">Python</strong>, <strong className="text-white font-semibold">JavaScript</strong>, <strong className="text-white font-semibold">React.js</strong>, and <strong className="text-white font-semibold">C++</strong>.
            </p>

            {/* Two CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              {/* Primary: Cyan Gradient */}
              <a
                href="#projects"
                onClick={onViewProjectsClick}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 via-teal-500 to-blue-600 text-white font-bold text-base shadow-[0_4px_25px_rgba(6,182,212,0.4)] hover:shadow-[0_6px_35px_rgba(6,182,212,0.65)] hover:scale-105 active:scale-95 transition-all duration-300"
              >
                <span>View Projects</span>
                <span>&rarr;</span>
              </a>

              {/* Secondary: Dark Outlined */}
              <a
                href="#contact"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl bg-[#121212] hover:bg-[#1a1a1a] text-gray-200 hover:text-white border border-white/15 hover:border-cyan-400/50 text-base font-semibold transition-all duration-300 shadow-md"
              >
                <span>Contact Me</span>
                <span className="text-cyan-400">✈</span>
              </a>
            </div>

            {/* Row of Circular Social Icons */}
            <div className="flex items-center gap-3.5 pt-4">
              {/* GitHub */}
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 rounded-full bg-[#141414] border border-white/10 hover:border-cyan-400 text-gray-300 hover:text-cyan-400 flex items-center justify-center transition-all duration-200 hover:scale-110 hover:shadow-[0_0_15px_rgba(6,182,212,0.4)]"
                aria-label="GitHub"
              >
                <svg className="w-5 h-5 fill-currentColor" viewBox="0 0 24 24">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
                </svg>
              </a>

              {/* LinkedIn */}
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 rounded-full bg-[#141414] border border-white/10 hover:border-cyan-400 text-gray-300 hover:text-cyan-400 flex items-center justify-center transition-all duration-200 hover:scale-110 hover:shadow-[0_0_15px_rgba(6,182,212,0.4)]"
                aria-label="LinkedIn"
              >
                <svg className="w-5 h-5 fill-currentColor" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
              </a>

              {/* Email */}
              <a
                href="mailto:isaivishal.work@gmail.com"
                className="w-11 h-11 rounded-full bg-[#141414] border border-white/10 hover:border-cyan-400 text-gray-300 hover:text-cyan-400 flex items-center justify-center transition-all duration-200 hover:scale-110 hover:shadow-[0_0_15px_rgba(6,182,212,0.4)]"
                aria-label="Email"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </a>

              {/* Phone */}
              <a
                href="tel:+919876543210"
                className="w-11 h-11 rounded-full bg-[#141414] border border-white/10 hover:border-cyan-400 text-gray-300 hover:text-cyan-400 flex items-center justify-center transition-all duration-200 hover:scale-110 hover:shadow-[0_0_15px_rgba(6,182,212,0.4)]"
                aria-label="Phone"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </a>
            </div>
          </motion.div>

          {/* RIGHT COLUMN: CIRCULAR PHOTO FRAME WITH ROTATING HALO & 6 ORBITING SKILLS */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, x: 35 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.85, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex justify-center items-center"
          >
            <div className="relative w-[300px] sm:w-[360px] md:w-[400px] aspect-square flex items-center justify-center">
              
              {/* Outer Rotating Halo Ring (Slow Orbit Animation) */}
              <div className="absolute inset-[-14px] rounded-full border-2 border-transparent border-t-cyan-400 border-r-purple-500 border-b-cyan-300 border-l-blue-600 animate-[spin_16s_linear_infinite] opacity-80 shadow-[0_0_35px_rgba(6,182,212,0.35)]" />
              
              {/* Inner Dashed Ring */}
              <div className="absolute inset-[-5px] rounded-full border border-dashed border-cyan-400/30 animate-[spin_28s_linear_infinite_reverse]" />

              {/* Circular Photo Container with Duotone/Monochrome styling and soft vignette */}
              <div className="relative w-full h-full rounded-full overflow-hidden p-[4px] bg-gradient-to-tr from-cyan-400 via-blue-500 to-purple-600 shadow-[0_0_50px_rgba(6,182,212,0.25)]">
                <div className="w-full h-full rounded-full overflow-hidden bg-[#111111] relative">
                  <img
                    src={imageSrc}
                    alt={name}
                    className="w-full h-full object-cover object-top filter grayscale contrast-110 brightness-95 transition-all duration-700 hover:grayscale-0 hover:scale-105"
                  />
                  {/* Subtle inner vignette shadow */}
                  <div className="absolute inset-0 rounded-full pointer-events-none shadow-[inset_0_0_28px_rgba(10,10,10,0.75)]" />
                </div>
              </div>

              {/* 6 FLOATING ORBITING SKILL BADGES */}
              {ORBIT_SKILLS.map((skill, index) => (
                <motion.div
                  key={skill.name}
                  className={`absolute ${skill.position} z-20`}
                  animate={{
                    y: [0, -6, 0],
                  }}
                  transition={{
                    duration: 3.5 + index * 0.4,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                >
                  <div
                    className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#101010]/90 backdrop-blur-md border border-white/10 text-xs sm:text-sm font-semibold text-gray-200 shadow-lg hover:scale-110 transition-transform cursor-pointer"
                    style={{
                      boxShadow: `0 4px 18px ${skill.glow}`,
                      borderColor: `${skill.color}66`,
                    }}
                  >
                    {skill.icon}
                    <span>{skill.name}</span>
                  </div>
                </motion.div>
              ))}

            </div>
          </motion.div>

        </div>
      </section>

    </div>
  );
}
