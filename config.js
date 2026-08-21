/* ============================================================
   EMBER & SPICE — SITE CONFIG
   ------------------------------------------------------------
   Everything you need to change to make this site a new
   restaurant's own lives here. Swap the values below, replace
   the images (keep the same file names, or update the "src"
   paths in index.html), and the whole site updates — logo,
   footer, WhatsApp links, phone, and email, all in one place.

   Colors + fonts are controlled separately in styles.css,
   inside the ":root" block at the very top of the file.
   ============================================================ */

const SITE_CONFIG = {
  brandName: "Ember & Spice",

  // Contact — used to build WhatsApp / call / email links site-wide
  whatsappNumber: "2349046869891", // international format, no + or spaces
  phone: "+234 904 686 9891",
  email: "davidaugustine0456@gmail.com",
  address: {
    line1: "12 Admiralty Way",
    line2: "Lekki Phase 1",
    line3: "Lagos, Nigeria",
  },

  social: {
    instagram: "https://instagram.com",
  },

  // Pre-written WhatsApp messages for different buttons
  whatsappMessages: {
    reserve: "Hello Ember & Spice, I would like to reserve a table.",
    general: "Hello Ember & Spice, I'd like to know more.",
  },
};

function buildWhatsAppLink(message) {
  const base = `https://wa.me/${SITE_CONFIG.whatsappNumber}`;
  const msg = message || SITE_CONFIG.whatsappMessages.general;
  return `${base}?text=${encodeURIComponent(msg)}`;
}

document.addEventListener("DOMContentLoaded", () => {
  // Text content: brand name, address lines
  document.querySelectorAll("[data-config]").forEach((el) => {
    const key = el.getAttribute("data-config");
    const value = key.split(".").reduce((obj, k) => (obj ? obj[k] : null), SITE_CONFIG);
    if (value) el.textContent = value;
  });

  // WhatsApp links — add data-wa, and optionally data-wa-msg="reserve" etc.
  document.querySelectorAll("[data-wa]").forEach((el) => {
    const customKey = el.getAttribute("data-wa-msg");
    const customMsg = customKey ? SITE_CONFIG.whatsappMessages[customKey] : undefined;
    el.setAttribute("href", buildWhatsAppLink(customMsg));
  });

  // Phone links
  document.querySelectorAll("[data-config-href='phone']").forEach((el) => {
    el.setAttribute("href", `tel:${SITE_CONFIG.whatsappNumber.replace(/^234/, "+234")}`);
    if (el.hasAttribute("data-config-text")) el.textContent = SITE_CONFIG.phone;
  });

  // Email links
  document.querySelectorAll("[data-config-href='email']").forEach((el) => {
    el.setAttribute("href", `mailto:${SITE_CONFIG.email}`);
    if (el.hasAttribute("data-config-text")) el.textContent = SITE_CONFIG.email;
  });

  // Instagram links
  document.querySelectorAll("[data-config-href='instagram']").forEach((el) => {
    el.setAttribute("href", SITE_CONFIG.social.instagram);
  });

  document.title = document.title.replace(/Ember & Spice/g, SITE_CONFIG.brandName);
});
