window.DiaryNavigation = (() => {
  const pages = [...document.querySelectorAll(".page")];
  const navLinks = [...document.querySelectorAll(".nav-link")];
  const dots = document.querySelector("#sectionDots");
  const menu = document.querySelector("#mainNav");
  const menuButton = document.querySelector("#menuButton");
  const previousButton = document.querySelector("#previousPage");
  const nextButton = document.querySelector("#nextPage");
  const pageIndicator = document.querySelector("#pageIndicator");
  const pageProgress = document.querySelector("#pageProgress");
  const pageProgressFill = document.querySelector("#pageProgressFill");

  const sectionNames = pages.map(page => page.dataset.page);
  const pageCount = pages.length;
  let revealTimers = [];

  sectionNames.forEach(name => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "section-dot";
    dot.dataset.section = name;
    dot.setAttribute("aria-label", `Ir para ${name}`);
    dots.appendChild(dot);
  });

  function closeMenu() {
    menu.classList.remove("open");
    menuButton.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  }

  function revealActivePage(page) {
    revealTimers.forEach(timer => window.clearTimeout(timer));
    revealTimers = [];
    pages.forEach(current => {
      current.querySelectorAll(".reveal").forEach(element => element.classList.remove("visible"));
    });
    page.querySelectorAll(".reveal").forEach((element, index) => {
      const timer = window.setTimeout(() => element.classList.add("visible"), 70 * (index + 1));
      revealTimers.push(timer);
    });
  }

  function goTo(sectionName, updateHistory = true) {
    const target = document.querySelector(`[data-page="${sectionName}"]`);
    if (!target) return;

    const currentPage = pages.find(page => page.classList.contains("active"));
    const currentIndex = currentPage ? sectionNames.indexOf(currentPage.dataset.page) : -1;
    const targetIndex = sectionNames.indexOf(sectionName);
    pages.forEach(page => page.classList.remove("active", "page-turn-next", "page-turn-previous"));
    target.classList.add("active");
    if (currentIndex !== targetIndex) {
      target.classList.add(targetIndex > currentIndex ? "page-turn-next" : "page-turn-previous");
    }
    target.scrollTop = 0;
    document.querySelector("#pages").scrollTo({ top: 0, behavior: "instant" });

    navLinks.forEach(link => link.classList.toggle("active", link.dataset.section === sectionName));
    document.querySelectorAll(".section-dot").forEach(dot => {
      dot.classList.toggle("active", dot.dataset.section === sectionName);
    });

    previousButton.disabled = targetIndex === 0;
    nextButton.disabled = targetIndex === pageCount - 1;
    pageIndicator.textContent = `Página ${targetIndex + 1} de ${pageCount}`;
    pageProgress.setAttribute("aria-valuenow", String(targetIndex + 1));
    pageProgressFill.style.width = `${((targetIndex + 1) / pageCount) * 100}%`;

    closeMenu();
    DiaryStorage.saveVisited(sectionName);

    if (updateHistory) {
      history.replaceState(null, "", `#${sectionName}`);
    }
    revealActivePage(target);
  }

  function bind() {
    document.querySelectorAll("[data-section]").forEach(control => {
      control.addEventListener("click", () => goTo(control.dataset.section));
    });

    menuButton.addEventListener("click", () => {
      const isOpen = menu.classList.toggle("open");
      menuButton.classList.toggle("open", isOpen);
      menuButton.setAttribute("aria-expanded", String(isOpen));
    });

    previousButton.addEventListener("click", () => {
      const currentIndex = sectionNames.indexOf(document.querySelector(".page.active").dataset.page);
      if (currentIndex > 0) goTo(sectionNames[currentIndex - 1]);
    });

    nextButton.addEventListener("click", () => {
      const currentIndex = sectionNames.indexOf(document.querySelector(".page.active").dataset.page);
      if (currentIndex < pageCount - 1) goTo(sectionNames[currentIndex + 1]);
    });

    window.addEventListener("hashchange", () => {
      const section = location.hash.slice(1);
      if (sectionNames.includes(section)) goTo(section, false);
    });
  }

  return { bind, goTo, sectionNames };
})();
