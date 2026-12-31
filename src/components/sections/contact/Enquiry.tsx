"use client";

import Image from "next/image";
import type { FormEvent } from "react";
import b from "@/components/layout/Button.module.css";
import { Go } from "@/components/layout/Go";
import { services } from "@/lib/services";
import { site } from "@/lib/site";
import base from "../shared/Section.module.css";
import s from "./Enquiry.module.css";

/** Turns the answers into a WhatsApp message that the visitor sends. Nothing is stored on this website. */
function openWhatsApp(e: FormEvent<HTMLFormElement>) {
  e.preventDefault();
  const form = new FormData(e.currentTarget);
  const get = (name: string) => String(form.get(name) ?? "").trim();
  const message = [
    `Hi Dipika, I am ${get("name")}.`,
    get("business") && `Business: ${get("business")}`,
    form.getAll("service").length > 0 && `I need help with: ${form.getAll("service").join(", ")}`,
    get("message") && `Details: ${get("message")}`,
  ].filter(Boolean).join("\n");
  // The same tab is used, so a pop-up blocker or a phone browser can't stop it.
  location.href = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

export function Enquiry() {
  return (
    <section className={base.wrap} aria-labelledby="enquiry-title">
      <div className={s.box} data-reveal>
        <div className={s.side}>
          <h2 id="enquiry-title">Tell Me About Your Project</h2>
          <p>Fill in a few details and press the button. WhatsApp opens with your message ready, and you only have to send it.</p>
          <Image src="/home/mail.webp" alt="" width={800} height={800} sizes="320px" />
        </div>
        <form onSubmit={openWhatsApp}>
          <div className={s.two}>
            <label>Your Name<input name="name" required maxLength={80} autoComplete="name" /></label>
            <label>Business Name <small>(optional)</small><input name="business" maxLength={120} autoComplete="organization" /></label>
          </div>
          <fieldset>
            <legend>What Do You Need Help With?</legend>
            {services.map(({ slug, title }) => (
              <label key={slug}><input type="checkbox" name="service" value={title} /><span>{title}</span></label>
            ))}
          </fieldset>
          <label>Your Message <small>(optional)</small><textarea name="message" rows={4} maxLength={800} placeholder="What do you sell, and what would you like to improve?" /></label>
          <button className={b.dark} type="submit">Continue on WhatsApp<Go /></button>
        </form>
      </div>
    </section>
  );
}
