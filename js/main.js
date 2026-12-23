window.addEventListener("DOMContentLoaded", () => {
  const coverScreen = document.querySelector("#coverScreen");
  const appShell = document.querySelector("#appShell");
  const openBook = document.querySelector("#openBook");
  const openButton = document.querySelector("#openButton");
  const particles = document.querySelector("#coverParticles");
  const closingStars = document.querySelector(".closing-stars");

  function openDiary() {
    openBook.classList.add("opening");
    window.setTimeout(() => {
      coverScreen.classList.add("opening");
      appShell.classList.add("open");
      appShell.setAttribute("aria-hidden", "false");
      DiaryStorage.markOpened();
    }, 520);
  }

  for (let i = 0; i < 28; i++) {
    const particle = document.createElement("span");
    particle.className = "cover-particle";
    particle.style.left = `${Math.random() * 100}%`;
    particle.style.top = `${50 + Math.random() * 50}%`;
    particle.style.animationDuration = `${8 + Math.random() * 10}s`;
    particle.style.animationDelay = `${Math.random() * -12}s`;
    particle.style.opacity = String(.25 + Math.random() * .7);
    particles.appendChild(particle);
  }

  for (let i = 0; i < 24; i++) {
    const particle = document.createElement("span");
    particle.className = "closing-particle";
    particle.style.left = `${Math.random() * 100}%`;
    particle.style.top = `${Math.random() * 100}%`;
    particle.style.setProperty("--particle-duration", `${7 + Math.random() * 7}s`);
    particle.style.setProperty("--particle-delay", `${Math.random() * -12}s`);
    closingStars.appendChild(particle);
  }

  document.querySelector("#pages").addEventListener("pointerdown", event => {
    if (event.target.closest("button, a, [role='button'], .gallery-card, .letter-card")) return;
    const page = event.target.closest(".page");
    if (!page) return;

    const bounds = page.getBoundingClientRect();
    const sparkle = document.createElement("span");
    sparkle.className = "tap-sparkle";
    sparkle.setAttribute("aria-hidden", "true");
    sparkle.style.left = `${event.clientX - bounds.left}px`;
    sparkle.style.top = `${event.clientY - bounds.top}px`;
    page.appendChild(sparkle);
    window.setTimeout(() => sparkle.remove(), 1100);
  });

  openBook.addEventListener("click", openDiary);
  openButton.addEventListener("click", openDiary);
  openBook.addEventListener("keydown", event => {
    if (event.key === "Enter" || event.key === " ") openDiary();
  });

  if (window.DIARY_CONTENT.welcomeMessage) {
    document.querySelector("#welcomeText").textContent = window.DIARY_CONTENT.welcomeMessage;
  }
  if (window.DIARY_CONTENT.finalLetter) {
    document.querySelector("#finalLetter").textContent = window.DIARY_CONTENT.finalLetter;
  }
  if (window.DIARY_CONTENT.relationshipFeeling) {
    document.querySelector("#relationshipFeeling").textContent = window.DIARY_CONTENT.relationshipFeeling;
  }

  DiaryNavigation.bind();
  DiaryGallery.bind();
  DiaryLetters.bind();
  DiaryTimeline.render();
  DiarySurprises.bind();
  DiaryCounter.start();

  const initialSection = location.hash.slice(1);
  if (DiaryNavigation.sectionNames.includes(initialSection)) {
    DiaryNavigation.goTo(initialSection);
  } else {
    DiaryNavigation.goTo("welcome", false);
  }
});
