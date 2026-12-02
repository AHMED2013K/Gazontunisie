/* Mesure les intentions commerciales sans bloquer WhatsApp ni les appels.
   Si Google Analytics/gtag est installé plus tard, les événements seront envoyés
   automatiquement ; sinon ils restent disponibles dans window.dataLayer. */
(function () {
  "use strict";
  document.addEventListener("click", function (event) {
    var link = event.target.closest ? event.target.closest("[data-conversion]") : null;
    if (!link) return;
    var action = link.getAttribute("data-conversion");
    var payload = { event: "lead_intent", lead_type: action, page: window.location.pathname };
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push(payload);
    if (typeof window.gtag === "function") {
      window.gtag("event", action, { event_category: "lead", page_path: window.location.pathname });
    }
  });
})();
