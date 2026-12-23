window.DiarySurprises = (() => {
  function bind() {
    const heart = document.querySelector("#secretHeart");
    const details = document.querySelector("#detailsGrid");
    const content = window.DIARY_CONTENT;

    if (content.littleThings.length) {
      details.innerHTML = "";
      content.littleThings.forEach(detail => {
        const card = document.createElement("article");
        card.className = "detail-card reveal";
        const heart = document.createElement("span");
        heart.textContent = "♡";
        const message = document.createElement("p");
        message.textContent = detail;
        card.append(heart, message);
        details.appendChild(card);
      });
    }

    heart.addEventListener("click", () => {
      const toast = document.querySelector("#toast");
      toast.textContent = content.secretMessage;
      toast.classList.add("show");
      heart.animate([
        { transform: "scale(1)" },
        { transform: "scale(1.18) rotate(-8deg)" },
        { transform: "scale(1)" }
      ], { duration: 450, easing: "ease-out" });
      window.setTimeout(() => toast.classList.remove("show"), 3200);
    });
  }
  return { bind };
})();
