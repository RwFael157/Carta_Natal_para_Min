window.DiaryCounter = (() => {
  function update() {
    const start = new Date(window.DIARY_CONTENT.relationshipStart);
    const now = new Date();
    const difference = Math.max(0, now.getTime() - start.getTime());
    const seconds = Math.floor(difference / 1000);
    const days = Math.floor(seconds / 86400);
    const hours = Math.floor((seconds % 86400) / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const remainingSeconds = seconds % 60;

    document.querySelector('[data-counter="days"]').textContent = String(days);
    document.querySelector('[data-counter="hours"]').textContent = String(hours).padStart(2, "0");
    document.querySelector('[data-counter="minutes"]').textContent = String(minutes).padStart(2, "0");
    document.querySelector('[data-counter="seconds"]').textContent = String(remainingSeconds).padStart(2, "0");
  }

  function start() {
    update();
    window.setInterval(update, 1000);
  }
  return { start };
})();
