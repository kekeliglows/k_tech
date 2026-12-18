const assistantForm = document.querySelector("#assistant-form");
const assistantInput = document.querySelector("#assistant-input");
const chatMessages = document.querySelector("#chat-messages");
const quickQuestions = document.querySelector(".quick-questions");

const whatsappUrl = "https://api.whatsapp.com/message/VQN4ALXJA67ZB1?autoload=1&app_absent=0";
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
    answer: "K-TECH propose deux grandes catégories de services :\n• Web : sites vitrines et pages professionnelles, sites pour commerces, affichage mobile, contact WhatsApp, itinéraire Google Maps et mise à jour.\n• Informatique : installation de Windows, Office et logiciels, optimisation de PC, antivirus, maintenance, dépannage, déblocage de téléphone et assistance à domicile.\nLes prestations et tarifs sont précisés après échange.",
    actions: [{ href: "services.html", label: "Voir le catalogue" }, ...contactActions]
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
    priority: 8,
    terms: ["prix", "tarif", "tarifs", "coût", "combien", "paiement", "payer", "devis", "gratuit"],
    answer: "Les tarifs ne sont pas publiés : les services sont proposés sur devis, selon votre besoin. Aucun montant ni mode de paiement n’est indiqué sur le site. Décrivez votre demande à Kevin pour obtenir une réponse personnalisée.",
    actions: contactActions
  },
  {
    priority: 5,
    terms: ["email", "e-mail", "mail", "adresse mail", "téléphone", "numéro", "contacter", "contact", "joindre", "appeler", "whatsapp"],
    answer: "Vous pouvez joindre N'DJA BAHAM KEVIN par WhatsApp ou téléphone au 93 32 63 88, ou par e-mail à bahamkevinsonn@gmail.com.",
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

function addMessage(text, sender, actions = []) {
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

if (assistantForm && assistantInput && chatMessages && quickQuestions) {
  assistantForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const question = assistantInput.value.trim();
    if (!question) return;

    addMessage(question, "user");
    const response = findAnswer(question);
    addMessage(response.answer, "assistant", response.actions);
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
