import { Icon, type IconName } from "@/components/layout/Icon";
import base from "../shared/Section.module.css";
import s from "./MarketingServices.module.css";

const services: { icon: IconName; name: string; text: string }[] = [
  {
    icon: "search",
    name: "SEO",
    text: "I check how your website appears on Google and which words your customers search for. Then I improve your page titles, content, and links, and track which searches bring visitors.",
  },
  {
    icon: "share",
    name: "Social Media Marketing",
    text: "I study your current pages and the people you want to reach. Then I plan the topics, create the posts, and see which ones get the best response.",
  },
  {
    icon: "click",
    name: "Google Ads",
    text: "I help you choose the right search words, area, and daily budget. Once the ads are running, I check which ones bring calls and enquiries, and adjust the rest.",
  },
  {
    icon: "heart",
    name: "Facebook & Instagram Ads",
    text: "I select the audience by location, age, and interests, and prepare the ad text and design. Then I compare the results and suggest where your budget works best.",
  },
];

/** What the four steps mean for each Digital Marketing service. */
export function MarketingServices() {
  return (
    <section aria-labelledby="marketing-title">
      <div className={base.wrap}>
        <h2 data-reveal id="marketing-title" className={base.title}>My Process for Digital Marketing Services</h2>
        <p className={base.lead}>
          Every service follows the same four steps, but the work inside each one is different. Here is what I do for your business.
        </p>
        <dl className={s.list}>
          {services.map(({ icon, name, text }) => (
            <div key={name} data-reveal data-pointer data-card>
              <dt><i><Icon name={icon} /></i>{name}</dt>
              <dd>{text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
