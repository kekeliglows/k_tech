(() => {
  const serviceSelect = document.querySelector("#requested-service");
  const detailsInput = document.querySelector("#request-details");
  const messagePreview = document.querySelector("#message-preview");
  const prepareLink = document.querySelector("#prepare-whatsapp");
  const messageBuilder = document.querySelector("#message-builder");
  const status = document.querySelector("#message-builder-status");
  const whatsappContactUrl = "https://wa.me/message/5INQ64EBCUZRP1";

  const serviceLabels = {
    "site-vitrine": "la création d’un site vitrine",
    "site-commerce": "la création d’un site pour une boutique, un restaurant ou un salon",
    "site-mobile": "les options pour un site adapté au mobile, WhatsApp ou Google Maps",
    "windows-office": "l’installation de Windows ou de Microsoft Office",
    "maintenance-pc": "le diagnostic, l’entretien ou le dépannage de mon PC",
    telephone: "l’assistance ou le déblocage de mon téléphone",
    domicile: "une assistance informatique à domicile",
    autre: "un autre service K-TECH"
  };

  const serviceDescriptions = {
    "site-vitrine": "Tarifs K-TECH : dès 60 000 F CFA pour une page et dès 100 000 F CFA pour un site multipage. Le contenu exact est à préciser.",
    "site-commerce": "Prestation sur devis. Le tarif dépend du contenu et des fonctionnalités souhaitées.",
    "site-mobile": "Prestation sur devis. Les options souhaitées sont à préciser.",
    "windows-office": "Windows 7/10/11 : 5 000 F CFA, licence valide en supplément. Office et les autres logiciels : sur devis.",
    "maintenance-pc": "Diagnostic : 2 000 F CFA ; nettoyage physique : 5 000 F CFA ; nettoyage et optimisation : 3 000 F CFA ; Pack Entretien PC : 7 000 F CFA ; maintenance complète : dès 8 000 F CFA. Précisez l’intervention souhaitée.",
    telephone: "Déblocage téléphone dès 5 000 F CFA. Le tarif exact dépend du modèle et du type de verrouillage.",
    domicile: "Prestation sur devis. La disponibilité et les frais de déplacement sont à confirmer.",
    autre: "Tarif à confirmer selon le service demandé."
  };

  function getPreparedMessage() {
    const service = serviceLabels[serviceSelect.value];
    if (!service) return "";

    const details = detailsInput.value.trim();
    return `Bonjour Kevin, je souhaite un renseignement et un devis pour ${service}.\n\nAperçu du service : ${serviceDescriptions[serviceSelect.value]}${details ? `\n\nPrécisions sur mon besoin : ${details}` : ""}\n\nMerci.`;
  }

  function updateMessagePreview() {
    const message = getPreparedMessage();

    if (!message) {
      prepareLink.removeAttribute("href");
      prepareLink.setAttribute("aria-disabled", "true");
      prepareLink.setAttribute("tabindex", "-1");
      messagePreview.value = "Choisissez un service pour préparer votre message.";
      status.textContent = "Choisissez un service pour commencer.";
      return;
    }

    messagePreview.value = message;
    prepareLink.href = whatsappContactUrl;
    prepareLink.setAttribute("aria-disabled", "false");
    prepareLink.removeAttribute("tabindex");
    status.textContent = "Cliquez sur WhatsApp : la conversation K-TECH s’ouvrira et le message sera copié, prêt à coller.";
  }

  messageBuilder.addEventListener("input", updateMessagePreview);
  messageBuilder.addEventListener("change", updateMessagePreview);

  prepareLink.addEventListener("click", async (event) => {
    const message = getPreparedMessage();
    if (!message) {
      event.preventDefault();
      status.textContent = "Choisissez un service avant d’ouvrir WhatsApp.";
      return;
    }

    try {
      await navigator.clipboard.writeText(message);
      status.textContent = "La conversation K-TECH s’ouvre. Le message est copié : collez-le dans WhatsApp puis envoyez-le.";
    } catch (error) {
      messagePreview.select();
      status.textContent = "La conversation K-TECH s’ouvre. La copie automatique a échoué : le message est sélectionné pour une copie manuelle.";
    }
  });

  updateMessagePreview();
})();
