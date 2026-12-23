window.DiaryStorage = (() => {
  const PREFIX = "nosso-diario:";

  function get(key, fallback) {
    try {
      const value = localStorage.getItem(PREFIX + key);
      return value === null ? fallback : JSON.parse(value);
    } catch {
      return fallback;
    }
  }

  function set(key, value) {
    try {
      localStorage.setItem(PREFIX + key, JSON.stringify(value));
      return true;
    } catch {
      return false;
    }
  }

  function markOpened() {
    set("opened", true);
  }

  function wasOpened() {
    return get("opened", false) === true;
  }

  function saveVisited(section) {
    const visited = get("visited", []);
    if (!visited.includes(section)) {
      visited.push(section);
      set("visited", visited);
    }
  }

  function getVisited() {
    return get("visited", []);
  }

  return { get, set, markOpened, wasOpened, saveVisited, getVisited };
})();
