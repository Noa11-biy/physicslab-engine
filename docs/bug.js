// Envoi d'un rapport de bug à Web3Forms. La version vient de l'adresse (?version=1.1.0, ouverte par le moteur).
(function () {
  const form = document.getElementById("report");
  const status = document.getElementById("status");
  const button = form.querySelector("button");
  const version = new URLSearchParams(location.search).get("version");
  if (version && /^[0-9.]{1,20}$/.test(version)) form.elements.version.defaultValue = version;   // reste après un envoi

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    button.disabled = true;
    status.textContent = status.dataset.sending;
    try {
      const answer = await fetch(form.action, { method: "POST", headers: { Accept: "application/json" }, body: new FormData(form) });
      if (!answer.ok || !(await answer.json()).success) throw new Error();
      form.reset();
      status.textContent = status.dataset.sent;
    } catch {
      status.textContent = status.dataset.failed;   // le texte reste dans les champs, rien n'est perdu
    }
    button.disabled = false;
  });
})();
