const menuToggle = document.querySelector("#menuToggle");
const mainNav = document.querySelector("#mainNav");

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Fechar menu" : "Abrir menu");
    menuToggle.textContent = isOpen ? "✕" : "☰";
  });

  mainNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Abrir menu");
      menuToggle.textContent = "☰";
    });
  });
}

const searchInput = document.querySelector("#siteSearch");
const discoveryCards = [...document.querySelectorAll(".discovery-card")];
const emptyState = document.querySelector("#emptyState");
const searchStatus = document.querySelector("#searchStatus");

if (searchInput) {
  searchInput.addEventListener("input", () => {
    const query = searchInput.value.trim().toLocaleLowerCase("pt-BR");
    let visibleCount = 0;

    discoveryCards.forEach((card) => {
      const searchableText = (card.dataset.search + " " + card.innerText).toLocaleLowerCase("pt-BR");
      const matches = searchableText.includes(query);
      card.hidden = !matches;
      if (matches) visibleCount += 1;
    });

    emptyState.hidden = visibleCount !== 0;
    searchStatus.textContent = query
      ? visibleCount + (visibleCount === 1 ? " atalho encontrado." : " atalhos encontrados.") + " nos destaques."
      : "Escolha uma categoria ou pesquise para encontrar seu próximo destino.";
  });
}

const year = document.querySelector("#year");
if (year) year.textContent = new Date().getFullYear();