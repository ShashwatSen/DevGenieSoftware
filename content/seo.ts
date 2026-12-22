import type { Metadata } from "next";

export const SITE = "https://dgstonline.com";
export const seo: Record<string, [string, string]> = {
  "": [
    "Web Design & Software Company in Delhi",
    "Dev Genie builds websites, software and ERP products and offers web hosting and domains for schools, construction firms and businesses.",
  ],
  "software-development": [
    "Software Development Company in Delhi",
    "Custom software development from Dev Genie, plus our own products for schools, construction, hotels and accounting.",
  ],
  "desktop-application-development": [
    "Desktop Application Development",
    "Desktop applications built around your business requirements by Dev Genie, Delhi.",
  ],
  "software-maintenance-support": [
    "Software Maintenance & Support",
    "Software support and maintenance from Dev Genie, with updates, new releases and remote technical help.",
  ],
  "mobile-solutions": [
    "Enterprise Mobility Solutions",
    "Mobility solutions for businesses from Dev Genie.",
  ],
  "IOS-apps-development": [
    "iOS App Development in Delhi",
    "iPhone and iPad app development services from Dev Genie.",
  ],
  "Turnkey-projects": [
    "Turnkey IT Projects",
    "End-to-end IT project delivery from Dev Genie, from requirements to support.",
  ],
  "website-design-development": [
    "Website Design & Development in Delhi",
    "Website design and development for businesses in Delhi and across India by Dev Genie.",
  ],
  "custom-website-design": [
    "Custom Website Design",
    "Websites designed around your brand, content and audience.",
  ],
  "content-managment": [
    "Content Management & Blog Design",
    "Custom blog design and WordPress development and e-commerce integration.",
  ],
  "e-commerce-solutions": [
    "E-commerce Website Development",
    "Online store and e-commerce solutions from Dev Genie.",
  ],
  "payment-gateway": [
    "Payment Gateway Integration",
    "Accept online payments with payment gateway solutions for your website.",
  ],
  Streaming: [
    "Live Streaming Services",
    "Live streaming solutions for events and organisations from Dev Genie.",
  ],
  "search-engine-optimization": [
    "SEO Services in Delhi",
    "Search engine optimisation to help customers find your business online.",
  ],
  "Interne-marketing": [
    "Internet Marketing Services",
    "Internet marketing to build your online presence and bring in new business.",
  ],
  "Web-promotion": [
    "Website Promotion Services",
    "Promote your website and reach more customers with Dev Genie.",
  ],
  "corporate-presentations": [
    "Corporate Presentation Design",
    "Corporate presentations designed for your business.",
  ],
  "web-hosting": [
    "Web Hosting in Delhi, India",
    "Web hosting for businesses, with Linux, Windows, Java, dual and corporate plans.",
  ],
  "Linux-Plans": [
    "Linux Hosting Plans & Prices",
    "Compare Dev Genie Linux hosting plans with PHP and MySQL, priced in INR.",
  ],
  "windows-plans": [
    "Windows Hosting Plans & Prices",
    "Compare Dev Genie Windows hosting plans, priced in INR.",
  ],
  "Java-plans": [
    "Java Hosting Plans & Prices",
    "Compare Dev Genie Java hosting plans, priced in INR.",
  ],
  "Dual-hosting-plans": [
    "Dual Hosting Plans & Prices",
    "Compare Dev Genie dual hosting plans, priced in INR.",
  ],
  "Corporate-plans": [
    "Corporate Hosting Plans & Prices",
    "Compare Dev Genie corporate hosting plans, priced in INR.",
  ],
  "domain-registration": [
    "Domain Name Registration",
    "Register, renew and transfer domain names with Dev Genie.",
  ],
  "corporate-mailing-solutions": [
    "Corporate Email Solutions",
    "Business mail solutions for companies from Dev Genie.",
  ],
  products: [
    "School, Construction & Business ERP Software",
    "AIMS PLUS school software, Cons-Tech construction ERP, accounting and hotel management software from Dev Genie.",
  ],
  "accounting-software": [
    "Accounting Software",
    "Accounting software for businesses from Dev Genie.",
  ],
  "hotel-management": [
    "Hotel Management Software",
    "Hotel management software for the hospitality industry from Dev Genie.",
  ],
  about: [
    "About Dev Genie Software",
    "Dev Genie is an IT solutions company that started in 2001 and builds application and ERP software.",
  ],
  Clients: ["Our Clients", "Organisations that work with Dev Genie Software."],
  Careers: ["Careers", "Work with Dev Genie Software."],
  "Current-openings": [
    "Current Job Openings",
    "See current openings at Dev Genie Software.",
  ],
  "Submit-Resume": [
    "Submit Your Résumé",
    "Send your résumé to Dev Genie Software.",
  ],
  contact: [
    "Contact Us",
    "Contact Dev Genie Software on +91-9717778537 or send an enquiry.",
  ],
  disclaimer: ["Disclaimer", "Terms of use and disclaimer for dgstonline.com."],
};

export function meta(slug: string): Metadata {
  const [title, description] = seo[slug] ?? [];
  const url = `/${slug}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: "Dev Genie Software",
      locale: "en_IN",
      type: "website",
      images: "/logo.png",
    },
  };
}
