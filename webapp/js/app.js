(function () {
  async function main() {
    await PB.data.loadSeed();

    PB.router.register("/home", PB.views.home);
    PB.router.register("/situation/:id", PB.views.phraseList);
    PB.router.register("/phrase/:id", PB.views.phraseDetail);
    PB.router.register("/search", PB.views.search);
    PB.router.register("/practice", PB.views.practice);
    PB.router.register("/favorites", PB.views.favorites);
    PB.router.register("/myitems", PB.views.myItems);
    PB.router.register("/myitems/new", (c) => PB.views.myItemEdit(c, null));
    PB.router.register("/myitems/edit/:id", PB.views.myItemEdit);

    PB.router.start();

    if ("serviceWorker" in navigator) {
      window.addEventListener("load", () => {
        navigator.serviceWorker.register("service-worker.js").catch((err) => {
          console.warn("Service worker registration failed", err);
        });
      });
    }
  }

  main();
})();
