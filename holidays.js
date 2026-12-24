(() => {
  // Togo holiday dates are cross-checked against published 2026/2027 calendars; lunar dates remain indicative.
  const timeZone = "Africa/Lome";
  const dayInMilliseconds = 24 * 60 * 60 * 1000;
  const islamicDateFormatter = new Intl.DateTimeFormat("en-u-ca-islamic-umalqura-nu-latn", {
    day: "numeric",
    month: "numeric",
    timeZone
  });
  const frenchDateFormatter = new Intl.DateTimeFormat("fr-TG", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone
  });

  function toDateKey(date) {
    return date.toISOString().slice(0, 10);
  }

  function dateFor(year, month, day) {
    return new Date(Date.UTC(year, month - 1, day, 12));
  }

  function addDays(date, days) {
    return new Date(date.getTime() + days * dayInMilliseconds);
  }

  function easterSunday(year) {
    const a = year % 19;
    const b = Math.floor(year / 100);
    const c = year % 100;
    const d = Math.floor(b / 4);
    const e = b % 4;
    const f = Math.floor((b + 8) / 25);
    const g = Math.floor((b - f + 1) / 3);
    const h = (19 * a + b - d - g + 15) % 30;
    const i = Math.floor(c / 4);
    const k = c % 4;
    const l = (32 + 2 * e + 2 * i - h - k) % 7;
    const m = Math.floor((a + 11 * h + 22 * l) / 451);
    const month = Math.floor((h + l - 7 * m + 114) / 31);
    const day = ((h + l - 7 * m + 114) % 31) + 1;
    return dateFor(year, month, day);
  }

  function islamicFestivalDates(year) {
    const dates = {};
    for (let month = 1; month <= 12; month += 1) {
      const daysInMonth = new Date(Date.UTC(year, month, 0)).getUTCDate();
      for (let day = 1; day <= daysInMonth; day += 1) {
        const date = dateFor(year, month, day);
        const parts = islamicDateFormatter.formatToParts(date);
        const islamicMonth = Number(parts.find((part) => part.type === "month").value);
        const islamicDay = Number(parts.find((part) => part.type === "day").value);
        if (islamicMonth === 10 && islamicDay === 1) dates.korite = date;
        if (islamicMonth === 12 && islamicDay === 10) dates.tabaski = date;
      }
    }
    return dates;
  }

  function holidaysForYear(year) {
    const easter = easterSunday(year);
    const islamicDates = islamicFestivalDates(year);

    return [
      { id: "new-year", name: "🎆 Nouvel An", approach: "du Nouvel An", greeting: "une excellente nouvelle année 🥂✨", past: "le Nouvel An", date: dateFor(year, 1, 1) },
      { id: "liberation-day", name: "🇹🇬 Fête de la Libération", approach: "de la Fête de la Libération", greeting: "une belle Fête de la Libération 🇹🇬✊", past: "la Fête de la Libération", date: dateFor(year, 1, 13) },
      { id: "korite", name: "🌙 Korité", approach: "de la Korité", greeting: "une belle fête de Korité 🌙🤲", past: "la Korité", date: islamicDates.korite, tentative: true },
      { id: "easter-monday", name: "🐣 Lundi de Pâques", approach: "de Pâques", greeting: "de belles fêtes de Pâques 🐣🌷", past: "Pâques", date: addDays(easter, 1) },
      { id: "independence-day", name: "🇹🇬 Fête de l’Indépendance du Togo", approach: "de l’Indépendance du Togo", greeting: "une belle fête de l’Indépendance du Togo 🇹🇬🎉", past: "la fête de l’Indépendance du Togo", date: dateFor(year, 4, 27) },
      { id: "labour-day", name: "🛠️ Fête du Travail", approach: "de la Fête du Travail", greeting: "une belle Fête du Travail 💪🌿", past: "la Fête du Travail", date: dateFor(year, 5, 1) },
      { id: "ascension", name: "☁️ Ascension", approach: "de l’Ascension", greeting: "une belle fête de l’Ascension 🙏✨", past: "l’Ascension", date: addDays(easter, 39) },
      { id: "tabaski", name: "🐑 Tabaski", approach: "de la Tabaski", greeting: "une belle fête de Tabaski 🐑🌙", past: "la Tabaski", date: islamicDates.tabaski, tentative: true },
      { id: "whit-monday", name: "🔥 Lundi de Pentecôte", approach: "de la Pentecôte", greeting: "une belle fête de Pentecôte 🕊️🔥", past: "la Pentecôte", date: addDays(easter, 50) },
      { id: "martyrs-day", name: "🕯️ Journée des Martyrs", approach: "de la Journée des Martyrs", date: dateFor(year, 6, 21), memorial: true },
      { id: "assumption", name: "🌹 Assomption", approach: "de l’Assomption", greeting: "une belle fête de l’Assomption 🌹🙏", past: "l’Assomption", date: dateFor(year, 8, 15) },
      { id: "lome-commemoration", name: "🕯️ Commémoration de l’attaque de Lomé", approach: "de la Commémoration de l’attaque de Lomé", date: dateFor(year, 9, 23), memorial: true },
      { id: "all-saints", name: "🕊️ Toussaint", approach: "de la Toussaint", greeting: "une belle fête de la Toussaint 🕊️💐", past: "la Toussaint", date: dateFor(year, 11, 1) },
      { id: "christmas", name: "🎄 Noël", approach: "de Noël", greeting: "de belles fêtes de Noël 🎄🎁", past: "Noël", date: dateFor(year, 12, 25) }
    ].filter((holiday) => holiday.date);
  }

  function todayInTogo() {
    const parts = new Intl.DateTimeFormat("en-CA", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      timeZone
    }).formatToParts(new Date());
    const values = Object.fromEntries(parts.map((part) => [part.type, part.value]));
    return dateFor(Number(values.year), Number(values.month), Number(values.day));
  }

  function getHolidayMessage(holiday, daysUntil) {
    if (holiday.memorial) {
      if (daysUntil > 0) {
        return `🕯️ À l’approche ${holiday.approach}, K-TECH se joint au devoir de mémoire.`;
      }
      if (daysUntil === 0) {
        return `🕯️ En cette journée de mémoire, K-TECH rend hommage à l’occasion ${holiday.approach}.`;
      }
      return `🕯️ K-TECH garde le souvenir de cette journée de mémoire.`;
    }
    if (daysUntil > 0) {
      return `⏳ À l’approche ${holiday.approach}, K-TECH vous adresse ses meilleurs vœux. 💐`;
    }
    if (daysUntil === 0) {
      return `🎉 K-TECH vous souhaite ${holiday.greeting} !`;
    }
    return `😊 K-TECH espère que vous avez passé ${holiday.past}.`;
  }

  const today = todayInTogo();
  const activeHolidays = [today.getUTCFullYear() - 1, today.getUTCFullYear(), today.getUTCFullYear() + 1]
    .flatMap(holidaysForYear)
    .map((holiday) => ({
      ...holiday,
      daysUntil: Math.round((holiday.date.getTime() - today.getTime()) / dayInMilliseconds)
    }))
    .filter((holiday) => holiday.daysUntil >= -7 && holiday.daysUntil <= 7)
    .sort((first, second) => first.daysUntil - second.daysUntil);

  if (!activeHolidays.length) return;

  const noticeKey = `ktech-holidays-dismissed:${activeHolidays.map((holiday) => `${holiday.id}-${toDateKey(holiday.date)}`).join(",")}`;
  try {
    if (sessionStorage.getItem(noticeKey)) return;
  } catch (error) {
    // Storage can be unavailable for local files; the notice remains usable.
  }

  const notice = document.createElement("aside");
  notice.className = "holiday-notice";
  notice.setAttribute("role", "status");
  notice.setAttribute("aria-live", "polite");

  const content = document.createElement("div");
  content.className = "holiday-notice-content";

  const onlyMemorials = activeHolidays.every((holiday) => holiday.memorial);

  const label = document.createElement("p");
  label.className = "holiday-notice-label";
  label.textContent = onlyMemorials ? "🕯️ JOURNÉE DE MÉMOIRE · K-TECH" : "✨ MESSAGE DE SAISON · K-TECH";

  const heading = document.createElement("h2");
  heading.textContent = activeHolidays.length === 1
    ? activeHolidays[0].name
    : "📅 Fêtes et commémorations";

  const message = document.createElement("p");
  message.className = "holiday-notice-message";
  message.textContent = activeHolidays.map((holiday) => getHolidayMessage(holiday, holiday.daysUntil)).join(" ");

  const date = document.createElement("p");
  date.className = "holiday-notice-date";
  date.textContent = activeHolidays
    .map((holiday) => `${holiday.name} : 📅 ${frenchDateFormatter.format(holiday.date)}${holiday.tentative ? " · ⚠️ date musulmane indicative, à confirmer localement" : ""}`)
    .join(" | ");

  const closeButton = document.createElement("button");
  closeButton.className = "holiday-notice-close";
  closeButton.type = "button";
  closeButton.setAttribute("aria-label", "Fermer le message de fête");
  closeButton.textContent = "×";
  closeButton.addEventListener("click", () => {
    try {
      sessionStorage.setItem(noticeKey, "dismissed");
    } catch (error) {
      // Closing the current notice still works when storage is unavailable.
    }
    notice.remove();
  });

  content.append(label, heading, message, date);
  notice.append(content, closeButton);
  document.body.append(notice);
})();