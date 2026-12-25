/* ============================================================
   Christmas With Elinam ❤️ — decode.js (Mawuli only)
   Powers /decode.html: paste an XMAX1 coded report from
   WhatsApp and read Elinam's message + every activity.
   Deliberately NOT linked from the main app.
   ============================================================ */
(function () {
  "use strict";

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  function render(data, out) {
    out.innerHTML = "";

    var box = el("div", "msg-box");
    box.appendChild(el("h2", null, "💌 Elinam's message"));
    box.appendChild(el("p", "msg-text", data.message || "(no message — just the activities)"));
    if (data.sentAt) {
      var when = new Date(data.sentAt);
      box.appendChild(el("p", "sent-at",
        "Sent: " + (isNaN(when) ? data.sentAt : when.toLocaleString())));
    }
    out.appendChild(box);

    var heading = el("h2", null, "🎄 Everything she did, in order");
    heading.style.cssText = "font-family:Georgia,serif;font-size:1.25rem;margin:0 0 12px";
    out.appendChild(heading);

    var list = el("ol", "activities");
    (data.activities || []).forEach(function (ev) {
      var li = el("li");
      li.appendChild(el("div", "kind", ev.kind || "activity"));
      li.appendChild(el("div", "label", ev.label || ""));
      if (ev.detail) li.appendChild(el("div", "detail", ev.detail));
      if (ev.at) {
        var t = new Date(ev.at);
        li.appendChild(el("div", "when", isNaN(t) ? ev.at : t.toLocaleString()));
      }
      list.appendChild(li);
    });
    if (!data.activities || !data.activities.length) {
      list.appendChild(el("li", null, "No activities recorded in this report."));
    }
    out.appendChild(list);
  }

  function showError(msg) {
    var err = document.getElementById("decError");
    if (!err) return;
    err.textContent = msg;
    err.style.display = "block";
  }

  function init() {
    var input = document.getElementById("decInput");
    var btn = document.getElementById("decBtn");
    var out = document.getElementById("decOut");
    var err = document.getElementById("decError");
    if (!input || !btn || !out) return;

    btn.addEventListener("click", function () {
      if (err) err.style.display = "none";
      var code = input.value.trim();
      if (!code) { showError("Paste the coded block first — it starts with XMAX1:."); return; }
      if (!window.XmasLog) { showError("Decoder still loading… tap again in a second."); return; }
      var data = window.XmasLog.decodeReport(code);
      if (!data || typeof data !== "object") {
        showError("That code doesn't look right. Copy the ENTIRE XMAX1 block from WhatsApp (including the first line) and try again.");
        return;
      }
      render(data, out);
      out.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
