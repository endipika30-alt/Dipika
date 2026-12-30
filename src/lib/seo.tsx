import type { Metadata } from "next";
import { site } from "./site";

/** The picture shown when a link to the site is shared. */
export const shareImage = { url: "/share.png", width: 1200, height: 630, alt: "Dipika, Digital Marketing & Web Solutions" };

/** Title, description and share details for one page. */
export function pageMeta(path: string, title: string, description: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", locale: "en_IN", siteName: site.name, title, description, url: path, images: [shareImage] },
  };
}

const person = {
  "@type": "Person",
  "@id": `${site.url}/#dipika`,
  name: site.name,
  jobTitle: "Digital Marketer",
  url: `${site.url}/about`,
  image: `${site.url}${site.photo || shareImage.url}`,
  knowsAbout: ["SEO", "Social Media Marketing", "Google Ads", "Facebook & Instagram Ads", "Website Development", "Website Designing", "WhatsApp Business API"],
};

const service = (name: string, path: string, offers: string[]) => ({
  "@type": "Service",
  "@id": `${site.url}/services#${path}`,
  name,
  url: `${site.url}/services#${path}`,
  serviceType: offers,
  areaServed: { "@type": "City", name: site.address.city },
  provider: { "@id": `${site.url}/#business` },
});

/** The four services for Google. Keep them the same as the cards on the Services page. */
const services = [
  service("Digital Marketing", "digital-marketing", ["SEO", "Social Media Marketing", "Google Ads", "Facebook & Instagram Ads"]),
  service("Website Development", "website-development", ["Business Websites", "E-Commerce", "WordPress", "Custom Websites"]),
  service("Website Designing", "website-designing", ["UI/UX Design", "Landing Pages", "Responsive Design", "Website Redesign"]),
  service("WhatsApp API Solutions", "whatsapp-api-solutions", ["WhatsApp Automation", "Chatbots", "Bulk Messaging", "Automated Notifications"]),
];

/** Business details for Google. Only facts that are also on the site. */
export const businessData = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebSite", "@id": `${site.url}/#website`, url: site.url, name: site.name, publisher: { "@id": person["@id"] } },
    person,
    {
      "@type": "ProfessionalService",
      "@id": `${site.url}/#business`,
      name: `${site.name} – ${site.role}`,
      url: site.url,
      image: `${site.url}${site.photo || shareImage.url}`,
      email: site.email,
      telephone: `+${site.whatsapp}`,
      address: {
        "@type": "PostalAddress",
        streetAddress: site.address.area,
        addressLocality: site.address.city,
        postalCode: site.address.pin,
        addressCountry: "IN",
      },
      areaServed: { "@type": "City", name: site.address.city },
      founder: { "@id": person["@id"] },
      makesOffer: services.map(({ name, url }) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name, url } })),
    },
  ],
};

/** Tells Google where a page sits (Home > Page), plus the services or person it is about. */
export function pageData(path: string, name: string, about?: "services" | "person") {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: site.url },
          { "@type": "ListItem", position: 2, name, item: `${site.url}${path}` },
        ],
      },
      ...(about === "services" ? services : []),
      ...(about === "person" ? [{ "@type": "ProfilePage", url: `${site.url}${path}`, mainEntity: person }] : []),
    ],
  };
}

export function postData(post: { title: string; excerpt: string; photo: string; publishedAt: string; updatedAt: string }, link: string) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        headline: post.title,
        description: post.excerpt,
        image: `${site.url}${post.photo ? `/blog/photo/${post.photo}` : shareImage.url}`,
        datePublished: post.publishedAt,
        dateModified: post.updatedAt,
        mainEntityOfPage: link,
        author: person,
        publisher: person,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: site.url },
          { "@type": "ListItem", position: 2, name: "Blog", item: `${site.url}/blog` },
          { "@type": "ListItem", position: 3, name: post.title, item: link },
        ],
      },
    ],
  };
}

/** Writes the data into the page. "<" is escaped so that text in a post can never end the script early. */
export function StructuredData({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
