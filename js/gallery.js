window.DiaryGallery = (() => {
  const grid = document.querySelector("#galleryGrid");
  const filter = document.querySelector("#categoryFilter");
  const count = document.querySelector("#photoCount");
  const lightbox = document.querySelector("#lightbox");
  const lightboxImage = lightbox.querySelector("img");
  const lightboxCaption = lightbox.querySelector("figcaption");
  let activeCategory = "Todas";

  function openLightbox(photo) {
    lightboxImage.src = photo.src;
    lightboxImage.alt = photo.caption || "Fotografia";
    lightboxCaption.textContent = [photo.caption, photo.date].filter(Boolean).join(" · ");
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
  }

  function closeLightbox() {
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
  }

  function createCard(photo) {
    const card = document.createElement("figure");
    card.className = "gallery-card reveal";
    card.tabIndex = 0;
    const image = document.createElement("img");
    image.src = photo.src;
    image.alt = photo.alt || "Fotografia do diario";
    image.loading = "lazy";
    const caption = document.createElement("figcaption");
    if (photo.caption) {
      const title = document.createElement("strong");
      title.textContent = photo.caption;
      caption.appendChild(title);
    }
    if (photo.date) {
      const date = document.createElement("span");
      date.textContent = photo.date;
      caption.appendChild(date);
    }
    card.append(image, caption);
    card.addEventListener("click", () => openLightbox(photo));
    card.addEventListener("keydown", event => {
      if (event.key === "Enter" || event.key === " ") openLightbox(photo);
    });
    return card;
  }

  function render() {
    const photos = window.DIARY_CONTENT.photos;
    if (!photos.length) return;

    grid.innerHTML = "";
    const categories = ["Todas", ...new Set(photos.map(photo => photo.category).filter(Boolean))];
    filter.innerHTML = "";
    categories.forEach(category => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = `filter-button${category === activeCategory ? " active" : ""}`;
      button.textContent = category;
      button.addEventListener("click", () => {
        activeCategory = category;
        render();
      });
      filter.appendChild(button);
    });

    const visible = activeCategory === "Todas"
      ? photos
      : photos.filter(photo => photo.category === activeCategory);

    count.textContent = `${visible.length} ${visible.length === 1 ? "foto" : "fotos"}`;
    visible.forEach(photo => grid.appendChild(createCard(photo)));
  }

  function bind() {
    render();
    lightbox.querySelector(".lightbox-close").addEventListener("click", closeLightbox);
    lightbox.addEventListener("click", event => {
      if (event.target === lightbox) closeLightbox();
    });
    document.addEventListener("keydown", event => {
      if (event.key === "Escape") closeLightbox();
    });
  }

  return { bind };
})();
