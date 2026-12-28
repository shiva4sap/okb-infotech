import { Service, PricingPackage, Testimonial, Project, FAQItem, Industry, TimelineEvent } from "./types";

// IMPORTANT: Replace the sample data below with verified OKB client details, project outcomes,
// and testimonials before publishing. These placeholders are intentionally neutral and do not claim
// fabricated business results or real customer work.

export const SERVICES: Service[] = [
  {
    id: "web-dev",
    title: "Website Development",
    description: "Professional websites and landing pages designed for trust, clear messaging, and smooth lead generation.",
    benefits: ["Business-first layout design", "Responsive mobile experience", "Clear calls to action"],
    startingPrice: "₹9,999 onward",
    category: "web-app",
  },
  {
    id: "ecommerce",
    title: "E-commerce Platforms",
    description: "Online stores and catalog experiences built to support selling, enquiries, and repeat customer journeys.",
    benefits: ["Simple product browsing", "Order and inquiry workflows", "Conversion-focused UX"],
    startingPrice: "₹19,999 onward",
    category: "web-app",
  },
  {
    id: "web-apps",
    title: "Web Applications",
    description: "Custom digital tools for operations, internal workflows, and online customer experiences.",
    benefits: ["Secure user access", "Role-driven workflows", "Flexible business logic"],
    startingPrice: "₹34,999 onward",
    category: "web-app",
  },
  {
    id: "mobile-apps",
    title: "Mobile App Solutions",
    description: "App experiences designed for faster engagement, service delivery, and user convenience on mobile devices.",
    benefits: ["Cross-platform delivery", "Customer-friendly flows", "Responsive support"],
    startingPrice: "₹44,999 onward",
    category: "web-app",
  },
  {
    id: "whatsapp-auto",
    title: "WhatsApp Automation",
    description: "Automated customer communication and enquiry handling through WhatsApp Business workflows.",
    benefits: ["Lead capture automation", "Quick replies", "Business communication workflows"],
    startingPrice: "₹14,999 onward",
    category: "automation",
  },
  {
    id: "ai-chatbots",
    title: "AI Chatbots",
    description: "Assistive chat experiences for FAQs, lead qualification, and support workflows.",
    benefits: ["Support across hours", "Qualify incoming leads", "Escalation to human teams"],
    startingPrice: "₹19,999 onward",
    category: "automation",
  },
  {
    id: "crm-erp",
    title: "CRM & ERP Solutions",
    description: "Tailored business management systems for operations, team coordination, and customer lifecycle tracking.",
    benefits: ["Process visibility", "Custom reporting", "Team collaboration"],
    startingPrice: "₹39,999 onward",
    category: "enterprise",
  },
  {
    id: "support-maintenance",
    title: "Maintenance & Support",
    description: "Reliable support for performance, maintenance, feature updates, and ongoing business continuity.",
    benefits: ["Ongoing technical care", "Performance monitoring", "Issue resolution"],
    startingPrice: "₹4,999 / month",
    category: "enterprise",
  }
];

export const PACKAGES: PricingPackage[] = [
  {
    id: "starter",
    name: "Starter Package",
    price: "₹9,999",
    description: "A straightforward package for businesses that need a credible online presence and a clean inquiry flow.",
    features: [
      "Up to 5 service pages",
      "Responsive mobile design",
      "Basic SEO setup",
      "Contact form and WhatsApp CTA",
      "Launch support"
    ],
    ctaText: "Get Started"
  },
  {
    id: "business",
    name: "Business Package",
    price: "₹24,999",
    description: "Built for growth-focused companies needing business automation, stronger communication, and a more capable online experience.",
    features: [
      "Customized business website",
      "Lead management workflows",
      "WhatsApp integration support",
      "Admin dashboard setup",
      "Priority support"
    ],
    ctaText: "Choose Business",
    isPopular: true
  },
  {
    id: "premium",
    name: "Premium Automation Pack",
    price: "₹49,999",
    description: "A tailored digital systems package for teams managing more complex operations, customer flows, and internal processes.",
    features: [
      "Custom app development",
      "CRM or ERP workflow design",
      "Automation across operations",
      "Integrations and dashboards",
      "Extended support"
    ],
    ctaText: "Request Quote"
  }
];

export const INDUSTRIES: Industry[] = [
  {
    id: "business-services",
    name: "Business Services",
    description: "Professional service businesses benefit from clearer websites, enquiry flows, and better operational visibility.",
    iconName: "BriefcaseBusiness"
  },
  {
    id: "retail",
    name: "Retail & E-commerce",
    description: "Storefronts and order experiences built to support customer trust and repeat business.",
    iconName: "ShoppingBag"
  },
  {
    id: "healthcare",
    name: "Healthcare & Clinics",
    description: "Appointment, enquiry, and patient communication flows that reduce friction and improve service quality.",
    iconName: "HeartPulse"
  },
  {
    id: "education",
    name: "Education & Institutes",
    description: "Digital information systems and enquiry journeys that help students and families connect faster.",
    iconName: "GraduationCap"
  },
  {
    id: "hospitality",
    name: "Hospitality & Food",
    description: "Customer-first experiences for menus, bookings, and engagement across digital channels.",
    iconName: "Utensils"
  },
  {
    id: "manufacturing",
    name: "Manufacturing",
    description: "Operational tools and workflow systems that bring business processes together with more visibility.",
    iconName: "Factory"
  },
  {
    id: "real-estate",
    name: "Real Estate",
    description: "Property listings and enquiry systems designed around clear customer journeys and lead handling.",
    iconName: "Building2"
  },
  {
    id: "community",
    name: "Associations & Communities",
    description: "Membership portals, notices, and communication workflows that keep stakeholders informed and connected.",
    iconName: "Users"
  }
];

export const TIMELINE: TimelineEvent[] = [
  {
    year: "Discovery",
    title: "Understand the business need",
    description: "We begin by reviewing your workflows, customer journey, and the practical business problems you want to solve."
  },
  {
    year: "Planning",
    title: "Define the right solution",
    description: "We map the scope, user flows, project priorities, and technology choices so the solution fits the business clearly."
  },
  {
    year: "Delivery",
    title: "Build and launch with care",
    description: "We design, develop, test, and support the launch so that the final product is stable, usable, and ready for business use."
  }
];

export const LIVE_PROJECTS: Project[] = [
  {
    id: "pawmitra",
    clientName: "PawMitra",
    clientCompany: "PawMitra",
    projectTitle: "PawMitra",
    projectDescription: "Pet hosting platform that connects pet owners with verified local hosts for trusted, home-like care and daily updates.",
    status: "live",
    industry: "Pet Services",
    servicesProvided: ["Website design", "UX structure", "Digital platform presence"],
    technology: ["Website", "Responsive design", "User experience"],
    clientLogo: "/images/pawmitra.png",
    websiteUrl: "https://pawmitra.online",
    liveUrl: "https://pawmitra.online",
    category: "Website / Digital Platform",
    summary: "Verified local pet host marketplace with a user-friendly booking experience.",
    testimonial: "",
    testimonialAuthor: "",
    testimonialRole: "",
    featured: true,
    confidential: false,
  },
  {
    id: "pavan-events",
    clientName: "Pavan Events",
    clientCompany: "Pavan Events",
    projectTitle: "Pavan Events",
    projectDescription: "A digital home for singer and event performer Annamayya Pavan, with a clear path for event enquiries.",
    status: "live",
    industry: "Events",
    servicesProvided: ["Business website", "Digital presence", "Inquiry flow"],
    technology: ["Website", "Responsive design", "Business enquiry"],
    clientLogo: "/images/pavan-events.png",
    websiteUrl: "https://annamayyapavan.in",
    liveUrl: "https://annamayyapavan.in",
    category: "Event / Business Website",
    summary: "Professional event website and online business presence.",
    testimonial: "",
    testimonialAuthor: "",
    testimonialRole: "",
    confidential: false,
  },
  {
    id: "devacea",
    clientName: "Devacea Global Solutions LLP",
    clientCompany: "Devacea Global Solutions LLP",
    projectTitle: "Devacea Global Solutions LLP",
    projectDescription: "Corporate website for an SAP consulting and digital transformation company focused on implementation, resource augmentation, and business transformation support.",
    status: "live",
    industry: "Technology Consulting",
    servicesProvided: ["Corporate website", "B2B positioning", "Service clarity"],
    technology: ["Website", "Responsive design", "Business messaging"],
    clientLogo: "/images/devacea.png",
    websiteUrl: "https://devacea.in",
    liveUrl: "https://devacea.in",
    category: "Corporate / Business Website",
    summary: "SAP consulting and transformation brand website with clear service positioning.",
    testimonial: "",
    testimonialAuthor: "",
    testimonialRole: "",
    confidential: false,
  },
  {
    id: "slabguardz",
    clientName: "SlabGuardz",
    clientCompany: "SlabGuardz",
    projectTitle: "SlabGuardz",
    projectDescription: "An online store for graded trading-card protection, including precision-fit bumpers, UV-resistant acrylic displays, and collector accessories.",
    status: "live",
    industry: "E-commerce",
    servicesProvided: ["E-commerce storefront", "Product catalog", "Sales-channel integration"],
    technology: ["React", "TypeScript", "Hostinger Ecommerce"],
    clientLogo: "/images/slabguardz.png",
    websiteUrl: "https://slabguardz.in",
    liveUrl: "https://slabguardz.in",
    category: "E-commerce / Collector products",
    summary: "A collector-focused storefront for protection and display products.",
    testimonial: "",
    testimonialAuthor: "",
    testimonialRole: "",
    featured: true,
    confidential: false,
  }
];

export const PROJECTS_IN_PIPELINE: Project[] = [
  {
    id: "pipeline-01",
    clientName: "",
    clientCompany: "",
    projectTitle: "Pipeline Project 01",
    projectDescription: "",
    status: "in-development",
    industry: "",
    servicesProvided: ["Website development", "Business workflow support"],
    technology: ["To be confirmed"],
    projectImage: "",
    websiteUrl: "",
    liveUrl: "",
    category: "In Development",
    summary: "Project details will be added as the scope is finalised.",
    testimonial: "",
    testimonialAuthor: "",
    testimonialRole: "",
    featured: false,
    confidential: true,
  },
  {
    id: "pipeline-02",
    clientName: "",
    clientCompany: "",
    projectTitle: "Pipeline Project 02",
    projectDescription: "",
    status: "in-development",
    industry: "",
    servicesProvided: ["Digital solution design", "Operational support"],
    technology: ["To be confirmed"],
    projectImage: "",
    websiteUrl: "",
    liveUrl: "",
    category: "In Development",
    summary: "Project details will be added as the scope is finalised.",
    testimonial: "",
    testimonialAuthor: "",
    testimonialRole: "",
    featured: false,
    confidential: true,
  },
  {
    id: "pipeline-03",
    clientName: "",
    clientCompany: "",
    projectTitle: "Pipeline Project 03",
    projectDescription: "",
    status: "in-development",
    industry: "",
    servicesProvided: ["Custom digital build", "Business process support"],
    technology: ["To be confirmed"],
    projectImage: "",
    websiteUrl: "",
    liveUrl: "",
    category: "In Development",
    summary: "Project details will be added as the scope is finalised.",
    testimonial: "",
    testimonialAuthor: "",
    testimonialRole: "",
    featured: false,
    confidential: true,
  }
];

export const PORTFOLIO_PROJECTS: Project[] = [...LIVE_PROJECTS, ...PROJECTS_IN_PIPELINE];

export const TESTIMONIALS: Testimonial[] = [];

export const FAQS: FAQItem[] = [
  {
    question: "What kinds of businesses do you work with?",
    answer: "We work with startups, SMEs, service businesses, retail brands, and organizations that need practical digital tools and a stronger online presence."
  },
  {
    question: "Can you build a custom business website or application?",
    answer: "Yes. We help create custom websites, web applications, automation workflows, CRM or ERP support, and digital process improvements based on your exact business requirements."
  },
  {
    question: "Can you help with WhatsApp or automation workflows?",
    answer: "Yes. We can support customer communication flows, enquiry automation, and practical business-process automation using WhatsApp and related integrations."
  },
  {
    question: "Do you provide support after launch?",
    answer: "Yes. We provide ongoing support and maintenance for projects that need updates, troubleshooting, or further feature improvements after launch."
  },
  {
    question: "How do I request a consultation?",
    answer: "You can use the contact form on this page or email us directly at admin@okbit.in. We will discuss your requirements and recommend the most suitable path."
  }
];

export const CHATBOT_PRESET_OPTIONS = [
  { id: "services", text: "What services do you provide?" },
  { id: "packages", text: "Can I see your packages?" },
  { id: "booking", text: "How do I book a consultation?" },
  { id: "custom", text: "I need a custom solution" }
];

export const CHATBOT_RESPONSES: Record<string, string> = {
  welcome: "Hello, I’m the OKB INFOTECH assistant. I can help you understand our services, pricing, and how we can support your business requirements.",
  services: "We provide website design, e-commerce solutions, custom web apps, CRM or ERP support, WhatsApp automation, AI chatbot integrations, and ongoing maintenance.",
  packages: "Our packages are designed to match different project needs, from a simple website to more advanced business solutions. You can review them in the Packages section or ask us for a tailored quote.",
  booking: "You can book a free consultation using the contact form, or send your requirements to admin@okbit.in. We’ll respond with the next steps.",
  custom: "We can help with custom business workflows, website enhancements, operations dashboards, and automation projects. Share your requirements and we’ll guide the best-fit solution."
};
