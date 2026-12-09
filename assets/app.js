(function () {
  "use strict";
  var C = window.FINIS || {};

  function $(id) { return document.getElementById(id); }

  // Link social (anche sulla pagina di ringraziamento)
  document.querySelectorAll("[data-social]").forEach(function (a) {
    var url = C.social && C.social[a.getAttribute("data-social")];
    if (url) a.href = url;
  });

  // Mette un metodo in stato "Disponibile a breve" finché il dato manca
  function inAttesa(btn) {
    btn.classList.add("in-attesa");
    btn.setAttribute("aria-disabled", "true");
    btn.removeAttribute("href");
    var nota = btn.querySelector("span");
    if (nota) nota.textContent = "Disponibile a breve";
  }

  // Produzioni dal Basso
  var pdb = $("btn-pdb");
  if (pdb) {
    if (C.produzioniDalBasso) pdb.href = C.produzioniDalBasso;
    else inAttesa(pdb);
  }

  // Pannelli apribili (Satispay e bonifico)
  function pannello(btnId, panelId, pronto) {
    var btn = $(btnId), panel = $(panelId);
    if (!btn || !panel) return;
    if (!pronto) { inAttesa(btn); return; }
    btn.addEventListener("click", function () {
      var aperto = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", String(!aperto));
      panel.hidden = aperto;
      if (!aperto) panel.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
  }

  var S = C.satispay || {};
  pannello("btn-satispay", "pannello-satispay", !!S.link);
  if (S.link && $("apri-satispay")) $("apri-satispay").href = S.link;
  if ($("intestatario-satispay")) {
    if (S.intestatario) $("intestatario-satispay").textContent = S.intestatario;
    else $("nota-satispay").hidden = true;
  }
  if (S.qr && $("qr-satispay")) {
    $("qr-satispay").querySelector("img").src = S.qr;
    $("qr-satispay").classList.add("pronto");
  }

  var B = C.bonifico || {};
  pannello("btn-bonifico", "pannello-bonifico", !!B.iban);
  if ($("iban")) $("iban").textContent = B.iban || "";
  if ($("intestatario")) $("intestatario").textContent = B.intestatario || "OFM Company";
  if ($("causale")) $("causale").textContent = B.causale || "";

  // Copia negli appunti
  function copia(testo, bottone) {
    function fatto() {
      var prima = bottone.textContent;
      bottone.textContent = "Copiato";
      bottone.classList.add("copiato");
      setTimeout(function () { bottone.textContent = prima; bottone.classList.remove("copiato"); }, 1800);
    }
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(testo).then(fatto, function () { vecchioModo(testo); fatto(); });
    } else { vecchioModo(testo); fatto(); }
  }
  function vecchioModo(testo) {
    var t = document.createElement("textarea");
    t.value = testo; t.setAttribute("readonly", "");
    t.style.position = "fixed"; t.style.opacity = "0";
    document.body.appendChild(t); t.select();
    try { document.execCommand("copy"); } catch (e) {}
    document.body.removeChild(t);
  }
  document.querySelectorAll("[data-copia]").forEach(function (b) {
    b.addEventListener("click", function () {
      var el = $(b.getAttribute("data-copia"));
      var testo = el.textContent;
      if (b.getAttribute("data-copia") === "iban") testo = testo.replace(/\s+/g, "");
      copia(testo, b);
    });
  });
})();
