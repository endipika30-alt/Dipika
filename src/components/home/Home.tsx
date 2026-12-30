import Image from "next/image";
import Link from "next/link";
import { Mark } from "@/components/layout/Header";
import { site } from "@/lib/site";
import { HomeHeader } from "./HomeHeader";
import { Icon } from "./Icon";
import { links } from "./links";
import { Rise } from "./Rise";
import s from "./Home.module.css";

/** The page comes in two colours. The drawings in public/home exist in both. */
export type Look = "green" | "blue";

const badges = [
  ["search", "SEO"],
  ["share", "Social Media"],
  ["click", "Google Ads"],
  ["chat", "WhatsApp"],
] as const;

const audience = [
  ["rocket", "Startups & Entrepreneurs"],
  ["shop", "Small & Medium Businesses"],
  ["cart", "E-Commerce Brands"],
  ["health", "Healthcare & Clinics"],
  ["building", "Real Estate Businesses"],
  ["star", "Personal Brands & Influencers"],
  ["tools", "Service-Based Businesses"],
] as const;

const services = [
  { art: "target", title: "Digital Marketing", text: "SEO, Social Media Marketing, Google Ads, and Facebook & Instagram Ads." },
  { art: "browser", title: "Website Development", text: "Business websites, e\u2011commerce, WordPress, and custom websites." },
  { art: "design", title: "Website Designing", text: "UI/UX design, landing pages, responsive design, and website redesign." },
  { art: "chat", title: "WhatsApp API Solutions", text: "WhatsApp automation, chatbots, bulk messaging, and notifications." },
];

const reasons = [
  ["target", "Customized Strategies", "Solutions designed according to your business goals."],
  ["flag", "Result-Oriented Mindset", "Focus on leads, engagement, and business growth."],
  ["talk", "Transparent Communication", "Clear processes and professional support."],
] as const;

const steps = ["Understand Your Business", "Plan the Strategy", "Create & Implement", "Optimize & Grow"];

const Go = () => <i><Icon name="go" /></i>;

export function Home({ look }: { look: Look }) {
  const art = (name: string) => `/home/${name}-${look}.webp`;

  return (
    <div className={s.stage} data-look={look}>
      <div className={s.sheet}>
        <HomeHeader />
        <main>
          <section className={s.hero} aria-labelledby="hero-title">
            <div>
              <p className={s.chip}>Digital Marketing &amp; Web Solutions</p>
              <h1 id="hero-title">
                Let&rsquo;s Grow <br />Your Business <br />
                <span>
                  Digitally!
                  <svg viewBox="0 0 260 22" preserveAspectRatio="none" aria-hidden="true">
                    <path d="M4 10C70 3 170 2 256 7M22 17C90 10 160 10 226 13" />
                  </svg>
                </span>
              </h1>
              <p>
                Hi, I&rsquo;m Dipika, a Digital Marketer passionate about helping businesses build a
                strong online presence, reach the right audience, and generate quality leads.
              </p>
              <div className={s.actions}>
                <Link className={s.dark} href="/contact">Get Started<Go /></Link>
                <Link className={s.light} href="/services">Explore My Services<Go /></Link>
              </div>
            </div>
            <div className={s.scene}>
              <svg className={s.orbit} viewBox="0 0 600 520" aria-hidden="true">
                <path className={s.blob} d="M70 150C120 50 250 60 330 80S520 170 480 320 280 500 160 440 20 250 70 150z" />
                <ellipse cx="262" cy="292" rx="262" ry="150" transform="rotate(-24 262 292)" />
                <path className={s.dash} d="M392 26C470 60 560 130 556 250S500 430 410 496" />
                <circle cx="392" cy="26" r="6" /><circle cx="410" cy="496" r="6" /><circle cx="104" cy="96" r="6" /><circle cx="40" cy="410" r="4" />
              </svg>
              <Image className={s.megaphone} src={art("megaphone")} alt="" width={1100} height={1100} sizes="(min-width: 900px) 520px, 80vw" preload />
              <ul className={s.badges} aria-label="What I can help with">
                {badges.map(([icon, name]) => (
                  <li key={name}><i><Icon name={icon} /></i>{name}</li>
                ))}
              </ul>
            </div>
          </section>

          <Rise>
            <section className={s.who} aria-labelledby="who-title">
              <h2 id="who-title">Digital Solutions for Every Business</h2>
              <ul>
                {audience.map(([icon, name]) => (
                  <li key={name}><Icon name={icon} />{name}</li>
                ))}
              </ul>
            </section>

            <section className={s.services} aria-labelledby="services-title">
              <p className={s.label}>My Services</p>
              <h2 id="services-title">Complete Digital Solutions for Your Business</h2>
              <p>From building your website to promoting your brand online, I offer everything you need to grow your business digitally.</p>
              <ul data-stagger>
                {services.map(({ art: name, title, text }) => (
                  <li key={name}>
                    <Image src={art(name)} alt="" width={480} height={480} sizes="200px" />
                    <h3>{title}</h3>
                    <p>{text}</p>
                    <Link className={s.more} href="/services" aria-label={`Learn more about ${title}`}>Learn More<Go /></Link>
                  </li>
                ))}
              </ul>
            </section>

            <section className={s.band} aria-labelledby="cta-title">
              <svg className={s.net} viewBox="0 0 700 300" preserveAspectRatio="xMaxYMid slice" aria-hidden="true">
                {[0, 1, 2, 3, 4, 5, 6].map((i) => (
                  <path key={i} d={`M0 ${290 - i * 8}C200 ${330 - i * 26} 330 ${180 + i * 14} 700 ${60 + i * 34}`} />
                ))}
                <circle cx="150" cy="262" r="4" /><circle cx="330" cy="214" r="5" /><circle cx="640" cy="64" r="5" /><circle cx="590" cy="250" r="4" />
              </svg>
              <div>
                <h2 id="cta-title">Ready to Grow Your Business Online?</h2>
                <p>Let&rsquo;s turn your business ideas into a powerful digital presence. Get in touch today and let&rsquo;s create something amazing together!</p>
                <Link className={s.bright} href="/contact">Let&rsquo;s Connect<Go /></Link>
              </div>
              <Image src={art("bulb")} alt="" width={760} height={760} sizes="340px" />
            </section>

            <section className={s.why} aria-labelledby="why-title">
              <div className={s.split}>
                <div>
                  <p className={s.label}>Why Choose Me?</p>
                  <h2 id="why-title">Why Work With Dipika?</h2>
                </div>
                <p>Your business deserves more than just an online presence. It deserves a strategy that delivers value.</p>
              </div>
              <ul>
                {reasons.map(([icon, title, text]) => (
                  <li key={title}>
                    <Icon name={icon} />
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </li>
                ))}
              </ul>
              <Link className={s.more} href="/why-me">See All Reasons to Work With Me<Go /></Link>
            </section>

            <section className={s.pages} aria-label="More about my work" data-stagger>
              <article className={s.about}>
                <Image src={site.photo} alt="Dipika" width={640} height={800} sizes="(min-width: 700px) 260px, 90vw" />
                <div>
                  <h2>About Me</h2>
                  <p>I&rsquo;m a Digital Marketer in Shalimar Bagh, Delhi. I help startups, small businesses, and brands get seen online. My mission is to make digital growth simple for every business.</p>
                  <Link className={s.more} href="/about">Learn More About Me<Go /></Link>
                </div>
              </article>
              <article>
                <h2>My Work Process</h2>
                <ol>{steps.map((step) => <li key={step}>{step}</li>)}</ol>
                <Link className={s.more} href="/process">View My Work Process<Go /></Link>
              </article>
              <article>
                <h2>Daily Blog</h2>
                <p>Read daily updates on news, social media, technology, and online business. Every post is short and written in simple words.</p>
                <Link className={s.more} href="/blog">Read My Daily Blog<Go /></Link>
              </article>
            </section>

            <section className={s.text}>
              <h2>Your Digital Marketer in Shalimar Bagh, Delhi</h2>
              <div>
                <p>Many people look online before they buy something or visit a shop. They search on Google, open a website, check Instagram, and then send a message on WhatsApp. If your business is missing from these places, a customer can easily choose someone else.</p>
                <p>I am <Link href="/about">Dipika, a Digital Marketer</Link> in Shalimar Bagh, Delhi. I can design your website, build it, help people find it through SEO and ads, and set up WhatsApp for customer questions. You work with one person for everything, so you don&rsquo;t have to explain your business again and again.</p>
                <p>You don&rsquo;t need to know technical words to get started. Just tell me what you sell, who your customers are, and what you want more of, such as calls, orders, or visits. Then we can decide which of my <Link href="/services">Digital Marketing and Website Services</Link> to begin with. For simple tips, visit my <Link href="/blog">Daily Blog</Link>.</p>
              </div>
            </section>

            <section className={s.strip} aria-label="Contact">
              <span><Icon name="rocket" /></span>
              <p><strong>Your Growth Partner in the Digital World</strong>Connect. Collaborate. Grow.</p>
              <Link className={s.dark} href="/contact">Get Started<Go /></Link>
            </section>
          </Rise>
        </main>
        <footer className={s.footer}>
          <Link className={s.brand} href="/"><Mark />{site.name}</Link>
          <nav aria-label="Footer">
            {links.slice(1).map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
          </nav>
          <div>
            <a href={`https://wa.me/${site.whatsapp}`} aria-label="WhatsApp"><Icon name="chat" /></a>
            <a href={`tel:+${site.whatsapp}`} aria-label="Call"><Icon name="phone" /></a>
            <a href={`mailto:${site.email}`} aria-label="Email"><Icon name="mail" /></a>
          </div>
        </footer>
      </div>
    </div>
  );
}
