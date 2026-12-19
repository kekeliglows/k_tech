const messageBuilder = document.querySelector("#message-builder");

if (messageBuilder) {
  const serviceSelect = messageBuilder.querySelector("#requested-service");
  const detailsInput = messageBuilder.querySelector("#request-details");
  const messagePreview = messageBuilder.querySelector("#message-preview");
  const prepareLink = messageBuilder.querySelector("#prepare-whatsapp");
  const copyButton = messageBuilder.querySelector("#copy-whatsapp-message");
  const status = messageBuilder.querySelector("#message-builder-status");
  const whatsappShareUrl = "https://wa.me/?text=";

  const serviceLabels = {
    "site-vitrine": "la création d’un site vitrine",
    "site-commerce": "la création d’un site pour une boutique, un restaurant ou un salon",
    "site-mobile": "un site adapté au mobile avec WhatsApp et/ou Google Maps",
    "windows-office": "l’installation de Windows ou de Microsoft Office",
    "maintenance-pc": "le dépannage, l’entretien ou l’installation d’un antivirus pour mon ordinateur",
    telephone: "une assistance ou le déblocage de mon téléphone",
    domicile: "une assistance informatique à domicile",
    autre: "une autre demande"
  };

  const serviceDescriptions = {
    "site-vitrine": "Un site pour présenter votre entreprise, vos services et vos coordonnées.",
    "site-commerce": "Une page web pour mettre en valeur une boutique, un restaurant, un salon ou ses prestations.",
    "site-mobile": "Un site adapté au téléphone avec les options WhatsApp, Google Maps ou mise à jour à préciser.",
    "windows-office": "Installation ou configuration de Windows, Microsoft Office ou d’un logiciel.",
    "maintenance-pc": "Nettoyage, maintenance, mises à jour ou antivirus pour un ordinateur.",
    telephone: "Assistance ou déblocage de téléphone selon le modèle et la situation.",
    domicile: "Assistance informatique à domicile, selon la disponibilité et le besoin.",
    autre: "Une demande de service à préciser avec Kevin."
  };

  function getPreparedMessage() {
    const service = serviceLabels[serviceSelect.value];
    if (!service) return "";

    const details = detailsInput.value.trim();
    return `Bonjour Kevin, je souhaite un renseignement et un devis pour ${service}.\n\nAperçu du service : ${serviceDescriptions[serviceSelect.value]}${details ? `\n\nPrécisions sur mon besoin : ${details}` : ""}\n\nMerci.`;
  }

  function disableWhatsAppLink() {
    prepareLink.removeAttribute("href");
    prepareLink.setAttribute("aria-disabled", "true");
    prepareLink.setAttribute("tabindex", "-1");
  }

  function updateMessagePreview() {
    const message = getPreparedMessage();

    if (!message) {
      disableWhatsAppLink();
      copyButton.disabled = true;
      messagePreview.value = "Choisissez un service pour préparer votre message.";
      return;
    }

    disableWhatsAppLink();
    copyButton.disabled = false;
    messagePreview.value = message;
    prepareLink.href = `${whatsappShareUrl}${encodeURIComponent(message)}`;
    prepareLink.setAttribute("aria-disabled", "false");
    prepareLink.removeAttribute("tabindex");
    status.textContent = "WhatsApp s’ouvrira avec le message prêt. Choisissez la conversation K-TECH, vérifiez le texte, puis envoyez-le.";
  }

  messageBuilder.addEventListener("input", updateMessagePreview);
  messageBuilder.addEventListener("change", updateMessagePreview);
  copyButton.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(messagePreview.value);
      status.textContent = "Message copié. Le bouton WhatsApp ouvrira aussi le partage avec ce texte prêt : choisissez K-TECH comme destinataire.";
    } catch (error) {
      messagePreview.select();
      status.textContent = "Copie automatique impossible. Le texte est sélectionné : vous pouvez le copier manuellement ou ouvrir WhatsApp avec le message prêt.";
    }
  });
}
