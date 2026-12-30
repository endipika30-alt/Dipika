import s from "./Motion.module.css";

const names = ["SEO", "Social Media Marketing", "Google Ads", "Facebook & Instagram Ads", "Website Development", "Website Designing", "WhatsApp API"];

/** Moving band of services. The names repeat so that it never runs out; screen readers hear them once. */
export function Ribbon() {
  return (
    <div className={s.ribbon}>
      {[0, 1].map((half) => (
        <ul key={half} aria-hidden={half === 1}>
          {[...names, ...names].map((name, i) => <li key={i} aria-hidden={i >= names.length}>{name}</li>)}
        </ul>
      ))}
    </div>
  );
}
