/* Style guide behavior: copy-code buttons, live contrast ratings,
   spacing scale, quiz demo and table-of-contents highlighting. */
(function () {
  "use strict";
  var root = getComputedStyle(document.documentElement);
  var token = function (name) { return root.getPropertyValue(name).trim(); };
  var status = document.getElementById("copy-status");

  /* ---------- Contrast math (WCAG 2.x relative luminance) ---------- */
  function lum(hex) {
    var h = hex.replace("#", "");
    if (h.length === 3) h = h.split("").map(function (c) { return c + c; }).join("");
    return [0, 2, 4].map(function (i) {
      var c = parseInt(h.substr(i, 2), 16) / 255;
      return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
    }).reduce(function (sum, c, i) { return sum + c * [0.2126, 0.7152, 0.0722][i]; }, 0);
  }
  function ratio(a, b) {
    var la = lum(a), lb = lum(b);
    return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
  }
  function rating(r) {
    if (r >= 7) return ["AAA", "aaa"];
    if (r >= 4.5) return ["AA", "aa"];
    if (r >= 3) return ["AA Large", "large"];
    return ["Fail", "fail"];
  }
  function badge(r) {
    var x = rating(r);
    return '<b class="gx-badge gx-badge--' + x[1] + '">' + x[0] + "</b>";
  }
  function fmt(r) { return (Math.floor(r * 100) / 100).toFixed(2) + ":1"; }

  /* ---------- Swatches ---------- */
  document.querySelectorAll("[data-swatches]").forEach(function (list) {
    list.getAttribute("data-swatches").split("|").forEach(function (entry) {
      var p = entry.split(":"), name = p[0], label = p[1], role = p[2];
      var hex = token(name).toUpperCase();
      var ink = token("--tl-ink"), white = token("--tl-white");
      var rInk = ratio(ink, hex), rWhite = ratio(white, hex);
      var li = document.createElement("li");
      li.className = "gx-swatch";
      li.innerHTML =
        '<div class="gx-swatch__chip" style="background:' + hex + '"><span aria-hidden="true" style="color:' + (rInk >= rWhite ? ink : white) + '">Aa</span></div>' +
        '<div class="gx-swatch__info">' +
        '<span class="gx-swatch__name">' + label + "</span>" +
        '<span class="gx-swatch__codes"><span>' + hex + "</span><span>" + name + "</span></span>" +
        '<p class="gx-swatch__role">' + role + "</p>" +
        '<span class="gx-swatch__rating"><span>Ink text ' + fmt(rInk) + "</span>" + badge(rInk) + "</span>" +
        '<span class="gx-swatch__rating"><span>White text ' + fmt(rWhite) + "</span>" + badge(rWhite) + "</span>" +
        "</div>";
      list.appendChild(li);
    });
  });

  /* ---------- Approved pairings ---------- */
  var pairs = [
    ["--tl-ink", "--tl-paper", "Body text and headings"],
    ["--tl-stone", "--tl-paper", "Secondary text, captions"],
    ["--tl-teal", "--tl-paper", "Links, emphasis, overlines"],
    ["--tl-ink", "--tl-white", "Text on cards and inputs"],
    ["--tl-stone", "--tl-white", "Muted text on cards"],
    ["--tl-teal", "--tl-white", "Links on cards"],
    ["--tl-white", "--tl-teal", "Primary button label"],
    ["--tl-paper", "--tl-ink", "Text on dark sections, hover buttons"],
    ["--tl-gold", "--tl-ink", "Gold accents on dark sections"],
    ["--tl-ink", "--tl-gold", "Highlight tags, gold surfaces"],
    ["--tl-ink", "--tl-sand", "Text on alternate sections"],
    ["--tl-teal", "--tl-teal-tint", "Note callout title"],
    ["--tl-ink", "--tl-gold-tint", "Tip callout text"],
    ["--tl-error", "--tl-white", "Error messages, incorrect answers"],
    ["--tl-error", "--tl-error-tint", "Warning callout title"],
    ["--tl-rule", "--tl-white", "Input, radio and checkbox borders (UI, 3:1)"],
    ["--tl-rule", "--tl-paper", "Control borders on page background (UI, 3:1)"],
    ["--tl-stone", "--tl-paper", "Chart axis text and comparison labels"],
    ["--tl-rule", "--tl-paper", "Chart comparison lines and dots (graphic, 3:1)"],
    ["--tl-gold", "--tl-ink", "Chart marker against its ink outline (graphic, 3:1)"],
    ["--tl-cold", "--tl-paper", "Cold text, labels, and thermometer fill"],
    ["--tl-cold", "--tl-cold-tint", "Cold tag or callout title"],
    ["--tl-hot", "--tl-paper", "Hot text, labels, and thermometer fill"],
    ["--tl-hot", "--tl-hot-tint", "Hot tag or callout title"],
    ["--tl-gold", "--tl-paper", "Never: gold text on light backgrounds"],
    ["--tl-hairline", "--tl-paper", "Decorative dividers only"]
  ];
  var tbody = document.querySelector("#pairings tbody");
  if (tbody) {
    pairs.forEach(function (p) {
      var fg = token(p[0]).toUpperCase(), bg = token(p[1]).toUpperCase(), r = ratio(fg, bg);
      var tr = document.createElement("tr");
      tr.innerHTML =
        (r >= 4.5
          ? '<td><span class="gx-pair" style="color:' + fg + ";background:" + bg + '" aria-hidden="true">Aa</span></td>'
          : '<td><span class="gx-pair gx-pair--blocks" aria-hidden="true"><i style="background:' + fg + '"></i><i style="background:' + bg + '"></i></span></td>') +
        "<td><code>" + p[0] + "</code> on <code>" + p[1] + "</code><br><span class=\"tl-caption\">" + fg + " / " + bg + "</span></td>" +
        "<td>" + p[2] + "</td><td>" + fmt(r) + '</td><td data-ratio="' + fmt(r) + '">' + badge(r) + "</td>";
      tbody.appendChild(tr);
    });
  }

  /* ---------- Spacing scale ---------- */
  var sp = document.getElementById("spacing-scale");
  if (sp) {
    [1, 2, 3, 4, 5, 6, 8, 10, 12, 16, 20, 24].forEach(function (n) {
      var row = document.createElement("div");
      row.className = "gx-space";
      row.innerHTML = "<code>--space-" + n + "</code><span>" + n * 4 + 'px</span><i style="width:var(--space-' + n + ')"></i>';
      sp.appendChild(row);
    });
  }

  /* ---------- Copy code ---------- */
  function dedent(text) {
    var lines = text.replace(/\t/g, "  ").replace(/^\s*\n/, "").replace(/\s+$/, "").split("\n");
    var min = Infinity;
    lines.forEach(function (l) { if (l.trim()) min = Math.min(min, l.match(/^ */)[0].length); });
    return lines.map(function (l) { return l.slice(min === Infinity ? 0 : min); }).join("\n");
  }
  // Inline sprite icons so copied snippets work on their own.
  function inlineIcons(html) {
    return html.replace(/<svg aria-hidden="true"><use href="#([\w-]+)"(?:\s*\/)?>(?:<\/use>)?<\/svg>/g, function (m, id) {
      var sym = document.getElementById(id);
      if (!sym) return m;
      return '<svg aria-hidden="true" viewBox="' + sym.getAttribute("viewBox") + '">' + sym.innerHTML.trim() + "</svg>";
    });
  }
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text);
    return new Promise(function (resolve, reject) {
      var ta = document.createElement("textarea");
      ta.value = text; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy") ? resolve() : reject(); } catch (e) { reject(e); }
      document.body.removeChild(ta);
    });
  }
  var copyIcon = '<svg aria-hidden="true" viewBox="0 0 24 24"><rect x="8" y="8" width="12" height="12" rx="1" fill="none" stroke="currentColor" stroke-width="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3" fill="none" stroke="currentColor" stroke-width="2"/></svg>';

  document.querySelectorAll(".gx-example").forEach(function (ex, i) {
    var srcSel = ex.getAttribute("data-source");
    var preview = ex.querySelector(".gx-example__preview");
    var srcEl = srcSel ? document.querySelector(srcSel) : null;
    var code = srcEl && srcEl.tagName === "SCRIPT"
      ? dedent(srcEl.textContent)
      : inlineIcons(dedent(srcEl ? srcEl.innerHTML : preview.innerHTML)).replace(/&gt;/g, ">").replace(/&lt;/g, "<").replace(/&amp;/g, "&");
    var bar = ex.querySelector(".gx-example__bar");
    var label = bar.querySelector("span").textContent;
    var id = "gx-code-" + i;
    var open = ex.hasAttribute("data-open") || !preview;

    var wrap = document.createElement("div");
    wrap.className = "gx-example__code"; wrap.id = id; wrap.hidden = !open;
    var pre = document.createElement("pre"); pre.tabIndex = 0;
    pre.setAttribute("aria-label", "Code for " + label);
    pre.textContent = code;
    wrap.appendChild(pre);
    ex.appendChild(wrap);

    if (preview) {
      var toggle = document.createElement("button");
      toggle.type = "button"; toggle.className = "gx-example__btn";
      toggle.setAttribute("aria-expanded", String(open)); toggle.setAttribute("aria-controls", id);
      toggle.textContent = open ? "Hide code" : "Show code";
      toggle.addEventListener("click", function () {
        var nowOpen = wrap.hidden;
        wrap.hidden = !nowOpen;
        toggle.setAttribute("aria-expanded", String(nowOpen));
        toggle.textContent = nowOpen ? "Hide code" : "Show code";
      });
      bar.appendChild(toggle);
    }

    var btn = document.createElement("button");
    btn.type = "button"; btn.className = "gx-example__btn gx-example__btn--copy";
    btn.innerHTML = copyIcon + "<span>Copy code</span>";
    btn.setAttribute("aria-label", "Copy code: " + label);
    btn.addEventListener("click", function () {
      copyText(code).then(function () {
        btn.querySelector("span").textContent = "Copied";
        status.textContent = "Code copied: " + label;
        setTimeout(function () { btn.querySelector("span").textContent = "Copy code"; }, 1800);
      }, function () {
        status.textContent = "Copy failed. Select the code and copy it manually.";
        wrap.hidden = false;
      });
    });
    bar.appendChild(btn);
  });

  /* ---------- Chart Show table buttons ---------- */
  document.querySelectorAll("[data-chart-table]").forEach(function (btn) {
    var table = document.getElementById(btn.getAttribute("aria-controls"));
    btn.addEventListener("click", function () {
      var show = table.hidden;
      table.hidden = !show;
      btn.setAttribute("aria-expanded", String(show));
      btn.textContent = show ? "Hide table" : "Show table";
    });
  });

  /* ---------- Quiz demo ---------- */
  var icon = function (id) { return '<svg aria-hidden="true"><use href="#' + id + '"/></svg>'; };
  document.querySelectorAll("[data-quiz]").forEach(function (form) {
    var fb = form.querySelector(".tl-quiz__feedback");
    form.addEventListener("change", function (e) {
      form.querySelectorAll(".tl-quiz__option").forEach(function (o) {
        o.classList.remove("is-correct", "is-incorrect");
        o.querySelector(".tl-quiz__status").innerHTML = "";
      });
      var opt = e.target.closest(".tl-quiz__option");
      var right = e.target.hasAttribute("data-correct");
      opt.classList.add(right ? "is-correct" : "is-incorrect");
      opt.querySelector(".tl-quiz__status").innerHTML = right ? icon("i-check") + "Correct" : icon("i-x") + "Not quite";
      fb.hidden = false;
      fb.classList.toggle("tl-quiz__feedback--incorrect", !right);
      fb.innerHTML = right
        ? "<strong>Correct.</strong> Spacing out recall forces your memory to rebuild the idea each time, which makes it last."
        : "<strong>Not quite.</strong> That feels productive, but it doesn't ask your memory to do any work. Try again.";
    });
  });

  /* ---------- TOC highlighting ---------- */
  var links = Array.prototype.slice.call(document.querySelectorAll(".gx-toc a"));
  if ("IntersectionObserver" in window && links.length) {
    var map = {};
    links.forEach(function (a) { map[a.getAttribute("href").slice(1)] = a; });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting && map[en.target.id]) {
          links.forEach(function (a) { a.classList.remove("is-active"); a.removeAttribute("aria-current"); });
          map[en.target.id].classList.add("is-active");
          map[en.target.id].setAttribute("aria-current", "true");
        }
      });
    }, { rootMargin: "-20% 0px -70% 0px" });
    Object.keys(map).forEach(function (id) { var el = document.getElementById(id); if (el) io.observe(el); });
  }
})();
