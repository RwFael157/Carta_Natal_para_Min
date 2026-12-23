window.DiaryTimeline = (() => {
  function render() {
    const timeline = document.querySelector("#timeline");
    const items = window.DIARY_CONTENT.timeline;
    if (!items.length) return;
    timeline.innerHTML = "";
    items.forEach(item => {
      const article = document.createElement("article");
      article.className = "timeline-item reveal";
      const date = document.createElement("time");
      date.textContent = item.date;
      const title = document.createElement("h2");
      title.textContent = item.title;
      const description = document.createElement("p");
      description.textContent = item.description;
      article.append(date, title, description);
      if (item.photo) {
        const photo = document.createElement("img");
        photo.src = item.photo;
        photo.alt = item.title || "Fotografia do diario";
        photo.loading = "lazy";
        article.appendChild(photo);
      }
      timeline.appendChild(article);
    });
  }
  return { render };
})();
