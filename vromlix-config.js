// Configuración centralizada de contacto comercial Vromlix · CDMX Sur
window.VROMLIX_CONFIG = {
  brandName: "Ing. Rogelio Lozano",
  brandSubtitle: "Vromlix · Sistemas Comerciales CDMX Sur",
  ownerName: "Ing. Rogelio Lozano",
  ownerRole: "Vromlix · Sistemas Comerciales CDMX Sur",
  phoneDisplay: "55 9804 4448",
  phoneDigits: "5598044448",
  waEnabled: false,
  // Poner waEnabled: true y waDigits: "525598044448" cuando el fijo quede enlazado a WhatsApp Business.
  waDigits: ""
};

(function applyVromlixContact() {
  const cfg = window.VROMLIX_CONFIG;
  if (!cfg) return;

  const telHref = "tel:" + cfg.phoneDigits;
  const hasWhatsApp = Boolean(cfg.waEnabled && cfg.waDigits);

  document.querySelectorAll("[data-vromlix-phone]").forEach((el) => {
    el.textContent = cfg.phoneDisplay;
  });

  document.querySelectorAll("[data-vromlix-tel]").forEach((el) => {
    el.setAttribute("href", telHref);
  });

  document.querySelectorAll("[data-vromlix-wa]").forEach((el) => {
    const isWaOnly = el.hasAttribute("data-vromlix-wa-only");

    if (hasWhatsApp) {
      const msg =
        el.getAttribute("data-wa-msg") ||
        "Hola Ing. Rogelio, vi su página de Vromlix y me interesa información para la web de mi negocio.";
      el.setAttribute(
        "href",
        "https://wa.me/" + cfg.waDigits + "?text=" + encodeURIComponent(msg)
      );
      el.setAttribute("target", "_blank");
      el.setAttribute("rel", "noopener noreferrer");
      if (isWaOnly) {
        el.hidden = false;
      }
      return;
    }

    if (isWaOnly) {
      el.hidden = true;
      return;
    }

    el.setAttribute("href", telHref);
    el.removeAttribute("target");
    el.removeAttribute("rel");

    const fallbackText = el.getAttribute("data-tel-fallback-text");
    if (fallbackText) {
      el.textContent = fallbackText;
    }
  });
})();
