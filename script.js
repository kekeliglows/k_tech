const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector("#main-nav");

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isExpanded));
    menuToggle.setAttribute("aria-label", isExpanded ? "Ouvrir le menu" : "Fermer le menu");
    mainNav.classList.toggle("is-open", !isExpanded);
  });

  mainNav.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Ouvrir le menu");
      mainNav.classList.remove("is-open");
    }
  });
}

const catalog = document.querySelector("#product-grid");
const searchInput = document.querySelector("#service-search");
const catalogCount = document.querySelector("#catalog-count");
const emptyCatalogMessage = document.querySelector("#catalog-empty");
const filterButtons = document.querySelectorAll(".catalog-filter");

if (catalog && searchInput && catalogCount && emptyCatalogMessage && filterButtons.length) {
  function filterCatalog() {
    const activeButton = document.querySelector(".catalog-filter.is-active");
    if (!activeButton) return;

    const activeFilter = activeButton.dataset.filter;
    const searchTerm = searchInput.value
      .trim()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase();
    let visibleCount = 0;

    catalog.querySelectorAll(".product-card").forEach((card) => {
      const categoryMatches = activeFilter === "all" || card.dataset.category === activeFilter;
      const searchableText = `${card.dataset.search} ${card.textContent}`
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase();
      const searchMatches = searchableText.includes(searchTerm);
      card.hidden = !categoryMatches || !searchMatches;
      visibleCount += Number(!card.hidden);
    });

    catalogCount.textContent = `${visibleCount} service${visibleCount === 1 ? "" : "s"}`;
    emptyCatalogMessage.hidden = visibleCount > 0;
  }

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      filterButtons.forEach((filterButton) => {
        const isActive = filterButton === button;
        filterButton.classList.toggle("is-active", isActive);
        filterButton.setAttribute("aria-pressed", String(isActive));
      });
      filterCatalog();
    });
  });

  searchInput.addEventListener("input", filterCatalog);
}

const currentYear = document.querySelector("#current-year");
if (currentYear) currentYear.textContent = new Date().getFullYear();
