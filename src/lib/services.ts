/** The four services. Home, the Services page, each service's own page, Google's data and the sitemap all read this list. */
export const services = [
  { slug: "digital-marketing", title: "Digital Marketing", art: "target", tags: ["SEO", "Social Media Marketing", "Google Ads", "Facebook & Instagram Ads"] },
  { slug: "website-development", title: "Website Development", art: "browser", tags: ["Business Websites", "E-Commerce", "WordPress", "Custom Websites"] },
  { slug: "website-designing", title: "Website Designing", art: "design", tags: ["UI/UX Design", "Landing Pages", "Responsive Design", "Website Redesign"] },
  { slug: "whatsapp-api-solutions", title: "WhatsApp API Solutions", art: "chat", tags: ["WhatsApp Automation", "Chatbots", "Bulk Messaging", "Automated Notifications"] },
] as const;

export type Service = (typeof services)[number];
