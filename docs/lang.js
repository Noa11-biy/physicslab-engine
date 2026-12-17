// Les pages françaises qui déclarent une version anglaise suivent la langue du navigateur ; un choix fait à la main reste mémorisé.
(function () {
  const english = document.querySelector('link[rel="alternate"][hreflang="en"]');
  if (english) {
    let chosen = null;
    try { chosen = localStorage.getItem("lang"); } catch {}
    if ((chosen || (navigator.languages?.[0] || navigator.language).slice(0, 2)) !== "fr")
      location.replace(english.getAttribute("href") + location.search + location.hash);
  }
  addEventListener("click", (event) => {
    const link = event.target.closest("nav a[lang]");
    if (!link) return;
    try { localStorage.setItem("lang", link.lang); } catch {}
    if (location.search) link.href = link.getAttribute("href").split("?")[0] + location.search;   // la version suit
  });
})();
