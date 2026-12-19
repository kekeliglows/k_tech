const messageBuilder = document.querySelector("#message-builder");

if (messageBuilder) {
  const serviceSelect = messageBuilder.querySelector("#requested-service");
  const detailsInput = messageBuilder.querySelector("#request-details");
  const messagePreview = messageBuilder.querySelector("#message-preview");
  const prepareLink = messageBuilder.querySelector("#prepare-whatsapp");
  const copyButton = messageBuilder.querySelector("#copy-whatsapp-message");
  const status = messageBuilder.querySelector("#message-builder-status");
  const whatsappUrl = "https://wa.me/message/5INQ64EBCUZRP1";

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

  function getPreparedMessage() {
    const service = serviceLabels[serviceSelect.value];
    if (!service) return "";

    const details = detailsInput.value.trim();
    return `Bonjour Kevin, je souhaite un renseignement et un devis pour ${service}.${details ? `\n\nPrécisions sur mon besoin : ${details}` : ""}\n\nMerci.`;
  }

  function updateMessagePreview() {
    const service = serviceLabels[serviceSelect.value];
    const details = detailsInput.value.trim();

    if (!service) {
      prepareLink.removeAttribute("href");
      prepareLink.setAttribute("aria-disabled", "true");
      prepareLink.setAttribute("tabindex", "-1");
      copyButton.disabled = true;
      messagePreview.value = "Choisissez un service pour préparer votre message.";
      return;
    }

    prepareLink.href = whatsappUrl;
    prepareLink.setAttribute("aria-disabled", "false");
    prepareLink.removeAttribute("tabindex");
    copyButton.disabled = false;
    messagePreview.value = getPreparedMessage();
    status.textContent = "Copiez le message, ouvrez WhatsApp, puis collez-le dans la conversation.";
  }

  messageBuilder.addEventListener("input", updateMessagePreview);
  messageBuilder.addEventListener("change", updateMessagePreview);
  copyButton.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(messagePreview.value);
      status.textContent = "Message copié. Ouvrez WhatsApp et collez-le dans la conversation.";
    } catch (error) {
      status.textContent = "Copie automatique impossible. Sélectionnez le message ci-dessus et copiez-le manuellement.";
    }
  });
}
