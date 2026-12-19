const whatsappUrl = "https://wa.me/message/5INQ64EBCUZRP1";
const contactActions = [
  { href: whatsappUrl, label: "Écrire sur WhatsApp", external: true },
  { href: "mailto:bahamkevinsonn@gmail.com", label: "Envoyer un e-mail" }
];

const knowledgeBase = [
  {
    priority: 9,
    terms: ["intelligence artificielle", "ia", "assistant connecté", "assistant connectée", "modèle génératif", "api", "connectée", "envoie mes questions", "données personnelles"],
    answer: "Je ne suis pas un modèle génératif connecté à Internet : je suis un assistant FAQ local, avec des réponses préparées à partir des informations K-TECH et une recherche par mots-clés. Vos questions restent dans ce navigateur et ne sont pas envoyées à un service externe."
  },
  {
    priority: 2,
    terms: ["bonjour", "salut", "bonsoir", "hello", "coucou"],
    answer: "Bonjour ! Je peux vous renseigner sur les services web et informatiques de K-TECH, les devis et les contacts. Que souhaitez-vous savoir ?"
  },
  {
    priority: 1,
    terms: ["qui es tu", "qui êtes vous", "nom", "kevin", "k-tech", "fondateur"],
    answer: "K-TECH est le service de N'DJA BAHAM KEVIN. Il propose de la création web et de l’assistance informatique."
  },
  {
    priority: 1,
    terms: ["service", "services", "prestation", "prestations", "propose", "offre", "activité", "expertise"],
    answer: "K-TECH propose deux grandes catégories de services :\n• Web : sites vitrines et pages professionnelles, sites pour commerces, affichage mobile, contact WhatsApp, itinéraire Google Maps et mise à jour.\n• Informatique : installation de Windows, Office et logiciels, optimisation de PC, antivirus, maintenance, dépannage, déblocage de téléphone et assistance à domicile.\nLa page Tarifs présente les repères de prix publiés au Togo ; le devis exact K-TECH est confirmé selon votre besoin.",
    actions: [{ href: "services.html", label: "Voir le catalogue" }, { href: "tarifs.html", label: "Voir les repères de prix" }, ...contactActions]
  },
  {
    priority: 3,
    terms: ["site vitrine", "site web", "site internet", "créer un site", "creation de site", "site"],
    answer: "K-TECH réalise des sites vitrines et des pages professionnelles pour présenter une activité, ses services et ses coordonnées. Le contenu, le rendu mobile et les fonctionnalités sont à définir selon votre projet. Demandez un devis pour préciser le périmètre.",
    actions: [{ href: "services.html", label: "Voir les services web" }, ...contactActions]
  },
  {
    priority: 5,
    terms: ["boutique", "restaurant", "resto", "salon", "commerce", "magasin"],
    answer: "K-TECH propose des pages web adaptées aux boutiques, restaurants, salons et autres commerces, pour présenter leur activité et leurs services. Les fonctions spécifiques (par exemple commande, panier ou paiement en ligne) ne sont pas précisées dans les informations disponibles : contactez Kevin pour vérifier la faisabilité et le devis.",
    actions: contactActions
  },
  {
    priority: 4,
    terms: ["mobile", "téléphone site", "responsive", "whatsapp site", "google maps", "itinéraire", "carte"],
    answer: "Les prestations web mentionnent un affichage adapté aux mobiles, un contact WhatsApp et un itinéraire Google Maps. Les éléments exacts à intégrer à votre site sont à définir avec vous.",
    actions: [{ href: "services.html", label: "Voir les services web" }, ...contactActions]
  },
  {
    priority: 2,
    terms: ["mise à jour site", "maintenance site", "modifier mon site", "modifier site"],
    answer: "La mise à jour d’un site fait partie des prestations mentionnées. Décrivez les changements souhaités et précisez si le site existe déjà afin que K-TECH puisse étudier votre demande.",
    actions: contactActions
  },
  {
    priority: 4,
    terms: ["windows", "windows 7", "windows 8", "windows 10", "windows 11", "installer windows"],
    answer: "L’offre K-TECH mentionne l’installation de Windows 7, 8, 10 et 11. La version possible dépend de la compatibilité de l’ordinateur et de la licence disponible ; à confirmer avant l’intervention.",
    actions: contactActions
  },
  {
    priority: 4,
    terms: ["office", "word", "excel", "powerpoint", "bureautique"],
    answer: "L’installation et la configuration de Microsoft Office, notamment Word, Excel et PowerPoint, sont proposées. La version et la licence doivent être confirmées selon votre besoin.",
    actions: contactActions
  },
  {
    priority: 3,
    terms: ["logiciel", "logiciels", "installer une application", "installation"],
    answer: "K-TECH propose l’installation de logiciels. Envoyez le nom du logiciel et les informations sur votre appareil pour vérifier les prérequis et convenir de la suite.",
    actions: contactActions
  },
  {
    priority: 4,
    terms: ["pc lent", "ordinateur lent", "ordinateur est lent", "mon ordinateur est lent", "ordinateur rame", "ordinateur ralenti", "lent", "lente", "nettoyage pc", "optimiser", "optimisation"],
    answer: "Le nettoyage et l’optimisation des ordinateurs lents font partie du catalogue, avec la maintenance informatique. La cause ne peut être déterminée sans examiner l’appareil ; décrivez les symptômes à Kevin.",
    actions: contactActions
  },
  {
    priority: 4,
    terms: ["antivirus", "virus", "sécurité pc", "protection pc", "malware"],
    answer: "K-TECH propose l’installation d’antivirus et des services de maintenance informatique. Pour un appareil infecté ou des données importantes, décrivez la situation avant toute intervention.",
    actions: contactActions
  },
  {
    priority: 4,
    terms: ["dépannage", "panne", "réparer", "problème informatique", "assistance informatique"],
    answer: "K-TECH propose du dépannage et de l’assistance informatique. Indiquez le modèle de l’appareil, le problème rencontré et les messages d’erreur éventuels ; le diagnostic et le devis seront à confirmer.",
    actions: contactActions
  },
  {
    priority: 4,
    terms: ["déblocage", "débloquer téléphone", "téléphone bloqué", "débloquer mon portable"],
    answer: "Le déblocage de téléphone figure parmi les services annoncés. La solution dépend du modèle et du type de blocage. Contactez Kevin avec ces précisions pour vérifier la prise en charge.",
    actions: contactActions
  },
  {
    priority: 4,
    terms: ["domicile", "à domicile", "chez moi", "intervention maison", "déplacement"],
    answer: "L’assistance à domicile est mentionnée dans les services K-TECH. La zone couverte, la disponibilité et les modalités ne sont pas précisées ici : contactez Kevin pour les confirmer.",
    actions: contactActions
  },
  {
    priority: 11,
    terms: ["prix site vitrine", "prix d un site vitrine", "tarif site vitrine", "combien coute un site vitrine", "cout site vitrine", "cout d un site vitrine"],
    answer: "Repère publié au Togo : 150 000 à 250 000 FCFA pour un site vitrine de 1 à 5 pages avec affichage mobile, formulaire de contact et SEO de base. C’est un prix de marché publié, pas un tarif K-TECH ; le périmètre et le contenu font varier le devis.",
    actions: [{ href: "tarifs.html", label: "Voir les tarifs et les sources" }, ...contactActions]
  },
  {
    priority: 12,
    terms: ["prix boutique en ligne", "prix d une boutique en ligne", "tarif boutique en ligne", "tarif d une boutique en ligne", "prix ecommerce", "prix e-commerce", "tarif ecommerce", "prix site commerce", "prix site restaurant", "prix site boutique", "combien coute une boutique", "combien coute une boutique en ligne", "combien coute un site ecommerce"],
    answer: "Pour un simple site de présentation, le repère d’un site vitrine publié au Togo est de 150 000 à 250 000 FCFA. Pour l’e-commerce, les prix publiés diffèrent selon l’offre : 250 000 à 500 000 FCFA chez Genius Technologie ; chez TPG Technologies, une boutique simple commence à 400 000 FCFA et l’offre professionnelle est annoncée entre 900 000 et 2 800 000 FCFA. Ce sont des repères externes, pas les tarifs K-TECH.",
    actions: [{ href: "tarifs.html", label: "Voir les tarifs et les sources" }, ...contactActions]
  },
  {
    priority: 11,
    terms: ["prix site mobile", "prix d un site mobile", "tarif site mobile", "prix responsive", "prix whatsapp site", "prix google maps site", "tarif integration whatsapp"],
    answer: "L’affichage mobile est inclus dans le repère publié de 150 000 à 250 000 FCFA pour un site vitrine. Je n’ai pas trouvé de prix public local fiable pour ajouter WhatsApp ou Google Maps : ces options doivent être chiffrées selon le projet.",
    actions: [{ href: "tarifs.html", label: "Voir les tarifs et les sources" }, ...contactActions]
  },
  {
    priority: 11,
    terms: ["prix installation windows", "prix installation de windows", "tarif installation windows", "combien coute installation windows", "combien coute l installation de windows", "combien coute windows", "prix installation office", "tarif installation logiciel", "prix windows office"],
    answer: "Je n’ai pas trouvé de prix local public vérifiable pour la main-d’œuvre d’installation de Windows, Office ou d’un logiciel. Le devis dépend de l’ordinateur et de l’intervention ; une licence valide, si nécessaire, est à prévoir séparément.",
    actions: [{ href: "tarifs.html", label: "Voir les tarifs et les sources" }, ...contactActions]
  },
  {
    priority: 11,
    terms: ["prix depannage pc", "prix de depannage pc", "tarif depannage pc", "combien coute depannage pc", "prix maintenance pc", "prix reparation ordinateur", "prix de reparation ordinateur", "tarif reparation ordinateur", "combien coute la reparation ordinateur", "combien coute la reparation de mon ordinateur", "prix antivirus", "prix nettoyage pc"],
    answer: "Une annonce de réparateur à Lomé indique « prix sur demande » et mentionne un diagnostic et un devis gratuits, mais ne publie pas le prix de réparation. Le tarif K-TECH doit être confirmé après avoir précisé le problème et les pièces éventuelles.",
    actions: [{ href: "tarifs.html", label: "Voir les tarifs et les sources" }, ...contactActions]
  },
  {
    priority: 11,
    terms: ["prix assistance domicile", "prix assistance a domicile", "prix de l assistance a domicile", "tarif assistance domicile", "tarif assistance a domicile", "prix depannage domicile", "prix depannage a domicile", "prix debloquer telephone", "prix deblocage telephone", "prix deblocage du telephone", "combien coute debloquer telephone", "tarif debloquer telephone"],
    answer: "Je n’ai pas trouvé de tarif public local vérifiable pour l’assistance à domicile ou le déblocage de téléphone. Le devis dépend du modèle, du problème et du lieu d’intervention.",
    actions: [{ href: "tarifs.html", label: "Voir les tarifs et les sources" }, ...contactActions]
  },
  {
    priority: 7,
    terms: ["comment obtenir un devis", "demander un devis", "devis personnalise", "preparer un devis", "devis"],
    answer: "Choisissez votre service dans le catalogue puis cliquez sur « Demander un devis » : le message WhatsApp sera préparé avec l’aperçu correspondant. La page Tarifs présente des repères externes, pas les prix officiels de K-TECH. Kevin confirmera le montant après avoir précisé votre besoin.",
    actions: [{ href: "services.html", label: "Choisir un service" }, { href: "tarifs.html", label: "Voir les repères de prix" }, ...contactActions]
  },
  {
    priority: 8,
    terms: ["prix", "tarif", "tarifs", "coût", "combien", "paiement", "payer"],
    answer: "Repères de marché publiés au Togo : un site vitrine coûte 150 000 à 250 000 FCFA. Pour l’e-commerce, les prix publiés vont de 250 000 à 500 000 FCFA chez un prestataire et de 400 000 FCFA au départ jusqu’à 2 800 000 FCFA chez un autre, selon la formule. Pour l’installation Windows/Office, l’assistance et la réparation PC, les sources consultées ne donnent pas de tarif local fiable pour la main-d’œuvre. Ces repères ne sont pas les prix officiels de K-TECH.",
    actions: [{ href: "tarifs.html", label: "Voir tous les tarifs et sources" }, ...contactActions]
  },
  {
    priority: 5,
    terms: ["email", "e-mail", "mail", "adresse mail", "téléphone", "numéro", "contacter", "contact", "joindre", "appeler", "whatsapp"],
    answer: "Vous pouvez joindre N'DJA BAHAM KEVIN avec le lien WhatsApp fourni sur la page Contact ou par e-mail à bahamkevinsonn@gmail.com.",
    actions: contactActions
  },
  {
    priority: 4,
    terms: ["délai", "délais", "quand", "disponible", "disponibilité", "horaire", "horaires", "zone", "où", "ville"],
    answer: "Les délais, horaires, disponibilités et zones d’intervention ne sont pas précisés dans les informations du site. Contactez Kevin pour vérifier selon votre demande.",
    actions: contactActions
  },
  {
    priority: 6,
    terms: ["licence", "licence windows", "licence office", "activation", "activer windows", "activer office", "clé"],
    answer: "L’installation et l’activation dépendent d’une licence valide et de la compatibilité de l’appareil. Les modalités de licence ne sont pas précisées ici ; demandez confirmation à K-TECH avant l’intervention.",
    actions: contactActions
  }
];

function normalizeText(text) {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[’']/g, " ")
    .replace(/[^\p{L}\p{N}\s-]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function findAnswer(question) {
  const normalizedQuestion = normalizeText(question);
  let bestMatch = null;
  let bestScore = 0;

  knowledgeBase.forEach((entry) => {
    const matchedTerms = entry.terms.filter((term) => normalizedQuestion.includes(normalizeText(term)));
    if (!matchedTerms.length) return;

    const score = entry.priority * 10 + matchedTerms.reduce((total, term) => total + normalizeText(term).length + 1, 0);

    if (score > bestScore) {
      bestMatch = entry;
      bestScore = score;
    }
  });

  return bestMatch || {
    answer: "Je n’ai pas trouvé cette information dans le guide K-TECH. Les prix, délais et modalités dépendent du besoin ; contactez directement Kevin pour une réponse fiable.",
    actions: contactActions
  };
}

function addMessage(chatMessages, text, sender, actions = []) {
  const message = document.createElement("article");
  message.className = `chat-message is-${sender}`;

  const speaker = document.createElement("span");
  speaker.className = "chat-speaker";
  speaker.textContent = sender === "user" ? "VOUS" : "K-TECH";

  const content = document.createElement("p");
  content.textContent = text;

  message.append(speaker, content);

  if (actions.length) {
    const actionList = document.createElement("div");
    actionList.className = "chat-actions";
    actions.forEach((action) => {
      const link = document.createElement("a");
      link.href = action.href;
      link.textContent = action.label;
      if (action.external) {
        link.target = "_blank";
        link.rel = "noopener noreferrer";
      }
      actionList.append(link);
    });
    message.append(actionList);
  }

  chatMessages.append(message);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function initializeChat(container) {
  const assistantForm = container.querySelector(".assistant-form");
  const assistantInput = assistantForm?.querySelector("input");
  const chatMessages = container.querySelector(".chat-messages");
  const quickQuestions = container.querySelector(".quick-questions");

  if (!assistantForm || !assistantInput || !chatMessages || !quickQuestions) return;

  assistantForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const question = assistantInput.value.trim();
    if (!question) return;

    addMessage(chatMessages, question, "user");
    const response = findAnswer(question);
    addMessage(chatMessages, response.answer, "assistant", response.actions);
    assistantInput.value = "";
    assistantInput.focus();
  });

  quickQuestions.addEventListener("click", (event) => {
    const button = event.target.closest("[data-question]");
    if (!button) return;
    assistantInput.value = button.dataset.question;
    assistantForm.requestSubmit();
  });
}

document.querySelectorAll(".assistant-panel").forEach(initializeChat);

const widgetMarkup = `
  <aside class="chat-widget" aria-label="Assistant K-TECH">
    <section class="chat-widget-panel assistant-panel" id="chat-widget-panel" aria-label="Conversation avec l’assistant K-TECH" hidden>
      <div class="assistant-topline">
        <div class="assistant-avatar" aria-hidden="true">K</div>
        <div><h2>Assistant K-TECH</h2><p><span class="status-dot"></span> Disponible · Guide intégré</p></div>
        <span class="assistant-local-badge">LOCAL</span>
        <button class="chat-widget-close" type="button" aria-label="Fermer le chatbot">×</button>
      </div>
      <div class="chat-messages" role="log" aria-live="polite" aria-relevant="additions text" aria-label="Conversation avec l’assistant">
        <article class="chat-message is-assistant"><span class="chat-speaker">K-TECH</span><p>Bonjour ! Je peux vous renseigner sur les services web et informatiques de K-TECH, les devis et les contacts. Que souhaitez-vous savoir ?</p></article>
      </div>
      <div class="quick-questions" aria-label="Questions suggérées">
        <button type="button" data-question="Quels services proposes-tu ?">Quels services proposes-tu ?</button>
        <button type="button" data-question="Comment obtenir un devis ?">Comment obtenir un devis ?</button>
        <button type="button" data-question="Quel est le contact WhatsApp ?">Contact WhatsApp ?</button>
      </div>
      <form class="assistant-form">
        <label class="visually-hidden" for="chat-widget-input">Votre question</label>
        <input id="chat-widget-input" name="question" type="text" maxlength="400" placeholder="Écrivez votre question…" autocomplete="off" required>
        <button type="submit" aria-label="Envoyer la question">Envoyer <span aria-hidden="true">↗</span></button>
      </form>
      <p class="assistant-disclaimer">Assistant FAQ local : vos questions ne sont pas envoyées à un service externe.</p>
    </section>
    <button class="chat-widget-toggle" type="button" aria-expanded="false" aria-controls="chat-widget-panel" aria-label="Ouvrir le chatbot K-TECH">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 11.5a7.5 7.5 0 0 1-7.5 7.5H5l1.7-3.1A7.5 7.5 0 1 1 20 11.5Z" /></svg>
      <span class="chat-widget-hint">Une question ?</span>
    </button>
  </aside>`;

document.body.insertAdjacentHTML("beforeend", widgetMarkup);

const chatWidget = document.querySelector(".chat-widget");
const widgetPanel = chatWidget.querySelector(".chat-widget-panel");
const widgetToggle = chatWidget.querySelector(".chat-widget-toggle");
const widgetClose = chatWidget.querySelector(".chat-widget-close");
const widgetInput = chatWidget.querySelector(".assistant-form input");

initializeChat(widgetPanel);

function setWidgetOpen(isOpen) {
  widgetPanel.hidden = !isOpen;
  widgetToggle.setAttribute("aria-expanded", String(isOpen));
  widgetToggle.setAttribute("aria-label", isOpen ? "Fermer le chatbot K-TECH" : "Ouvrir le chatbot K-TECH");
  if (isOpen) widgetInput.focus();
}

widgetToggle.addEventListener("click", () => {
  setWidgetOpen(widgetPanel.hidden);
});

widgetClose.addEventListener("click", () => {
  setWidgetOpen(false);
  widgetToggle.focus();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !widgetPanel.hidden) {
    setWidgetOpen(false);
    widgetToggle.focus();
  }
});
