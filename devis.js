const quoteContent = document.querySelector("#quote-content");
const whatsappUrl = "https://wa.me/message/5INQ64EBCUZRP1";

if (quoteContent) {
  const serviceCatalog = {
    "site-vitrine": {
      name: "Site vitrine professionnel",
      category: "CRÉATION WEB",
      description: "Présentez votre entreprise, vos services et vos coordonnées avec un site clair adapté à votre activité.",
      message: "Bonjour Kevin, je souhaite un devis pour la création d’un site vitrine professionnel."
    },
    "site-commerce": {
      name: "Boutique, restaurant & salon",
      category: "SITE PROFESSIONNEL",
      description: "Mettez en valeur votre commerce, votre menu ou vos prestations sur une page adaptée à votre activité.",
      message: "Bonjour Kevin, je souhaite un devis pour un site présentant mon activité de boutique, restaurant ou salon."
    },
    "site-mobile": {
      name: "Web adapté au mobile",
      category: "WEB & VISIBILITÉ",
      description: "Un site adapté au téléphone avec les options de contact WhatsApp, d’itinéraire Google Maps ou de mise à jour à préciser selon votre projet.",
      message: "Bonjour Kevin, je souhaite un devis pour un site adapté au mobile avec les options WhatsApp, Google Maps ou mise à jour qui correspondent à mon besoin."
    },
    "windows-office": {
      name: "Windows & Microsoft Office",
      category: "INSTALLATION",
      description: "Installation et configuration de Windows, d’Office, de Word, Excel, PowerPoint ou d’un logiciel à préciser.",
      message: "Bonjour Kevin, je souhaite un devis pour l’installation ou la configuration de Windows, Microsoft Office ou d’un logiciel."
    },
    "maintenance-pc": {
      name: "Entretien & sécurité du PC",
      category: "DÉPANNAGE & SÉCURITÉ",
      description: "Nettoyage d’un ordinateur lent, maintenance, mises à jour ou installation d’un antivirus selon la situation.",
      message: "Bonjour Kevin, je souhaite un devis pour l’entretien, le dépannage ou la sécurité de mon ordinateur."
    },
    assistance: {
      name: "Dépannage & assistance à domicile",
      category: "ASSISTANCE",
      description: "Expliquez votre besoin informatique, votre demande d’assistance à domicile ou votre problème de téléphone.",
      message: "Bonjour Kevin, je souhaite un devis pour une assistance informatique, un dépannage à domicile ou un problème de téléphone."
    }
  };

  const requestedService = new URLSearchParams(window.location.search).get("service");
  const service = serviceCatalog[requestedService];
  const quoteError = document.querySelector("#quote-error");

  if (!service) {
    quoteContent.hidden = true;
    quoteError.hidden = false;
  } else {
    const serviceName = document.querySelector("#quote-service-name");
    const quoteDetails = document.querySelector("#quote-details");
    const quoteMessage = document.querySelector("#quote-message");
    const whatsappLink = document.querySelector("#quote-whatsapp");
    const copyButton = document.querySelector("#copy-quote-message");
    const sendStatus = document.querySelector("#quote-send-status");

    serviceName.textContent = service.name;
    document.querySelector("#quote-page-title").textContent = service.name;
    document.querySelector("#quote-category").textContent = service.category;
    document.querySelector("#quote-description").textContent = service.description;
    document.title = `Devis — ${service.name} | K-TECH`;

    function updateQuoteMessage() {
      const details = quoteDetails.value.trim();
      const message = `${service.message}\n\nAperçu du service : ${service.description}${details ? `\n\nPrécisions sur mon besoin : ${details}` : ""}\n\nMerci.`;
      quoteMessage.value = message;
      whatsappLink.removeAttribute("href");
      whatsappLink.setAttribute("aria-disabled", "true");
      whatsappLink.setAttribute("tabindex", "-1");
    }

    quoteDetails.addEventListener("input", updateQuoteMessage);
    copyButton.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(quoteMessage.value);
        whatsappLink.href = whatsappUrl;
        whatsappLink.setAttribute("aria-disabled", "false");
        whatsappLink.removeAttribute("tabindex");
        sendStatus.textContent = "Message copié. Cliquez sur « 2. Ouvrir WhatsApp », collez le message dans la conversation, puis envoyez-le.";
      } catch (error) {
        quoteMessage.select();
        whatsappLink.href = whatsappUrl;
        whatsappLink.setAttribute("aria-disabled", "false");
        whatsappLink.removeAttribute("tabindex");
        sendStatus.textContent = "Copie automatique impossible. Copiez manuellement le message sélectionné, puis ouvrez WhatsApp et collez-le dans la conversation.";
      }
    });
    updateQuoteMessage();
  }
}
