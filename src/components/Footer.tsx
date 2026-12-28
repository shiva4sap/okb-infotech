import React from "react";

interface FooterProps {
  scrollToSection: (id: string) => void;
}

export default function Footer({ scrollToSection }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-800 bg-slate-950 pb-10 pt-16 text-slate-300" id="footer-section">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <button onClick={() => scrollToSection("home")} className="flex items-center gap-3 text-left">
              <img src="/OKB.png" alt="OKB INFOTECH Logo" className="h-10 w-10 rounded-lg object-contain" referrerPolicy="no-referrer" />
              <div>
                <span className="font-display text-base font-black tracking-tight text-white">OKB INFOTECH</span>
                <p className="mt-0.5 text-[8px] font-bold uppercase tracking-[0.2em] text-sky-400">Business Technology</p>
              </div>
            </button>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-slate-400">
              We help businesses build practical digital experiences, improve operational workflows, and create more dependable customer journeys.
            </p>
          </div>

          <div className="md:col-span-3">
            <h4 className="text-[11px] font-bold uppercase tracking-[0.22em] text-slate-200">Explore</h4>
            <ul className="mt-5 space-y-3 text-sm text-slate-400">
              {[
                ["Home", "home"],
                ["Services", "services"],
                ["Our Work", "work"],
                ["LOB", "lob"],
                ["FAQ", "faq"],
                ["Contact", "contact"],
              ].map(([label, id]) => (
                <li key={id}>
                  <button onClick={() => scrollToSection(id)} className="transition hover:text-sky-300">
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h4 className="text-[11px] font-bold uppercase tracking-[0.22em] text-slate-200">Contact</h4>
            <ul className="mt-5 space-y-3 text-sm text-slate-400">
              <li>
                <a href="mailto:admin@okbit.in" className="transition hover:text-sky-300">admin@okbit.in</a>
              </li>
              <li>
                <a href="tel:+919063523880" className="transition hover:text-sky-300">+91 9063523880</a>
              </li>
              <li>
                <a href="https://wa.me/919063523880" target="_blank" rel="noreferrer" className="transition hover:text-sky-300">
                  WhatsApp chat
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 h-px bg-slate-800" />

        <div className="mt-6 flex flex-col gap-3 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <div>© {currentYear} OKB INFOTECH. All rights reserved.</div>
          <div className="flex items-center gap-4">
            <button onClick={() => scrollToSection("faq")} className="transition hover:text-sky-300">FAQ</button>
            <a href="mailto:admin@okbit.in" className="transition hover:text-sky-300">Support</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
export { Footer };
