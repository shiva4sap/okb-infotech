import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Process from "./components/Process";
import Industries from "./components/Industries";
import Portfolio from "./components/Portfolio";
import FAQ from "./components/FAQ";
import Contact from "./components/Contact";
import ChatbotWidget from "./components/ChatbotWidget";
import WhatsAppWidget from "./components/WhatsAppWidget";
import Footer from "./components/Footer";
import { ArrowUp } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function App() {
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    const stored = localStorage.getItem("okb-theme");
    if (stored) {
      return stored === "dark";
    }
    return false;
  });

  const [selectedService, setSelectedService] = useState<string>("");
  const [activeSection, setActiveSection] = useState<string>("home");
  const [backToTop, setBackToTop] = useState<boolean>(false);

  useEffect(() => {
    const root = document.documentElement;
    if (isDarkMode) {
      root.classList.add("dark");
      localStorage.setItem("okb-theme", "dark");
    } else {
      root.classList.remove("dark");
      localStorage.setItem("okb-theme", "light");
    }
  }, [isDarkMode]);

  useEffect(() => {
    const handleScroll = () => {
      setBackToTop(window.scrollY > 500);

      const sections = ["home", "about", "services", "process", "work", "faq", "contact"];
      const scrollPosition = window.scrollY + 160;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleDarkMode = () => {
    setIsDarkMode((prev) => !prev);
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (!element) return;

    const offset = 88;
    const elementPosition = element.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top: elementPosition, behavior: "smooth" });
    setActiveSection(id);
  };

  return (
    <div
      className={`min-h-screen transition-colors duration-300 w-full overflow-x-hidden select-text ${
        isDarkMode ? "bg-slate-950 text-slate-100" : "bg-slate-50 text-slate-900"
      }`}
      id="okb-app-wrapper"
    >
      <Navbar
        isDarkMode={isDarkMode}
        toggleDarkMode={toggleDarkMode}
        scrollToSection={scrollToSection}
        activeSection={activeSection}
      />

      <main id="main-content-flow" className="w-full">
        <Hero scrollToSection={scrollToSection} />

        <section className="border-y border-slate-200/80 bg-slate-900 text-white" id="ticker-strip">
          <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div className="flex items-center gap-3">
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-200">
                  Business-focused digital solutions for startups and SMEs
                </p>
              </div>
              <button
                onClick={() => scrollToSection("contact")}
                className="inline-flex w-fit items-center justify-center rounded-lg border border-white/15 bg-white/5 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.18em] text-white transition hover:bg-white/10"
              >
                Book a Free Consultation
              </button>
            </div>
          </div>
        </section>

        <About />
        <Services scrollToSection={scrollToSection} setSelectedService={setSelectedService} />
        <Process />
        <Industries />
        <Portfolio />
        <FAQ />
        <Contact selectedService={selectedService} selectedPackage="" />
      </main>

      <Footer scrollToSection={scrollToSection} />
      <ChatbotWidget />
      <WhatsAppWidget />

      <AnimatePresence>
        {backToTop && (
          <motion.button
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 15 }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="fixed bottom-6 left-6 z-40 rounded-full border border-slate-200 bg-white p-3.5 text-slate-900 shadow-xl transition hover:scale-105 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
            title="Back to Top"
            id="back-to-top-btn"
          >
            <ArrowUp className="h-4 w-4" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
export { App };
