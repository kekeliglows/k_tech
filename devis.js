const quoteContent = document.querySelector("#quote-content");
const whatsappContactUrl = "https://wa.me/message/5INQ64EBCUZRP1";

if (quoteContent) {
  const serviceCatalog = {
    "site-vitrine-simple": {
      name: "Site web vitrine simple · 1 page",
      category: "CRÉATION WEB",
      description: "Une page web pour présenter votre activité, vos services et vos coordonnées.",
      price: "Dès 60 000 F CFA",
      priceDetails: "Prix de départ communiqué par K-TECH pour un site vitrine simple d’une page.",
      message: "Bonjour Kevin, je souhaite un devis pour un site web vitrine simple d’une page."
    },
    "site-vitrine": {
      name: "Site web vitrine multipage",
      category: "CRÉATION WEB",
      description: "Un site de plusieurs pages pour détailler votre activité, vos services et vos coordonnées.",
      price: "Dès 100 000 F CFA",
      priceDetails: "Prix de départ communiqué par K-TECH pour un site vitrine multipage.",
      message: "Bonjour Kevin, je souhaite un devis pour un site web vitrine multipage."
    },
    "site-commerce": {
      name: "Boutique, restaurant & salon",
      category: "SITE PROFESSIONNEL",
      description: "Mettez en valeur votre commerce, votre menu ou vos prestations sur une page adaptée à votre activité.",
      price: "Sur devis",
      priceDetails: "Le prix dépend du contenu et des fonctionnalités souhaitées pour le commerce.",
      message: "Bonjour Kevin, je souhaite un devis pour un site présentant mon activité de boutique, restaurant ou salon."
    },
    "site-mobile": {
      name: "Web adapté au mobile",
      category: "WEB & VISIBILITÉ",
      description: "Un site adapté au téléphone avec les options de contact WhatsApp, d’itinéraire Google Maps ou de mise à jour à préciser selon votre projet.",
      price: "Sur devis",
      priceDetails: "Le tarif des intégrations WhatsApp, Google Maps et des mises à jour est à confirmer selon le projet.",
      message: "Bonjour Kevin, je souhaite un devis pour un site adapté au mobile avec les options WhatsApp, Google Maps ou mise à jour qui correspondent à mon besoin."
    },
    "windows-office": {
      name: "Installation de Windows 7/10/11",
      category: "INSTALLATION",
      description: "Installation de Windows 7, 10 ou 11 selon la compatibilité de l’ordinateur.",
      price: "5 000 F CFA",
      priceDetails: "Le coût d’une licence Windows valide est en supplément. Office et les autres logiciels ont un tarif distinct.",
      message: "Bonjour Kevin, je souhaite un devis pour l’installation de Windows 7, 10 ou 11."
    },
    "office-logiciels": {
      name: "Installation Office & logiciels",
      category: "BUREAUTIQUE",
      description: "Installation ou configuration de Microsoft Office ou d’un logiciel à préciser.",
      price: "Sur devis",
      priceDetails: "Le prix d’une licence valide, si nécessaire, est à confirmer séparément.",
      message: "Bonjour Kevin, je souhaite un devis pour l’installation d’Office ou d’un logiciel."
    },
    "diagnostic-informatique": {
      name: "Diagnostic informatique",
      category: "DIAGNOSTIC",
      description: "Diagnostic d’un ordinateur ou d’un problème informatique.",
      price: "2 000 F CFA",
      priceDetails: "Tarif communiqué par K-TECH pour le diagnostic informatique.",
      message: "Bonjour Kevin, je souhaite demander un diagnostic informatique."
    },
    "deblocage-telephone": {
      name: "Déblocage téléphone",
      category: "ASSISTANCE MOBILE",
      description: "Déblocage de téléphone selon le modèle et le type de verrouillage.",
      price: "Dès 5 000 F CFA",
      priceDetails: "Prix de départ communiqué par K-TECH ; à confirmer selon le modèle et le blocage.",
      message: "Bonjour Kevin, je souhaite un devis pour le déblocage de mon téléphone."
    },
    "maintenance-pc": {
      name: "Maintenance complète PC",
      category: "DÉPANNAGE & SÉCURITÉ",
      description: "Entretien complet de l’ordinateur, à préciser selon son état et votre besoin.",
      price: "Dès 8 000 F CFA",
      priceDetails: "Prix de départ communiqué par K-TECH ; le contenu exact de l’intervention est à confirmer.",
      message: "Bonjour Kevin, je souhaite un devis pour une maintenance complète de mon PC."
    },
    "nettoyage-physique-pc": {
      name: "Nettoyage physique PC",
      category: "ENTRETIEN",
      description: "Nettoyage physique de l’ordinateur.",
      price: "5 000 F CFA",
      priceDetails: "Tarif communiqué par K-TECH pour le nettoyage physique du PC.",
      message: "Bonjour Kevin, je souhaite faire nettoyer physiquement mon PC."
    },
    "optimisation-pc": {
      name: "Nettoyage & optimisation PC",
      category: "OPTIMISATION",
      description: "Nettoyage logiciel et optimisation des performances de l’ordinateur.",
      price: "3 000 F CFA",
      priceDetails: "Tarif communiqué par K-TECH pour le nettoyage et l’optimisation du PC.",
      message: "Bonjour Kevin, je souhaite un nettoyage et une optimisation de mon PC."
    },
    "pack-entretien-pc": {
      name: "Pack Entretien PC",
      category: "FORFAIT ENTRETIEN",
      description: "Pack d’entretien informatique pour PC.",
      price: "7 000 F CFA",
      priceDetails: "Tarif communiqué par K-TECH ; les éléments inclus dans le pack sont à confirmer.",
      message: "Bonjour Kevin, je souhaite le Pack Entretien PC."
    },
    assistance: {
      name: "Assistance informatique à domicile",
      category: "ASSISTANCE",
      description: "Assistance informatique à domicile selon le problème et le lieu d’intervention.",
      price: "Sur devis",
      priceDetails: "Disponibilité et frais de déplacement à confirmer avec K-TECH.",
      message: "Bonjour Kevin, je souhaite un devis pour une assistance informatique à domicile."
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
    const quotePrice = document.querySelector("#quote-price");
    const quotePriceGuide = document.querySelector("#quote-price-guide");
    const quoteMessage = document.querySelector("#quote-message");
    const whatsappLink = document.querySelector("#quote-whatsapp");
    const sendStatus = document.querySelector("#quote-send-status");

    serviceName.textContent = service.name;
    document.querySelector("#quote-page-title").textContent = service.name;
    document.querySelector("#quote-category").textContent = service.category;
    document.querySelector("#quote-description").textContent = service.description;
    quotePrice.textContent = service.price;
    quotePriceGuide.textContent = service.priceDetails;
    document.title = `Devis — ${service.name} | K-TECH`;

    function updateQuoteMessage() {
      const details = quoteDetails.value.trim();
      const message = `${service.message}\n\nDevis K-TECH\nPrestation : ${service.name}\nTarif : ${service.price}\n${service.priceDetails}\n\nAperçu : ${service.description}${details ? `\n\nPrécisions sur mon besoin : ${details}` : ""}\n\nMerci de confirmer les modalités avant l’intervention.`;
      quoteMessage.value = message;
      whatsappLink.href = whatsappContactUrl;
      whatsappLink.setAttribute("aria-disabled", "false");
      whatsappLink.removeAttribute("tabindex");
    }

    quoteDetails.addEventListener("input", updateQuoteMessage);
    whatsappLink.addEventListener("click", async (event) => {
      if (!quoteMessage.value) {
        event.preventDefault();
        sendStatus.textContent = "Le message du devis n’est pas disponible. Rechargez la page et réessayez.";
        return;
      }

      try {
        await navigator.clipboard.writeText(quoteMessage.value);
        sendStatus.textContent = "La conversation K-TECH s’ouvre. Le message du devis est copié : collez-le dans WhatsApp puis envoyez-le.";
      } catch (error) {
        quoteMessage.select();
        sendStatus.textContent = "La conversation K-TECH s’ouvre. La copie automatique a échoué : le message est sélectionné pour une copie manuelle.";
      }
    });
    updateQuoteMessage();
  }
}
