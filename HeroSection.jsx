import React, { useState } from "react";
import { motion } from "framer-motion";

/**
 * Modern Dark-Themed Portfolio Hero Section & Navbar
 * Tech Stack: React + Tailwind CSS + Framer Motion
 */

export default function HeroSection({
  name = "Isai Vishal",
  role = "Fullstack Web Developer",
  location = "Indonesia",
  imageSrc = "assets/images/developer_portrait.jpg",
  onContactClick = () => {},
  onDownloadCvClick = () => {},
}) {
  const [activeNav, setActiveNav] = useState("Home");
  const [isDarkMode, setIsDarkMode] = useState(true);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Portfolio", href: "#portfolio" },
    { name: "Certificates", href: "#certificates" },
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white font-sans selection:bg-teal-500/30 selection:text-white relative overflow-hidden">
      
      {/* ====================================================================
          1. STICKY NAVBAR
          ==================================================================== */}
      <header className="sticky top-0 z-50 w-full bg-[#0a0a0a]/80 backdrop-blur-md border-b border-white/10 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          
          {/* Left: Logo / Avatar Icon */}
          <div className="flex items-center gap-3">
            <a href="#home" className="group flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-green-400 via-teal-400 to-purple-500 p-[1.5px] transition-transform duration-300 group-hover:scale-105 shadow-md shadow-teal-500/20">
                <div className="w-full h-full bg-[#111111] rounded-[10px] flex items-center justify-center font-mono font-bold text-sm text-teal-400">
                  IV
                </div>
              </div>
              <span className="font-semibold text-lg tracking-tight hidden sm:inline-block text-white group-hover:text-teal-400 transition-colors">
                {name}
              </span>
            </a>
          </div>

          {/* Center: Nav Links */}
          <nav className="hidden md:flex items-center gap-1 bg-[#141414] px-4 py-1.5 rounded-full border border-white/5">
            {navLinks.map((link) => {
              const isActive = activeNav === link.name;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setActiveNav(link.name)}
                  className={`px-4 py-1.5 text-sm font-medium rounded-full transition-all duration-200 relative ${
                    isActive
                      ? "text-white bg-blue-600 shadow-md shadow-blue-500/25"
                      : "text-gray-400 hover:text-white hover:bg-white/5"
                  }`}
                >
                  {link.name}
                </a>
              );
            })}
          </nav>

          {/* Right: Contact Me Button + Sun Toggle Icon */}
          <div className="flex items-center gap-4">
            <button
              onClick={onContactClick}
              className="px-5 py-2 rounded-full bg-white text-[#0a0a0a] font-semibold text-sm hover:bg-gray-200 transition-all duration-300 shadow-md hover:shadow-lg hover:scale-105 active:scale-95"
            >
              Contact Me
            </button>

            {/* Light/Dark Mode Toggle (Sun Icon) */}
            <button
              onClick={() => setIsDarkMode(!isDarkMode)}
              className="p-2.5 rounded-full bg-[#161616] text-gray-400 hover:text-amber-400 hover:bg-[#202020] border border-white/10 transition-colors duration-200"
              aria-label="Toggle theme"
            >
              {/* Sun Icon */}
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2"
              >
                <circle cx="12" cy="12" r="5" />
                <line x1="12" y1="1" x2="12" y2="3" />
                <line x1="12" y1="21" x2="12" y2="23" />
                <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                <line x1="1" y1="12" x2="3" y2="12" />
                <line x1="21" y1="12" x2="23" y2="12" />
                <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
                <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
              </svg>
            </button>
          </div>

        </div>
      </header>

      {/* ====================================================================
          2. HERO SECTION
          ==================================================================== */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-24 md:pt-20 md:pb-32 flex items-center min-h-[calc(100vh-5rem)]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center w-full">
          
          {/* Left Column: Text & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col items-start space-y-6"
          >
            {/* Availability Pill Badge */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#151515] border border-white/10 text-xs font-medium text-gray-300 shadow-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
              Available for new projects
            </div>

            {/* Large Bold Heading */}
            <div className="space-y-1">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
                Hi, I'm
              </h1>
              <div className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight bg-gradient-to-r from-green-400 via-teal-400 to-purple-500 bg-clip-text text-transparent leading-tight py-1">
                {name}
              </div>
            </div>

            {/* Subtext Paragraph */}
            <p className="text-base sm:text-lg text-gray-400 max-w-xl leading-relaxed">
              A <strong className="text-white font-semibold">{role}</strong> based in {location}. I craft accessible, pixel-perfect, and performant web experiences using modern technologies.
            </p>

            {/* Two CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              {/* Primary: White pill button */}
              <a
                href="#contact"
                onClick={onContactClick}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white text-[#0a0a0a] font-bold text-sm sm:text-base hover:bg-gray-200 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105 active:scale-95 group"
              >
                <span>Contact Me</span>
                <span className="group-hover:translate-x-1 transition-transform duration-200">
                  →
                </span>
              </a>

              {/* Secondary: Ghost button */}
              <button
                onClick={onDownloadCvClick}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-gray-300 hover:text-white bg-transparent hover:bg-white/5 border border-white/10 hover:border-white/20 transition-all duration-200 text-sm sm:text-base font-medium"
              >
                <span>Download CV</span>
                <span>⬇</span>
              </button>
            </div>
          </motion.div>

          {/* Right Column: Glowing Border Image Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[380px] sm:max-w-[420px] aspect-square">
              
              {/* Glowing Gradient Backdrop / Shadow */}
              <div
                className="absolute -inset-1 rounded-[2rem] bg-gradient-to-br from-green-400 via-teal-500 to-purple-600 opacity-60 blur-xl transition-all duration-500 group-hover:opacity-100"
                style={{
                  boxShadow:
                    "-10px -10px 30px rgba(52, 211, 153, 0.3), 10px 10px 30px rgba(168, 85, 247, 0.3)",
                }}
              />

              {/* Main Rounded Container with Glowing Gradient Border */}
              <div className="relative h-full w-full rounded-[2rem] p-[3px] bg-gradient-to-br from-green-400 via-teal-400 to-purple-600 shadow-2xl">
                <div className="h-full w-full rounded-[1.85rem] overflow-hidden bg-[#111111] relative">
                  
                  {/* Photo of person with arms crossed */}
                  <img
                    src={imageSrc}
                    alt={name}
                    className="h-full w-full object-cover object-center transform hover:scale-105 transition-transform duration-700 ease-out"
                  />

                  {/* Floating Cursor / Pointer Badge in Top-Right Corner */}
                  <div className="absolute top-4 right-4 z-20 flex items-center justify-center w-10 h-10 rounded-xl bg-black/60 backdrop-blur-md border border-white/20 text-teal-400 shadow-lg shadow-black/50 transform hover:scale-110 transition-transform">
                    {/* Modern Vector Pointer Cursor Icon */}
                    <svg
                      className="w-5 h-5 text-teal-400 fill-teal-400/20"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M3 3l7.07 16.97 2.51-7.39 7.39-2.51L3 3z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M13 13l6 6"
                      />
                    </svg>
                  </div>

                </div>
              </div>

            </div>
          </motion.div>

        </div>
      </section>

    </div>
  );
}
