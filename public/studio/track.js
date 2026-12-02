/**
 * Statistiche anonime per studio.matteomalaspina.it.
 * Registra visite e clic su Supabase: nessun cookie, nessun IP, nessun identificativo.
 */
(function () {
  "use strict";

  var URL = "https://urjjmtvbczaccmoluzmk.supabase.co/rest/v1/events";
  var KEY = "sb_publishable_UTxyaKvZnmz2OWM_mDxx4w_nJDL0o0B";

  function device() {
    return window.matchMedia("(pointer: coarse)").matches ? "mobile" : "desktop";
  }

  function ref() {
    try {
      var r = document.referrer ? new URL(document.referrer).hostname : "";
      return r.slice(0, 120) || null;
    } catch (e) {
      return null;
    }
  }

  function send(type, label) {
    var body = JSON.stringify({
      type: type,
      label: String(label).slice(0, 80),
      ref: ref(),
      device: device(),
    });
    var headers = {
      apikey: KEY,
      Authorization: "Bearer " + KEY,
      "Content-Type": "application/json",
      Prefer: "return=minimal",
    };
    try {
      fetch(URL, { method: "POST", headers: headers, body: body, keepalive: true });
    } catch (e) {
      /* statistiche: mai bloccare la navigazione */
    }
  }

  send("view", location.pathname);

  document.addEventListener("click", function (e) {
    var a = e.target && e.target.closest ? e.target.closest("a[data-track]") : null;
    if (a) send("click", a.getAttribute("data-track"));
  });

  window.matTrack = send;
})();
