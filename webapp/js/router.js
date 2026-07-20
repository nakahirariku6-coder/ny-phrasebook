(function () {
  const routes = [];

  function register(pattern, render) {
    const paramNames = [];
    const regexStr = pattern.replace(/:[^/]+/g, (match) => {
      paramNames.push(match.slice(1));
      return "([^/]+)";
    });
    const regex = new RegExp("^" + regexStr + "$");
    routes.push({ regex, paramNames, render });
  }

  function currentPath() {
    const hash = window.location.hash || "#/home";
    return hash.slice(1) || "/home";
  }

  async function resolve() {
    const path = currentPath();
    const container = document.getElementById("app");
    for (const route of routes) {
      const match = path.match(route.regex);
      if (match) {
        const params = {};
        route.paramNames.forEach((name, i) => {
          params[name] = decodeURIComponent(match[i + 1]);
        });
        container.innerHTML = "";
        window.scrollTo(0, 0);
        await route.render(container, params);
        updateActiveTab(path);
        return;
      }
    }
    container.innerHTML = '<p class="empty-state">ページが見つかりません</p>';
  }

  function updateActiveTab(path) {
    const topSegment = path.split("/")[1];
    document.querySelectorAll(".tab-item").forEach((el) => {
      el.classList.toggle("active", el.dataset.route === topSegment);
    });
  }

  function start() {
    window.addEventListener("hashchange", resolve);
    resolve();
  }

  function navigate(path) {
    window.location.hash = "#" + path;
  }

  window.PB = window.PB || {};
  window.PB.router = { register, start, navigate };
})();
