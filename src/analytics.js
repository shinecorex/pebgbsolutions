// Google Ads "Contact" conversion: counts clicks on WhatsApp, phone and email links.
const SEND_TO = "AW-18505503462/NtrECOGNtsMdEOaljvhE";
const CONTACT_LINKS =
  'a[href^="https://wa.me/"], a[href^="tel:"], a[href^="mailto:"]';

export function trackContactClicks() {
  document.addEventListener(
    "click",
    (event) => {
      if (!event.target.closest?.(CONTACT_LINKS)) return;
      window.gtag?.("event", "conversion", { send_to: SEND_TO });
    },
    true,
  );
}
