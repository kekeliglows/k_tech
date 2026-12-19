  const serviceLabels = {
    "webshop": "Création ou refonte d'une boutique en ligne simple.",
    "site-responsive": "Mise en ligne d'un site vitrine pour une entreprise ou une activité locale.",
    "logo": "Création d'un logo ou d'une identité visuelle simple.",
    "print": "Conception d'une carte de visite, d'un affichage ou d'un document imprimable.",
    "photo": "Prestation photo pour une boutique, un restaurant, un salon ou ses prestations.",
    "site-mobile": "Un site adapté au téléphone avec les options WhatsApp, Google Maps ou mise à jour à préciser.",
    "windows-office": "Installation ou configuration de Windows, Microsoft Office ou d'un logiciel.",
    "maintenance-pc": "Nettoyage, maintenance, mises à jour ou antivirus pour un ordinateur.",
    "telephone": "Assistance ou déblocage de téléphone selon le modèle et la situation.",
    "domicile": "Assistance informatique à domicile, selon la disponibilité et le besoin.",
    "autre": "Une demande de service à préciser avec Kevin."
  };

  const serviceDescriptions = {
    "webshop": "Création ou refonte d'une boutique en ligne simple.",
    "site-responsive": "Mise en ligne d'un site vitrine pour une entreprise ou une activité locale.",
    "logo": "Création d'un logo ou d'une identité visuelle simple.",
    "print": "Conception d'une carte de visite, d'un affichage ou d'un document imprimable.",
    "photo": "Prestation photo pour une boutique, un restaurant, un salon ou ses prestations.",
    "site-mobile": "Un site adapté au téléphone avec les options WhatsApp, Google Maps ou mise à jour à préciser.",
    "windows-office": "Installation ou configuration de Windows, Microsoft Office ou d'un logiciel.",
    "maintenance-pc": "Nettoyage, maintenance, mises à jour ou antivirus pour un ordinateur.",
    "telephone": "Assistance ou déblocage de téléphone selon le modèle et la situation.",
    "domicile": "Assistance informatique à domicile, selon la disponibilité et le besoin.",
    "autre": "Une demande de service à préciser avec Kevin."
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

    copyButton.disabled = false;
    messagePreview.value = message;
    prepareLink.href = `${whatsappShareUrl}${encodeURIComponent(message)}`;
    prepareLink.setAttribute("aria-disabled", "false");
    prepareLink.removeAttribute("tabindex");
    status.textContent = "WhatsApp s'ouvrira avec le message prêt. Vérifiez le texte, puis envoyez-le.";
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


