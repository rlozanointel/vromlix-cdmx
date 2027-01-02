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
  const isDesktop = !/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent);
  const boundTelLinks = new WeakSet();
  let toastEl = null;
  let toastTimer = null;

  function copyPhoneToClipboard(text) {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      navigator.clipboard.writeText(text).catch(function () {});
      return;
    }
    try {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      textarea.style.pointerEvents = "none";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    } catch (_) {}
  }

  function ensureToast() {
    if (toastEl && document.body.contains(toastEl)) return toastEl;
    toastEl = document.createElement("div");
    toastEl.className = "vromlix-toast";
    toastEl.setAttribute("role", "status");
    toastEl.setAttribute("aria-live", "polite");
    Object.assign(toastEl.style, {
      position: "fixed",
      right: "16px",
      bottom: "16px",
      zIndex: "99999",
      maxWidth: "min(360px, calc(100vw - 32px))",
      padding: "12px 16px",
      borderRadius: "12px",
      backgroundColor: "#0f172a",
      color: "#f8fafc",
      border: "1px solid rgba(255, 255, 255, 0.14)",
      boxShadow: "0 12px 28px rgba(15, 23, 42, 0.25)",
      fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
      fontSize: "14px",
      fontWeight: "500",
      lineHeight: "1.4",
      pointerEvents: "none",
      opacity: "0",
      visibility: "hidden",
      transform: "translateY(8px)",
      transition: "opacity 0.2s ease, transform 0.2s ease, visibility 0.2s ease"
    });
    document.body.appendChild(toastEl);
    return toastEl;
  }

  function showDesktopTelToast() {
    const el = ensureToast();
    const message =
      "Número copiado: " +
      cfg.phoneDisplay +
      " — marca directo desde tu celular si tu PC no abre llamadas";
    el.textContent = "";
    window.requestAnimationFrame(function () {
      el.textContent = message;
      el.style.visibility = "visible";
      el.style.opacity = "1";
      el.style.transform = "translateY(0)";
    });
    if (toastTimer) {
      window.clearTimeout(toastTimer);
    }
    toastTimer = window.setTimeout(function () {
      el.style.opacity = "0";
      el.style.transform = "translateY(8px)";
      el.style.visibility = "hidden";
    }, 4000);
  }

  function bindDesktopTelHandler(el) {
    if (boundTelLinks.has(el)) return;
    boundTelLinks.add(el);
    el.addEventListener("click", function () {
      if (!isDesktop) return;
      const href = el.getAttribute("href") || "";
      if (!href.startsWith("tel:")) return;
      copyPhoneToClipboard(cfg.phoneDisplay);
      showDesktopTelToast();
    });
  }

  document.querySelectorAll("[data-vromlix-phone]").forEach((el) => {
    el.textContent = cfg.phoneDisplay;
  });

  document.querySelectorAll("[data-vromlix-tel]").forEach((el) => {
    el.setAttribute("href", telHref);
    bindDesktopTelHandler(el);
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

    bindDesktopTelHandler(el);
  });
})();
