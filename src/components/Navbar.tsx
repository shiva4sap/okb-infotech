import React, { useState, useEffect } from "react";
import { Menu, X, Sun, Moon } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface NavbarProps {
  isDarkMode: boolean;
  toggleDarkMode: () => void;
  scrollToSection: (id: string) => void;
  activeSection: string;
}

export default function Navbar({
  isDarkMode,
  toggleDarkMode,
  scrollToSection,
  activeSection,
}: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Home", id: "home" },
    { label: "About", id: "about" },
    { label: "Services", id: "services" },
    { label: "Our Work", id: "work" },
    { label: "FAQ", id: "faq" },
    { label: "Contact", id: "contact" },
  ];

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      id="navbar-container"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-slate-200/60 bg-white/80 backdrop-blur-md shadow-sm dark:border-slate-800 dark:bg-slate-950/70"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between py-4">
          <button
            onClick={() => scrollToSection("home")}
            className="flex items-center gap-3 text-left"
            id="nav-logo"
          >
            <img
              src="/OKB.png"
              alt="OKB INFOTECH Logo"
              className="h-10 w-10 rounded-lg object-contain"
              referrerPolicy="no-referrer"
            />
            <div>
              <span className="font-display text-lg font-extrabold tracking-tight text-slate-900 dark:text-white">
                OKB INFOTECH
              </span>
              <p className="mt-0.5 text-[9px] font-bold uppercase tracking-[0.22em] text-sky-600 dark:text-sky-400">
                Business Technology
              </p>
            </div>
          </button>

          <nav className="hidden items-center gap-1 lg:flex" id="desktop-nav">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className={`relative rounded-lg px-4 py-2 text-sm font-semibold transition ${
                  activeSection === link.id
                    ? "text-sky-600 dark:text-sky-400"
                    : "text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
                }`}
              >
                {link.label}
                {activeSection === link.id && (
                  <motion.div
                    layoutId="activeIndicator"
                    className="absolute -bottom-1 left-3 right-3 h-0.5 rounded-full bg-sky-500"
                    transition={{ type: "spring", stiffness: 360, damping: 28 }}
                  />
                )}
              </button>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex" id="nav-actions">
            <button
              onClick={toggleDarkMode}
              className="rounded-xl border border-slate-200 bg-white p-2.5 text-slate-700 transition hover:border-slate-300 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
              title="Toggle theme"
              id="theme-toggle-btn"
            >
              {isDarkMode ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4 text-slate-700" />}
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className="rounded-xl bg-sky-600 px-5 py-2.5 text-[11px] font-bold uppercase tracking-[0.18em] text-white shadow-lg shadow-sky-600/15 transition hover:bg-sky-500"
              id="nav-consult-cta"
            >
              Book a Free Consultation
            </button>
          </div>

          <div className="flex items-center gap-3 lg:hidden" id="nav-mobile-trigger-container">
            <button
              onClick={toggleDarkMode}
              className="rounded-lg border border-slate-200 bg-white p-2 text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
              id="mobile-theme-toggle-btn"
            >
              {isDarkMode ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4" />}
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="rounded-lg border border-slate-200 bg-white p-2 text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
              aria-label="Toggle menu"
              id="mobile-menu-btn"
            >
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950 lg:hidden"
            id="mobile-drawer"
          >
            <div className="space-y-2 px-4 pb-6 pt-3">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => {
                    setIsOpen(false);
                    scrollToSection(link.id);
                  }}
                  className={`block w-full rounded-xl px-4 py-3 text-left text-base font-medium transition ${
                    activeSection === link.id
                      ? "bg-sky-50 text-sky-700 dark:bg-sky-950/40 dark:text-sky-300"
                      : "text-slate-600 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-900"
                  }`}
                >
                  {link.label}
                </button>
              ))}
              <button
                onClick={() => {
                  setIsOpen(false);
                  scrollToSection("contact");
                }}
                className="mt-2 w-full rounded-xl bg-sky-600 px-4 py-3 text-center text-[11px] font-bold uppercase tracking-[0.18em] text-white"
              >
                Book a Free Consultation
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
