(function () {
  var AT = String.fromCharCode(64);
  document.querySelectorAll("a.email-link").forEach(function (a) {
    var u = a.dataset.u, d = a.dataset.d;
    if (!u || !d) return;
    var addr = u + AT + d;
    a.href = "ma" + "ilto:" + addr;
    var span = a.querySelector(".email-text");
    if (span) span.textContent = addr;
  });
})();

// Site footer, rendered from one place so pages never carry a hard-coded date.
// document.lastModified comes from the Last-Modified header; GitHub Pages
// stamps every file with the time of the last deploy.
(function () {
  var OWNER = "Pengcheng Zhang";

  var lines = ["© " + new Date().getFullYear() + " " + OWNER];
  var modified = new Date(document.lastModified);
  if (!isNaN(modified.getTime())) {
    lines.push("Last updated " + modified.toLocaleDateString("en-US", {
      month: "long", year: "numeric"
    }));
  }

  document.querySelectorAll("footer[data-site-footer]").forEach(function (el) {
    el.textContent = "";
    lines.forEach(function (text) {
      var div = document.createElement("div");
      div.textContent = text;
      el.appendChild(div);
    });
  });
})();
