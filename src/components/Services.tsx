import React, { useState } from "react";
import { 
  Laptop, ShoppingBag, Code, Smartphone, MessageSquare, Bot, 
  Database, Settings, Check, ArrowRight 
} from "lucide-react";
import { SERVICES } from "../data";
import { Service } from "../types";
import { motion, AnimatePresence } from "motion/react";

interface ServicesProps {
  scrollToSection: (id: string) => void;
  setSelectedService: (serviceName: string) => void;
}

export default function Services({ scrollToSection, setSelectedService }: ServicesProps) {
  const [activeTab, setActiveTab] = useState<string>("all");
  const [showAllServices, setShowAllServices] = useState(false);

  const categories = [
    { label: "All Solutions", id: "all" },
    { label: "Web & Mobile Platforms", id: "web-app" },
    { label: "AI & WhatsApp Automations", id: "automation" },
    { label: "Enterprise Systems", id: "enterprise" },
  ];

  // Map string categories to specific icon components directly
  const iconMap: Record<string, React.ComponentType<any>> = {
    "web-dev": Laptop,
    "ecommerce": ShoppingBag,
    "web-apps": Code,
    "mobile-apps": Smartphone,
    "whatsapp-auto": MessageSquare,
    "ai-chatbots": Bot,
    "crm-erp": Database,
    "support-maintenance": Settings,
  };

  const filteredServices = activeTab === "all" 
    ? SERVICES 
    : SERVICES.filter(s => s.category === activeTab);
  const featuredServiceIds = ["web-dev", "ecommerce", "whatsapp-auto"];
  const visibleServices =
    activeTab === "all" && !showAllServices
      ? filteredServices.filter((service) => featuredServiceIds.includes(service.id))
      : filteredServices;

  const handleInquire = (title: string) => {
    setSelectedService(title);
    scrollToSection("contact");
  };

  return (
    <section
      id="services"
      className="border-t border-slate-200 bg-slate-50 py-16 transition-colors duration-300 dark:border-slate-800 dark:bg-slate-900/40 sm:py-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mx-auto mb-9 max-w-3xl space-y-3 text-center" id="services-header-container">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-sky-700 dark:text-sky-400">
            What we do
          </span>
          <h2 className="font-display text-3xl font-semibold tracking-[-0.035em] text-slate-950 sm:text-4xl dark:text-white">
            The right digital support, without the noise.
          </h2>
          <p className="text-sm leading-6 text-slate-600 dark:text-slate-300">
            Practical websites, software, and automation selected around what your team actually needs.
          </p>
        </div>

        {/* Categories Tab Selector */}
        <div className="mb-8 flex flex-wrap items-center justify-center gap-2" id="services-tab-row">
          {categories.map((c) => (
            <button
              key={c.id}
              onClick={() => {
                setActiveTab(c.id);
                setShowAllServices(false);
              }}
              className={`rounded-lg px-4 py-2 text-xs font-semibold transition-all cursor-pointer ${
                activeTab === c.id
                  ? "bg-gradient-to-r from-sky-600 to-indigo-600 text-white shadow-md shadow-sky-500/10"
                  : "bg-white dark:bg-slate-950 text-slate-650 dark:text-slate-300 border border-slate-200/50 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-900"
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>

        {/* Responsive Service Cards Grid Layout */}
        <motion.div 
          layout
          className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
          id="services-cards-grid"
        >
          <AnimatePresence mode="popLayoutContainer">
            {visibleServices.map((service) => {
              const IconComponent = iconMap[service.id] || Laptop;
              return (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.4 }}
                  key={service.id}
                  className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 text-left transition duration-300 hover:-translate-y-1 hover:border-slate-300 hover:shadow-lg dark:border-slate-800 dark:bg-slate-950/60 dark:hover:border-slate-700 dark:hover:shadow-sky-900/5"
                >
                  <div className="space-y-4">
                    {/* Top row: Icon & Pricetag */}
                    <div className="flex items-start justify-between">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-sky-50 text-sky-700 transition group-hover:bg-sky-100 dark:bg-sky-950/60 dark:text-sky-300 dark:group-hover:bg-sky-950">
                        <IconComponent className="h-5 w-5" />
                      </div>
                      <div className="px-3 py-1 rounded-full bg-slate-50 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800">
                        <span className="font-mono text-[10px] font-bold text-slate-500 dark:text-slate-400">
                          {service.startingPrice}
                        </span>
                      </div>
                    </div>

                    {/* Title & Description */}
                    <div>
                      <h3 className="font-display text-lg font-semibold text-slate-900 transition-colors group-hover:text-sky-700 dark:text-white dark:group-hover:text-sky-400">
                        {service.title}
                      </h3>
                      <p className="mt-2 text-sm leading-5 text-slate-600 dark:text-slate-400">
                        {service.description}
                      </p>
                    </div>

                    {/* Key Benefits Items */}
                    <div className="space-y-1.5 border-t border-slate-100 pt-3 dark:border-slate-900">
                      {service.benefits.map((benefit, idx) => (
                        <div key={idx} className="flex items-start gap-2 text-xs text-slate-700 dark:text-slate-350 font-medium">
                          <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                          <span>{benefit}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Booking Link */}
                  <div className="mt-4 pt-2">
                    <button
                      onClick={() => handleInquire(service.title)}
                      className="inline-flex items-center gap-2 text-xs font-semibold text-slate-600 transition hover:text-sky-700 dark:text-slate-300 dark:hover:text-sky-400"
                    >
                      Ask about this service
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {activeTab === "all" && filteredServices.length > 4 && (
          <div className="mt-6 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAllServices((showing) => !showing)}
              aria-expanded={showAllServices}
              className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-slate-500 hover:bg-white dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-900"
            >
              {showAllServices ? "Show fewer services" : `View all ${filteredServices.length} services`}
            </button>
          </div>
        )}

      </div>
    </section>
  );
}
