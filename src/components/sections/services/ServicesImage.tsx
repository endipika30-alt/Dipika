/** Services image: the browser loads only the version that fits the screen. */
export function ServicesImage() {
  return (
    <picture>
      <source
        media="(max-width: 699px)"
        srcSet="/images/services-phone.webp"
        width={1500}
        height={3480}
      />
      <source
        media="(max-width: 1099px)"
        srcSet="/images/services-tablet.webp"
        width={1800}
        height={2220}
      />
      <img
        src="/images/services-desktop.webp"
        width={2880}
        height={1485}
        loading="lazy"
        decoding="async"
        alt="Our services. Complete digital solutions for your business: 01. Digital Marketing, 02. Website Development, 03. Website Designing, 04. WhatsApp API Solutions. Let's grow your business digitally!"
        style={{ display: "block", width: "100%", height: "auto" }}
      />
    </picture>
  );
}
