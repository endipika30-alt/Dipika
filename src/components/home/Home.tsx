import Image from "next/image";
import Link from "next/link";
import b from "@/components/layout/Button.module.css";
import { Go } from "@/components/layout/Go";
import { Icon } from "@/components/layout/Icon";
import { Motion } from "@/components/layout/Motion";
import { Ribbon } from "@/components/layout/Ribbon";
import { Numbers, Stage } from "@/components/sections/shared/Blocks";
import { clients } from "@/lib/clients";
import { services, type Service } from "@/lib/services";
import { site } from "@/lib/site";
import s from "./Home.module.css";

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

const summaries: Record<Service["slug"], string> = {
  "digital-marketing": "SEO, Social Media Marketing, Google Ads, and Facebook & Instagram Ads.",
  "website-development": "Business websites, e\u2011commerce, WordPress, and custom websites.",
  "website-designing": "UI/UX design, landing pages, responsive design, and website redesign.",
  "whatsapp-api-solutions": "WhatsApp automation, chatbots, bulk messaging, and notifications.",
};

/** The picture in public/home for each service. */
const pictures: Record<Service["slug"], string> = {
  "digital-marketing": "phone",
  "website-development": "laptop",
  "website-designing": "design",
  "whatsapp-api-solutions": "chat",
};

const reasons = [
  ["target", "Customized Strategies", "Solutions designed according to your business goals."],
  ["flag", "Result-Oriented Mindset", "Focus on leads, engagement, and business growth."],
  ["talk", "Transparent Communication", "Clear processes and professional support."],
] as const;

export function Home() {
  const art = (name: string) => `/home/${name}.webp`;

  return (
    <Motion className={s.home}>
      <section className={s.hero} data-pointer aria-labelledby="hero-title">
        <div>
          <p className={s.chip}>Digital Marketing &amp; Web Solutions</p>
          <h1 id="hero-title">
            <span className={s.line}>Let&rsquo;s Grow </span>
            <span className={s.line}>Your Business </span>
            <span className={`${s.line} ${s.hit}`}>
              Digitally!
              <svg viewBox="0 0 260 22" preserveAspectRatio="none" aria-hidden="true">
                <path pathLength={1} d="M4 10C70 3 170 2 256 7M22 17C90 10 160 10 226 13" />
              </svg>
            </span>
          </h1>
          <p>
            Hi, I&rsquo;m Dipika, a Digital Marketer passionate about helping businesses build a
            strong online presence, reach the right audience, and generate quality leads.
          </p>
          <div className={s.actions}>
            <Link className={b.dark} href="/contact">Get Started<Go /></Link>
            <Link className={b.light} href="/services">Explore My Services<Go /></Link>
          </div>
          <p className={s.trust}>
            {site.photo && <Image className="no-save" draggable={false} src={site.photo} alt="" width={112} height={112} sizes="56px" />}
            <span><strong>Work Directly With Me</strong>One person for your marketing, website, and WhatsApp</span>
          </p>
        </div>
        <div className={s.scene}>
          <svg className={s.orbit} viewBox="0 0 600 520" aria-hidden="true">
            <path className={s.blob} d="M70 150C120 50 250 60 330 80S520 170 480 320 280 500 160 440 20 250 70 150z" />
            {[0, 1, 2].map((i) => <circle key={i} className={s.wave} cx="290" cy="265" r="170" />)}
            <g transform="rotate(-24 262 292)">
              <ellipse cx="262" cy="292" rx="262" ry="150" />
              <circle className={s.runner} r="8">
                <animateMotion dur="9s" repeatCount="indefinite" path="M0 292a262 150 0 1 1 524 0a262 150 0 1 1-524 0" />
              </circle>
            </g>
            <path className={s.dash} d="M392 26C470 60 560 130 556 250S500 430 410 496" />
            <circle cx="392" cy="26" r="6" /><circle cx="410" cy="496" r="6" /><circle cx="104" cy="96" r="6" /><circle cx="40" cy="410" r="4" />
          </svg>
          <Image className={s.megaphone} src={art("megaphone")} alt="Green and white megaphone for Digital Marketing" width={1100} height={1100} sizes="(min-width: 900px) 520px, 80vw" preload fetchPriority="high" />
          <ul className={s.badges} aria-label="What I can help with">
            {badges.map(([icon, name]) => (
              <li key={name}><i><Icon name={icon} /></i>{name}</li>
            ))}
          </ul>
        </div>
      </section>

      <div>
        <Ribbon />
        <Numbers />

        <section className={s.services} data-reveal aria-labelledby="services-title">
          <p className={s.label}>My Services</p>
          <h2 id="services-title">Complete Digital Solutions for Your Business</h2>
          <p>From building your website to promoting your brand online, I offer everything you need to grow your business digitally.</p>
          <ul>
            {services.map(({ slug, title, tags }) => (
              <li key={slug} data-pointer data-card={slug === "digital-marketing" ? "dark" : ""}>
                <div>
                  <h3>{title}</h3>
                  <p>{summaries[slug]}</p>
                  <ul>{tags.slice(0, 2).map((tag) => <li key={tag}>{tag}</li>)}</ul>
                  <Link className={b.more} href={`/services/${slug}`}><span>Learn More<span className="sr-only"> About {title}</span></span><Go /></Link>
                </div>
                <Image src={art(pictures[slug])} alt={title} width={800} height={800} sizes="(min-width: 1000px) 320px, 260px" />
              </li>
            ))}
          </ul>
        </section>

        <section className={s.who} data-reveal aria-labelledby="who-title">
          <Stage art="shop" chips={[["map", "Near Your Customers"], ["star", "Your Brand"]]} />
          <div>
            <p className={s.label}>Who I Work With</p>
            <h2 id="who-title">Digital Solutions for Every Business</h2>
            <ul>
              {audience.map(([icon, name]) => (
                <li key={name}><i><Icon name={icon} /></i>{name}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className={s.band} data-reveal data-pointer aria-labelledby="cta-title">
          <svg className={s.net} viewBox="0 0 700 300" preserveAspectRatio="xMaxYMid slice" aria-hidden="true">
            {[0, 1, 2, 3, 4, 5, 6].map((i) => (
              <path key={i} pathLength={1} d={`M0 ${290 - i * 8}C200 ${330 - i * 26} 330 ${180 + i * 14} 700 ${60 + i * 34}`} />
            ))}
            {[1, 3, 5].map((i) => (
              <path key={`light-${i}`} className={s.light} pathLength={1} d={`M0 ${290 - i * 8}C200 ${330 - i * 26} 330 ${180 + i * 14} 700 ${60 + i * 34}`} />
            ))}
            <circle cx="150" cy="262" r="4" /><circle cx="330" cy="214" r="5" /><circle cx="640" cy="64" r="5" /><circle cx="590" cy="250" r="4" />
          </svg>
          <div>
            <h2 id="cta-title">Ready to Grow Your Business Online?</h2>
            <p>Let&rsquo;s turn your business ideas into a powerful digital presence. Get in touch today and let&rsquo;s create something amazing together!</p>
            <Link className={b.bright} href="/contact">Let&rsquo;s Connect<Go /></Link>
          </div>
          <Image src={art("bulb")} alt="" width={760} height={760} sizes="340px" />
        </section>

        <section className={s.why} data-reveal aria-labelledby="why-title">
          <div>
            <p className={s.label}>Why Choose Me?</p>
            <h2 id="why-title">Why Work With Dipika?</h2>
            <p>Your business deserves more than just an online presence. It deserves a strategy that delivers value.</p>
            <ul>
              {reasons.map(([icon, title, text]) => (
                <li key={title}>
                  <i><Icon name={icon} /></i>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </li>
              ))}
            </ul>
            <Link className={b.dark} href="/why-me">See All Reasons<Go /></Link>
          </div>
          <Stage art="clipboard" chips={[["check", "Clear Plan"], ["talk", "Simple Words"]]} />
        </section>

        <section className={s.clients} data-reveal aria-labelledby="clients-title">
          <div>
            <h2 id="clients-title">Businesses I Have Worked With</h2>
            <Link className={b.more} href="/work">See My Work<Go /></Link>
          </div>
          <ul>
            {clients.map(({ name, icon, kind }) => (
              <li key={name} data-pointer data-card><i><Icon name={icon} /></i><strong>{name}</strong>{kind && <span>{kind}</span>}</li>
            ))}
          </ul>
        </section>

        <section className={s.text} data-reveal>
          <div>
            <h2>Your Digital Marketer in Shalimar Bagh, Delhi</h2>
            <Image src={art("lens")} alt="" width={800} height={800} sizes="260px" />
          </div>
          <div>
            <p>Many people look online before they buy something or visit a shop. They search on Google, open a website, check Instagram, and then send a message on WhatsApp. If your business is missing from these places, a customer can easily choose someone else.</p>
            <p>I am <Link href="/about">Dipika, a Digital Marketer</Link> in Shalimar Bagh, Delhi. I can design your website, build it, help people find it through SEO and ads, and set up WhatsApp for customer questions. You work with one person for everything, so you don&rsquo;t have to explain your business again and again.</p>
            <p>You don&rsquo;t need to know technical words to get started. Just tell me what you sell, who your customers are, and what you want more of, such as calls, orders, or visits. Then we can decide which of my <Link href="/services">Digital Marketing and Website Services</Link> to begin with. For simple tips, visit my <Link href="/blog">Daily Blog</Link>.</p>
          </div>
        </section>

        <section className={s.strip} data-reveal aria-label="Contact">
          <p><strong>Your Growth Partner in the Digital World</strong>Connect. Collaborate. Grow.</p>
          <Link className={b.dark} href="/contact">Get Started<Go /></Link>
          <Image src={art("megaphone")} alt="" width={1100} height={1100} sizes="220px" />
        </section>
      </div>
    </Motion>
  );
}
