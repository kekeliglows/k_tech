const quoteContent = document.querySelector("#quote-content");
const whatsappShareUrl = "https://wa.me/?text=";

if (quoteContent) {
  const serviceCatalog = {
    "site-vitrine": {
      name: "Site vitrine professionnel",
      category: "CRÉATION WEB",
      description: "Présentez votre entreprise, vos services et vos coordonnées avec un site clair adapté à votre activité.",
      priceGuide: "Repère publié au Togo : 150 000 à 250 000 FCFA pour un site de 1 à 5 pages, adapté au mobile, avec formulaire de contact et SEO de base. Ce n’est pas un tarif K-TECH.",
      message: "Bonjour Kevin, je souhaite un devis pour la création d’un site vitrine professionnel."
    },
    "site-commerce": {
      name: "Boutique, restaurant & salon",
      category: "SITE PROFESSIONNEL",
      description: "Mettez en valeur votre commerce, votre menu ou vos prestations sur une page adaptée à votre activité.",
      priceGuide: "Une page de présentation peut se rapprocher du repère vitrine (150 000 à 250 000 FCFA). Pour l’e-commerce, un prestataire publie 250 000 à 500 000 FCFA ; un autre annonce une boutique simple dès 400 000 FCFA et une offre professionnelle entre 900 000 et 2 800 000 FCFA. Ces repères externes ne sont pas ceux de K-TECH.",
      message: "Bonjour Kevin, je souhaite un devis pour un site présentant mon activité de boutique, restaurant ou salon."
    },
    "site-mobile": {
      name: "Web adapté au mobile",
      category: "WEB & VISIBILITÉ",
      description: "Un site adapté au téléphone avec les options de contact WhatsApp, d’itinéraire Google Maps ou de mise à jour à préciser selon votre projet.",
      priceGuide: "Le repère publié pour un site vitrine (150 000 à 250 000 FCFA) inclut déjà l’affichage mobile. Les sources consultées ne donnent pas de supplément public fiable pour WhatsApp ou Maps ; ces options sont à chiffrer selon le projet.",
      message: "Bonjour Kevin, je souhaite un devis pour un site adapté au mobile avec les options WhatsApp, Google Maps ou mise à jour qui correspondent à mon besoin."
    },
    "windows-office": {
      name: "Windows & Microsoft Office",
      category: "INSTALLATION",
      description: "Installation et configuration de Windows, d’Office, de Word, Excel, PowerPoint ou d’un logiciel à préciser.",
      priceGuide: "Aucun tarif local public vérifiable n’a été trouvé pour la main-d’œuvre d’installation. Demandez un devis K-TECH ; le coût d’une licence valide, si nécessaire, est distinct.",
      message: "Bonjour Kevin, je souhaite un devis pour l’installation ou la configuration de Windows, Microsoft Office ou d’un logiciel."
    },
    "maintenance-pc": {
      name: "Entretien & sécurité du PC",
      category: "DÉPANNAGE & SÉCURITÉ",
      description: "Nettoyage d’un ordinateur lent, maintenance, mises à jour ou installation d’un antivirus selon la situation.",
      priceGuide: "Une annonce de réparation PC à Lomé affiche « prix sur demande » et indique un diagnostic/devis gratuit, mais aucun prix de réparation. Le montant K-TECH dépendra du diagnostic et des pièces éventuelles.",
      message: "Bonjour Kevin, je souhaite un devis pour l’entretien, le dépannage ou la sécurité de mon ordinateur."
    },
    assistance: {
      name: "Dépannage & assistance à domicile",
      category: "ASSISTANCE",
      description: "Expliquez votre besoin informatique, votre demande d’assistance à domicile ou votre problème de téléphone.",
      priceGuide: "Aucun tarif public local vérifiable n’a été trouvé pour l’assistance à domicile ou le déblocage de téléphone. Le devis dépend du modèle, du problème et du lieu d’intervention.",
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
    const quotePriceGuide = document.querySelector("#quote-price-guide");
    const quoteMessage = document.querySelector("#quote-message");
    const whatsappLink = document.querySelector("#quote-whatsapp");
    const copyButton = document.querySelector("#copy-quote-message");
    const sendStatus = document.querySelector("#quote-send-status");

    serviceName.textContent = service.name;
    document.querySelector("#quote-page-title").textContent = service.name;
    document.querySelector("#quote-category").textContent = service.category;
    document.querySelector("#quote-description").textContent = service.description;
    quotePriceGuide.textContent = service.priceGuide;
    document.title = `Devis — ${service.name} | K-TECH`;

    function updateQuoteMessage() {
      const details = quoteDetails.value.trim();
      const message = `${service.message}\n\nAperçu du service : ${service.description}${details ? `\n\nPrécisions sur mon besoin : ${details}` : ""}\n\nMerci.`;
      quoteMessage.value = message;
      whatsappLink.href = `${whatsappShareUrl}${encodeURIComponent(message)}`;
      whatsappLink.setAttribute("aria-disabled", "false");
      whatsappLink.removeAttribute("tabindex");
    }

    quoteDetails.addEventListener("input", updateQuoteMessage);
    copyButton.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(quoteMessage.value);
        sendStatus.textContent = "Message copié. Le bouton WhatsApp ouvrira aussi le partage avec ce texte prêt : choisissez K-TECH comme destinataire.";
      } catch (error) {
        quoteMessage.select();
        sendStatus.textContent = "Copie automatique impossible. Le texte est sélectionné : vous pouvez le copier manuellement ou ouvrir WhatsApp avec le message prêt.";
      }
    });
    updateQuoteMessage();
  }
}
