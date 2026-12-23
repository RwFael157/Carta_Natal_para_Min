window.DiaryLetters = (() => {
  const grid = document.querySelector("#lettersGrid");
  const modal = document.querySelector("#letterModal");
  const previousButton = document.querySelector("#previousLetter");
  const nextButton = document.querySelector("#nextLetter");
  const pageIndicator = document.querySelector("#letterPageIndicator");
  let activeIndex = 0;
  let activeCard = null;

  function updateLetterControls() {
    const letters = window.DIARY_CONTENT.letters;
    previousButton.disabled = activeIndex === 0;
    nextButton.disabled = activeIndex === letters.length - 1;
    pageIndicator.textContent = `Página ${activeIndex + 1} de ${letters.length}`;
  }

  function openLetter(index) {
    const letters = window.DIARY_CONTENT.letters;
    if (index < 0 || index >= letters.length) return;

    activeIndex = index;
    const letter = letters[index];
    modal.querySelector(".letter-date").textContent = letter.date || "";
    modal.querySelector("h2").textContent = letter.title || "";
    modal.querySelector(".letter-body").textContent = letter.body || "";
    modal.querySelector(".letter-paper").scrollTop = 0;
    updateLetterControls();
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
  }

  function closeModal() {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    if (activeCard) activeCard.focus();
  }

  function openFromEnvelope(index, card) {
    if (card.classList.contains("opening")) return;
    activeCard = card;
    card.classList.add("opening");
    window.setTimeout(() => {
      card.classList.remove("opening");
      openLetter(index);
    }, 420);
  }

  function render() {
    const letters = window.DIARY_CONTENT.letters;
    if (!letters.length) return;

    grid.innerHTML = "";
    letters.forEach((letter, index) => {
      const card = document.createElement("article");
      card.className = "letter-card reveal";
      card.tabIndex = 0;
      card.setAttribute("role", "button");
      card.setAttribute("aria-label", letter.title || "Carta");

      const envelope = document.createElement("div");
      envelope.className = "letter-envelope";

      const flap = document.createElement("span");
      flap.className = "envelope-flap";
      flap.setAttribute("aria-hidden", "true");

      const seal = document.createElement("span");
      seal.className = "envelope-seal";
      seal.textContent = "♡";
      seal.setAttribute("aria-hidden", "true");

      const content = document.createElement("div");
      content.className = "envelope-content";
      const title = document.createElement("h2");
      title.textContent = letter.title || "Carta";
      content.appendChild(title);

      if (letter.date) {
        const date = document.createElement("p");
        date.textContent = letter.date;
        content.appendChild(date);
      }

      envelope.append(flap, seal, content);
      card.appendChild(envelope);
      card.addEventListener("click", () => openFromEnvelope(index, card));
      card.addEventListener("keydown", event => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          openFromEnvelope(index, card);
        }
      });
      grid.appendChild(card);
    });
  }

  function bind() {
    render();
    updateLetterControls();

    previousButton.addEventListener("click", () => openLetter(activeIndex - 1));
    nextButton.addEventListener("click", () => openLetter(activeIndex + 1));
    modal.querySelector(".letter-modal-close").addEventListener("click", closeModal);
    modal.addEventListener("click", event => {
      if (event.target === modal) closeModal();
    });
    document.addEventListener("keydown", event => {
      if (event.key === "Escape" && modal.classList.contains("open")) closeModal();
    });
  }

  return { bind };
})();
