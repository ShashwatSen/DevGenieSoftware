export const company = {
  name: "Dev Genie Software",
  tagline: "A Trustworthy IT Solution House",
  phone: "+91-9717778537",
};

type Link = [slug: string, label: string];
export const nav: { title: string; links: Link[] }[] = [
  {
    title: "Software",
    links: [
      ["software-development", "Software Development"],
      ["desktop-application-development", "Desktop Applications"],
      ["software-maintenance-support", "Maintenance & Support"],
      ["mobile-solutions", "Mobility Solutions"],
      ["IOS-apps-development", "iOS App Development"],
      ["Turnkey-projects", "Turnkey Projects"],
    ],
  },
  {
    title: "Web",
    links: [
      ["website-design-development", "Website Design & Development"],
      ["custom-website-design", "Custom Website Design"],
      ["content-managment", "Content Management"],
      ["e-commerce-solutions", "E-commerce Solutions"],
      ["payment-gateway", "Payment Gateway"],
      ["Streaming", "Live Streaming"],
      ["search-engine-optimization", "Search Engine Optimization"],
      ["Interne-marketing", "Internet Marketing"],
      ["Web-promotion", "Web Promotion"],
      ["corporate-presentations", "Corporate Presentations"],
    ],
  },
  {
    title: "Hosting",
    links: [
      ["web-hosting", "Web Hosting"],
      ["Linux-Plans", "Linux Plans"],
      ["windows-plans", "Windows Plans"],
      ["Java-plans", "Java Plans"],
      ["Dual-hosting-plans", "Dual Hosting Plans"],
      ["Corporate-plans", "Corporate Plans"],
      ["domain-registration", "Domain Registration"],
      ["corporate-mailing-solutions", "Corporate Mailing"],
    ],
  },
  {
    title: "Products",
    links: [
      ["products", "All Products"],
      ["aims", "AIMS PLUS School Management"],
      ["cons-tech", "Cons-Tech"],
      ["accounting-software", "Accounting Software"],
      ["hotel-management", "Hotel Management"],
    ],
  },
  {
    title: "Company",
    links: [
      ["about", "About"],
      ["Clients", "Clients"],
      ["Careers", "Careers"],
      ["Current-openings", "Current Openings"],
      ["Submit-Resume", "Submit Resume"],
      ["contact", "Contact"],
      ["disclaimer", "Disclaimer"],
    ],
  },
];
export const allLinks = nav.flatMap((g) => g.links);

export const services: [string, string, string][] = [
  [
    "website-design-development",
    "Website Designing & Development",
    "Web page design is one of the most important criteria for a website, with content as its king.",
  ],
  [
    "software-development",
    "Software Development",
    "Base software products we have developed to meet a competitive software market.",
  ],
  [
    "web-hosting",
    "Web Hosting Solutions",
    "Web hosting is what gives any business its existence on an online platform.",
  ],
  [
    "e-commerce-solutions",
    "E-commerce Solutions",
    "Online shopping is one of the growing trends in the market.",
  ],
  [
    "search-engine-optimization",
    "Search Engine Optimization",
    "Promoting your business online is the reason for creating a website.",
  ],
  [
    "domain-registration",
    "Domain Registration",
    "All kinds of domain registration services from an authorised registrar partner.",
  ],
  [
    "Interne-marketing",
    "Internet Marketing",
    "A website alone is not enough for a strong online presence and new business.",
  ],
];
