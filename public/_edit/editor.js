/* Mode édition des textes (/edit). Chargé uniquement sur les pages ouvertes avec /edit à la fin de l'adresse.
   Tous les textes visibles se corrigent : directement dans la page, ou dans une petite fenêtre pour les boutons,
   les listes déroulantes et les textes d'exemple des champs. */
(function () {
  "use strict";
  var B = window.__EDIT || {};
  var items = []; // { el, get, set, orig, out() }
  var user = null, busy = false, started = false;

  var css = [
    ":root{--se-ink:#1c1a17;--se-ink2:#2a2723;--se-paper:#f6f3ee;--se-mut:#a9a39a;--se-acc:#b5793a;--se-line:rgba(28,26,23,.12);--se-font:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;--se-ease:cubic-bezier(.2,.7,.2,1)}",
    "edit-t{display:inline}",
    "html.se-on edit-t{-webkit-user-select:text!important;user-select:text!important;pointer-events:auto!important;-webkit-user-modify:read-write-plaintext-only}",
    "html.se-on [data-se]{outline:1px dashed transparent;outline-offset:2px;border-radius:2px;cursor:text;transition:outline-color .15s var(--se-ease),background-color .15s var(--se-ease)}",
    "html.se-on [data-se]:hover{outline-color:rgba(181,121,58,.6)}",
    "html.se-navmode [data-se]{cursor:auto!important;outline-color:transparent!important;background-color:transparent!important}",
    ".se-bar .se-nav-btn[aria-pressed=true]{background:var(--se-acc);color:#fff}",
    "html.se-on [data-se]:focus,html.se-on [data-se].se-cur{outline:2px solid var(--se-acc);background-color:rgba(181,121,58,.08)}",
    "html.se-on [data-se].se-changed{background-color:rgba(181,121,58,.14);box-shadow:inset 0 -2px 0 var(--se-acc)}",
    "html.se-on input[data-se].se-changed,html.se-on select[data-se].se-changed{box-shadow:0 0 0 2px var(--se-acc)}",
    "html.se-on body{padding-bottom:calc(80px + env(safe-area-inset-bottom))!important}",
    ".se-bar,.se-pop,.se-card,.se-toast{font:400 14px/1.35 var(--se-font);letter-spacing:0;text-transform:none}",
    ".se-bar *,.se-pop *,.se-card *{box-sizing:border-box;font:inherit;letter-spacing:0;text-transform:none}",
    ".se-bar{position:fixed;left:12px;right:12px;bottom:calc(12px + env(safe-area-inset-bottom));z-index:2147483000;display:flex;align-items:center;gap:12px;min-height:56px;padding:8px 8px 8px 16px;background:var(--se-ink);color:var(--se-paper);border:1px solid rgba(246,243,238,.14);border-radius:14px;box-shadow:0 8px 24px rgba(0,0,0,.28);max-width:960px;margin:0 auto}",
    ".se-who{display:flex;flex-direction:column;min-width:0;flex:1}",
    ".se-who b{font-weight:500;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
    ".se-who span{color:var(--se-mut);font-size:12px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
    ".se-sel{position:relative;display:flex;align-items:center;height:40px;border-radius:10px;background:var(--se-ink2);color:var(--se-paper)}",
    ".se-sel select{appearance:none;-webkit-appearance:none;height:40px;max-width:180px;padding:0 32px 0 12px;background:transparent;border:0;color:inherit;cursor:pointer}",
    ".se-sel svg{position:absolute;right:10px;pointer-events:none;color:var(--se-mut)}",
    ".se-btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;height:40px;padding:0 16px;border-radius:10px;border:0;cursor:pointer;white-space:nowrap;transition:background-color .15s var(--se-ease),opacity .15s var(--se-ease),transform .1s var(--se-ease)}",
    ".se-btn:active{transform:scale(.98)}",
    ".se-btn:focus-visible,.se-sel select:focus-visible,.se-card input:focus-visible,.se-pop textarea:focus-visible{outline:2px solid var(--se-acc);outline-offset:2px}",
    ".se-ghost{background:transparent;color:var(--se-paper)}.se-ghost:hover{background:var(--se-ink2)}",
    ".se-main{background:var(--se-paper);color:var(--se-ink);font-weight:500}.se-main:hover{background:#fff}",
    ".se-btn[disabled]{opacity:.4;cursor:default}",
    ".se-count{font-variant-numeric:tabular-nums;color:var(--se-mut);white-space:nowrap}",
    ".se-icon{width:40px;padding:0}",
    ".se-pop{position:absolute;z-index:2147483001;width:min(360px,calc(100vw - 24px));padding:12px;border-radius:12px;background:var(--se-paper);color:var(--se-ink);border:1px solid var(--se-line);box-shadow:0 12px 32px rgba(0,0,0,.22)}",
    ".se-pop label{display:block;margin:0 0 8px;font-size:12px;color:#6b655c}",
    ".se-pop textarea{display:block;width:100%;min-height:40px;margin-top:4px;padding:8px 12px;border-radius:8px;border:1px solid var(--se-line);background:#fff;color:var(--se-ink);font-size:16px;line-height:1.35;resize:none;overflow:hidden}",
    ".se-pop .se-list{max-height:min(50vh,360px);overflow:auto;margin:0 -4px;padding:0 4px}",
    ".se-pop .se-ok{width:100%;margin-top:4px;background:var(--se-ink);color:var(--se-paper);font-weight:500}",
    ".se-toast{position:fixed;left:50%;bottom:calc(84px + env(safe-area-inset-bottom));z-index:2147483002;transform:translate(-50%,8px);opacity:0;max-width:calc(100% - 24px);padding:12px 16px;border-radius:10px;background:var(--se-ink);color:var(--se-paper);transition:opacity .2s var(--se-ease),transform .2s var(--se-ease);pointer-events:none}",
    ".se-toast.on{opacity:1;transform:translate(-50%,0)}.se-toast.err{background:#7a2b22}",
    ".se-veil{position:fixed;inset:0;z-index:2147483003;display:grid;place-items:center;padding:16px;background:rgba(20,18,16,.55);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px)}",
    ".se-card{width:100%;max-width:380px;padding:28px 24px 24px;border-radius:16px;background:var(--se-paper);color:var(--se-ink);font-size:15px;line-height:1.45}",
    ".se-card h2{margin:0 0 4px;font-size:20px;font-weight:500;line-height:1.25;color:var(--se-ink)}",
    ".se-card p{margin:0 0 20px;color:#6b655c;font-size:14px}",
    ".se-card label{display:block;margin:0 0 12px;font-size:13px;color:#6b655c}",
    ".se-card input{display:block;width:100%;height:44px;margin-top:4px;padding:0 12px;border-radius:10px;border:1px solid var(--se-line);background:#fff;color:var(--se-ink);font-size:16px}",
    ".se-card .se-btn{width:100%;height:44px;margin-top:8px;background:var(--se-ink);color:var(--se-paper);font-weight:500}",
    ".se-card .se-err{min-height:20px;margin:8px 0 0;color:#a3392c;font-size:13px}",
    ".se-card a{display:block;margin-top:16px;text-align:center;color:#6b655c;font-size:13px}",
    "@media (max-width:640px){.se-bar{left:8px;right:8px;bottom:calc(8px + env(safe-area-inset-bottom));gap:8px;padding:8px;flex-wrap:wrap}.se-who{flex-basis:100%;order:-1;padding:0 4px}.se-sel{flex:1}.se-sel select{max-width:none;width:100%}.se-count{display:none}.se-save{flex:1}html.se-on body{padding-bottom:calc(132px + env(safe-area-inset-bottom))!important}.se-toast{bottom:calc(128px + env(safe-area-inset-bottom))}.se-pop{position:fixed;left:8px!important;right:8px;top:auto!important;bottom:calc(132px + env(safe-area-inset-bottom));width:auto}}"
  ].join("\n");

  var I = {
    chev: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>',
    undo: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/></svg>',
    out: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5"/><path d="M21 12H9"/></svg>'
  };
  var UI = ".se-bar,.se-veil,.se-toast,.se-pop";

  function h(tag, attrs, html) { var e = document.createElement(tag); for (var k in attrs || {}) e.setAttribute(k, attrs[k]); if (html != null) e.innerHTML = html; return e; }
  function norm(s) { return String(s == null ? "" : s).replace(/\s+/g, " ").trim(); }
  function numKey(s) { return norm(s).replace(/[\s  ]/g, "").replace(",", "."); }
  function api(path, body) {
    return fetch("/api/edit/" + path, body === undefined ? { credentials: "same-origin" } : { method: "POST", credentials: "same-origin", headers: { "content-type": "application/json" }, body: JSON.stringify(body) })
      .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { j._status = r.status; return j; }); });
  }
  var toastEl, toastT;
  function toast(msg, err) {
    if (!toastEl) { toastEl = h("div", { class: "se-toast", role: "status" }); document.body.appendChild(toastEl); }
    toastEl.textContent = msg; toastEl.className = "se-toast on" + (err ? " err" : "");
    clearTimeout(toastT); toastT = setTimeout(function () { toastEl.className = "se-toast" + (err ? " err" : ""); }, err ? 6000 : 4000);
  }
  function pageUrl(f) { var p = "/" + f.replace(/index\.html$/, "").replace(/\.html$/, ""); return (p === "/" ? "" : p) + "/edit"; }
  function inControl(el) { return !!el.closest("button,summary,select,[role=button],[role=tab]"); }

  // ------------------------------------------------ éléments modifiables
  function addText(el, out) {
    if (el._se) return; el._se = true;
    el.setAttribute("data-se", "");
    if (!inControl(el) && !el._popup) {
      el.setAttribute("contenteditable", "plaintext-only");
      if (el.contentEditable !== "plaintext-only") el.setAttribute("contenteditable", "true");
      el.setAttribute("spellcheck", "true");
    }
    items.push({ el: el, orig: norm(el.textContent), get: function () { return el.textContent; }, set: function (v) { el.textContent = v; if (el._twin) el._twin.textContent = v; }, out: out });
  }
  // texte caché aux yeux (lecteur d'écran) dont une copie visible est découpée en lettres animées
  function hiddenTwin(node) {
    var p = node.parentElement, cs = p && getComputedStyle(p);
    if (!cs || !(cs.position === "absolute" && (parseFloat(cs.width) <= 1 || cs.clip !== "auto"))) return null;
    var t = norm(node.nodeValue), box = p.parentElement;
    if (!box) return null;
    return Array.prototype.find.call(box.children, function (c) { return c !== p && norm(c.textContent) === t; }) || null;
  }
  function addAttr(el) {
    var parts = el.getAttribute("data-se-a").split(":"), j = +parts[0], name = parts[1];
    if (el._se) return; el._se = true; el.setAttribute("data-se", "");
    items.push({ el: el, attr: name, orig: norm(el.getAttribute(name)), label: name === "placeholder" ? "Texte d'exemple du champ" : "Texte du bouton",
      get: function () { return el.getAttribute(name); }, set: function (v) { el.setAttribute(name, v); if (name === "value") el.value = v; },
      out: function (t) { return { a: j, text: t }; } });
  }
  function addOption(opt, i) {
    if (opt._se) return; opt._se = true;
    items.push({ el: opt, opt: true, orig: norm(opt.textContent), get: function () { return opt.textContent; }, set: function (v) { opt.textContent = v; },
      out: function (t) { return { i: i, text: t }; } });
    var sel = opt.closest("select"); if (sel) sel.setAttribute("data-se", "");
  }
  function scanStatic() {
    Array.prototype.forEach.call(document.querySelectorAll("edit-t[data-i]"), function (e) {
      var i = +e.getAttribute("data-i"); addText(e, function (t) { return { i: i, text: t }; });
    });
    Array.prototype.forEach.call(document.querySelectorAll("[data-se-a]"), addAttr);
    var raws = (B.raws || []).slice(), opts = document.querySelectorAll("option"), k = 0;
    for (var o = 0; o < opts.length && k < raws.length; o++) if (norm(opts[o].textContent) === raws[k].text) { addOption(opts[o], raws[k].i); k++; }
  }
  // Textes et nombres affichés par le JavaScript du site à partir des fichiers de données (ex. data.js)
  function scanData() {
    var byKey = new Map();
    (B.data || []).forEach(function (d, di) {
      d.values.forEach(function (v, k) {
        var isNum = v[0] === "n", val = v.slice(1), key = isNum ? "n" + numKey(val) : "s" + norm(val);
        if (key.length < 2) return;
        if (!byKey.has(key)) byKey.set(key, []);
        byKey.get(key).push({ di: di, k: k, old: val, num: isNum });
      });
    });
    if (!byKey.size) return;
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        var p = n.parentElement;
        if (!p || p.closest("edit-t,script,style,noscript,textarea,select,svg,option," + UI)) return NodeFilter.FILTER_REJECT;
        return norm(n.nodeValue) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
      }
    });
    var found = new Map(), n;
    while ((n = w.nextNode())) {
      var s = "s" + norm(n.nodeValue), nk = "n" + numKey(n.nodeValue), key = byKey.has(s) ? s : (/^-?\d+(\.\d+)?$/.test(numKey(n.nodeValue)) && byKey.has(nk) ? nk : null);
      if (!key) continue;
      if (!found.has(key)) found.set(key, []);
      found.get(key).push(n);
    }
    found.forEach(function (nodes, key) {
      var lits = byKey.get(key);
      nodes.forEach(function (node, idx) {
        // une seule source : toutes ses apparitions renvoient à elle ; plusieurs : dans l'ordre, si le nombre correspond
        // sinon (même texte écrit à plusieurs endroits de la source) : la correction s'applique partout
        var ms = lits.length === 1 ? [lits[0]] : (lits.length === nodes.length ? [lits[idx]] : lits);
        var e = document.createElement("edit-t");
        var twin = hiddenTwin(node);
        node.parentNode.insertBefore(e, node); e.appendChild(node);
        if (twin) { e._popup = true; e._twin = twin; }
        addText(e, function (t) { return ms.map(function (m) { return { d: m.di, k: m.k, old: m.old, text: t }; }); });
        var it = itemOf(e); if (it) { it.num = ms[0].num; it.multi = ms.length; }
      });
    });
  }
  // stockage d1 : les textes que le JS de la page fabrique (hors source HTML) se corrigent aussi, par leur texte d'origine
  function scanDyn() {
    if (!B.d1) return;
    var dyn = B.dyn || {};
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        var p = n.parentElement;
        if (!p || p.closest("edit-t,[data-se],script,style,noscript,textarea,select,svg,option,template," + UI)) return NodeFilter.FILTER_REJECT;
        return /\p{L}/u.test(n.nodeValue) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT; // pas les nombres calculés
      }
    });
    var list = [], n;
    while ((n = w.nextNode())) list.push(n);
    list.forEach(function (node) {
      var key = norm(node.nodeValue);
      if (Object.prototype.hasOwnProperty.call(dyn, key)) node.nodeValue = dyn[key];
      var e = document.createElement("edit-t");
      node.parentNode.insertBefore(e, node); e.appendChild(node);
      addText(e, function (t) { return { o: key, text: t }; });
    });
  }
  function changed() { return items.filter(function (it) { return it.el.isConnected && norm(it.get()) !== it.orig; }); }
  function refresh() {
    var c = changed();
    items.forEach(function (it) { var tgt = it.opt ? it.el.closest("select") : it.el; if (tgt) tgt.classList.toggle("se-changed", !!(c.indexOf(it) >= 0 || (it.opt && c.some(function (x) { return x.opt && x.el.closest("select") === tgt; })))); });
    if (!bar) return;
    bar.querySelector(".se-count").textContent = c.length ? c.length + (c.length > 1 ? " modifications" : " modification") : "Aucune modification";
    bar.querySelector(".se-save").disabled = !c.length || busy;
    bar.querySelector(".se-undo").disabled = !c.length || busy;
  }

  // ------------------------------------------------ petite fenêtre (boutons, listes, champs)
  var pop, popFor;
  function closePop() { if (pop) { pop.remove(); pop = null; } if (popFor) popFor.classList.remove("se-cur"); popFor = null; }
  function openPop(anchor, list) {
    closePop();
    popFor = anchor; anchor.classList.add("se-cur");
    pop = h("div", { class: "se-pop", role: "dialog", "aria-label": "Modifier le texte" });
    var box = h("div", { class: "se-list" });
    list.forEach(function (it, n) {
      var lab = h("label"); lab.textContent = it.label || (list.length > 1 ? "Choix " + (n + 1) : "Texte");
      var ta = h("textarea", { rows: "1", spellcheck: "true" }); ta.value = norm(it.get());
      var fit = function () { ta.style.height = "auto"; ta.style.height = ta.scrollHeight + 2 + "px"; };
      ta.addEventListener("input", function () { it.set(ta.value.replace(/\n/g, " ")); fit(); refresh(); });
      ta.addEventListener("keydown", function (ev) { if (ev.key === "Enter") { ev.preventDefault(); closePop(); } if (ev.key === "Escape") { it.set(it.orig); closePop(); refresh(); } });
      lab.appendChild(ta); box.appendChild(lab); setTimeout(fit, 0);
    });
    pop.appendChild(box);
    var ok = h("button", { class: "se-btn se-ok", type: "button" }, "OK"); ok.onclick = closePop; pop.appendChild(ok);
    document.body.appendChild(pop);
    var r = anchor.getBoundingClientRect(), pw = pop.offsetWidth, ph = pop.offsetHeight;
    var left = Math.min(Math.max(12, r.left + window.scrollX), window.scrollX + document.documentElement.clientWidth - pw - 12);
    var top = r.bottom + 8 + ph > window.innerHeight - 90 ? r.top + window.scrollY - ph - 8 : r.bottom + window.scrollY + 8;
    pop.style.left = left + "px"; pop.style.top = Math.max(window.scrollY + 8, top) + "px";
    var first = pop.querySelector("textarea"); if (first) { first.focus(); first.select(); }
  }
  var navMode = false;
  function itemOf(el) { for (var i = 0; i < items.length; i++) if (items[i].el === el) return items[i]; return null; }

  function start() {
    if (started) return; started = true;
    document.documentElement.classList.add("se-on");
    scanStatic(); scanData(); scanDyn();
    // le site peut afficher des textes plus tard (compteurs, cartes) : on les repère quand ça se calme
    var t; new MutationObserver(function (ms) {
      if (ms.every(function (m) { return m.target.closest && m.target.closest(UI); })) return;
      clearTimeout(t); t = setTimeout(function () { scanData(); scanDyn(); refresh(); }, 700);
    }).observe(document.body, { childList: true, subtree: true, characterData: true });

    function onPress(ev) {
      if (ev.target.closest(UI)) return;
      if (navMode) {
        // mode Naviguer : les liens marchent ; un lien vers une autre page ouvre sa version /edit
        var lk = ev.target.closest("a[href]");
        if (lk && ev.type === "click" && !ev.metaKey && !ev.ctrlKey) {
          var u = new URL(lk.getAttribute("href"), document.baseURI);
          if (u.origin === location.origin && u.pathname.replace(/\/edit\/?$/, "/") !== location.pathname.replace(/\/edit\/?$/, "/") && !/^#/.test(lk.getAttribute("href"))) {
            ev.preventDefault(); ev.stopPropagation();
            if (changed().length && !confirm("Vos modifications ne sont pas enregistrées. Changer de page quand même ?")) return;
            location.href = u.pathname.replace(/\/$/, "").replace(/\.html$/, "").replace(/\/index$/, "") + "/edit";
          }
        }
        return;
      }
      var sel = ev.target.closest("select[data-se]");
      if (sel) { ev.preventDefault(); ev.stopPropagation(); if (ev.type === "click") openPop(sel, items.filter(function (it) { return it.opt && it.el.closest("select") === sel; })); return; }
      var inp = ev.target.closest("input[data-se],button[data-se]");
      var et = ev.target.closest("edit-t[data-se]");
      if (inp && !et) { ev.preventDefault(); ev.stopPropagation(); if (ev.type === "click") openPop(inp, [itemOf(inp)]); return; }
      if (!et) { var tw = ev.target.closest("[aria-hidden]"); if (tw) { var hid = items.filter(function (x) { return x.el._twin && x.el._twin.contains(tw); })[0]; if (hid) et = hid.el; } }
      if (et && (inControl(et) || et._popup)) { ev.preventDefault(); ev.stopPropagation(); if (ev.type === "click") openPop(et, [itemOf(et)]); return; }
      if (ev.type !== "click") return;
      closePop();
      var a = ev.target.closest("a,button,[onclick],label,summary,[role=button]");
      if (a) { ev.preventDefault(); ev.stopPropagation(); if (et) et.focus(); else { var inner = a.querySelector("edit-t[data-se]"); if (inner && (inControl(inner) || inner._popup)) openPop(inner, [itemOf(inner)]); else if (inner) inner.focus(); } }
    }
    document.addEventListener("mousedown", onPress, true);
    document.addEventListener("click", onPress, true);
    document.addEventListener("submit", function (ev) { ev.preventDefault(); }, true);
    document.addEventListener("keydown", function (ev) {
      if ((ev.metaKey || ev.ctrlKey) && ev.key === "s") { ev.preventDefault(); save(); return; }
      var t = ev.target.closest && ev.target.closest("edit-t");
      if (!t) return;
      if (ev.key === "Enter") { ev.preventDefault(); t.blur(); }
      if (ev.key === " ") ev.stopPropagation();
      if (ev.key === "Escape") { var it = itemOf(t); if (it) it.set(it.orig); t.blur(); refresh(); }
    }, true);
    document.addEventListener("paste", function (ev) {
      if (!ev.target.closest || !ev.target.closest("edit-t")) return;
      ev.preventDefault();
      document.execCommand("insertText", false, norm((ev.clipboardData || window.clipboardData).getData("text")));
    }, true);
    document.addEventListener("input", refresh, true);
    window.addEventListener("beforeunload", function (ev) { if (changed().length) { ev.preventDefault(); ev.returnValue = ""; } });
    drawBar(); refresh();
  }

  // ------------------------------------------------ barre
  var bar;
  function drawBar() {
    bar = h("div", { class: "se-bar", role: "toolbar", "aria-label": "Modifier les textes" });
    var who = h("div", { class: "se-who" }, "<b></b><span>Touchez n'importe quel texte pour le corriger</span>");
    who.querySelector("b").textContent = "Modification des textes";
    bar.appendChild(who);
    if ((B.pages || []).length > 1) {
      var sel = h("label", { class: "se-sel" }), s = h("select", { "aria-label": "Page" });
      B.pages.forEach(function (f) { var o = h("option", { value: f }); o.textContent = f === "index.html" ? "Accueil" : f.replace(/\.html$/, "").replace(/[-_]/g, " ").replace(/^./, function (c) { return c.toUpperCase(); }); if (f === B.file) o.selected = true; s.appendChild(o); });
      s.addEventListener("change", function () { location.href = pageUrl(s.value); });
      sel.appendChild(s); sel.insertAdjacentHTML("beforeend", I.chev); bar.appendChild(sel);
    }
    bar.appendChild(h("span", { class: "se-count", "aria-live": "polite" }));
    var nav = h("button", { class: "se-btn se-ghost se-nav-btn", type: "button", "aria-pressed": "false", title: "Naviguer dans le site sans modifier" }, "Naviguer");
    nav.onclick = function () {
      navMode = !navMode; closePop();
      nav.setAttribute("aria-pressed", String(navMode)); nav.textContent = navMode ? "Modifier" : "Naviguer";
      document.documentElement.classList.toggle("se-navmode", navMode);
      items.forEach(function (it) { if (it.el.hasAttribute("contenteditable") || it.el._ce) { it.el._ce = true; if (navMode) it.el.removeAttribute("contenteditable"); else it.el.setAttribute("contenteditable", "plaintext-only"); } });
      who.querySelector("span").textContent = navMode ? "Naviguez, puis revenez sur Modifier" : "Touchez n'importe quel texte pour le corriger";
    };
    bar.appendChild(nav);
    var undo = h("button", { class: "se-btn se-ghost se-icon se-undo", type: "button", title: "Annuler les modifications", "aria-label": "Annuler les modifications" }, I.undo);
    undo.onclick = function () { closePop(); changed().forEach(function (it) { it.set(it.orig); }); refresh(); };
    bar.appendChild(undo);
    var out = h("button", { class: "se-btn se-ghost se-icon", type: "button", title: "Se déconnecter", "aria-label": "Se déconnecter" }, I.out);
    out.onclick = function () { if (changed().length && !confirm("Vos modifications ne sont pas enregistrées. Se déconnecter quand même ?")) return; api("logout", {}).then(function () { location.reload(); }); };
    bar.appendChild(out);
    var sv = h("button", { class: "se-btn se-main se-save", type: "button" }, "Enregistrer");
    sv.onclick = save; bar.appendChild(sv);
    document.body.appendChild(bar);
  }
  function setWho() { if (bar && user) bar.querySelector(".se-who b").textContent = user.name || user.email; }

  function save() {
    closePop();
    var c = changed(); if (!c.length || busy) return;
    if (!B.saveReady) { toast("L'enregistrement n'est pas encore branché sur ce site.", true); return; }
    if (c.some(function (it) { return !norm(it.get()); })) { toast("Un texte est vide. Écrivez au moins un mot, ou annulez.", true); return; }
    var body = { file: B.file, sha: B.sha, edits: [], data: (B.data || []).map(function (d) { return { file: d.file, sha: d.sha, edits: [] }; }) };
    c.forEach(function (it) { [].concat(it.out(norm(it.get()))).forEach(function (o) { if (o.d != null) body.data[o.d].edits.push(o); else body.edits.push(o); }); });
    busy = true; refresh();
    var sv = bar.querySelector(".se-save"); sv.textContent = "Enregistrement…";
    api("save", body).then(function (j) {
      busy = false; sv.textContent = "Enregistrer";
      if (j._status === 401) { refresh(); return askLogin("Votre session a expiré. Reconnectez-vous, vos corrections sont gardées."); }
      if (!j.ok) { refresh(); return toast(j.error || "L'enregistrement a échoué. Réessayez.", true); }
      (j.files || []).forEach(function (f) { if (f.file === B.file) B.sha = f.sha; (B.data || []).forEach(function (d) { if (d.file === f.file) d.sha = f.sha; }); });
      c.forEach(function (it) {
        it.orig = norm(it.get());
        var prev = it.out; it.out = function (t) { return [].concat(prev(t)).map(function (o) { if (o.d != null) o.old = it.num ? numKey(it.orig) : it.orig; return o; }); };
      });
      refresh();
      var rep = c.some(function (it) { return it.multi > 1; }) ? " Les textes répétés sur le site ont été corrigés partout." : "";
      toast((j.dev ? "Test local : rien n'a été publié." : j.live ? "Enregistré. C'est déjà en ligne." : "Enregistré. Le site sera à jour dans une minute environ.") + rep);
      if (j.dev) window.__EDIT_LAST = j;
    }).catch(function () { busy = false; sv.textContent = "Enregistrer"; refresh(); toast("Pas de connexion. Vos corrections sont gardées, réessayez.", true); });
  }

  // ------------------------------------------------ connexion
  var veil;
  function askLogin(msg) {
    if (veil) return;
    var L = B.login || { user: "E-mail", hint: "Connectez-vous avec les mêmes identifiants que votre espace." };
    veil = h("div", { class: "se-veil" });
    var card = h("form", { class: "se-card", novalidate: "" },
      '<h2>Modifier les textes du site</h2><p></p><label><span></span><input name="email" autocomplete="username" required></label>' +
      '<label>Mot de passe<input type="password" name="password" autocomplete="current-password" required></label>' +
      '<button class="se-btn" type="submit">Se connecter</button><div class="se-err" role="alert"></div><a href="/">Revenir au site</a>');
    card.querySelector("p").textContent = msg || L.hint;
    card.querySelector("label span").textContent = L.user;
    if (L.user === "E-mail") card.email.type = "email";
    card.addEventListener("submit", function (ev) {
      ev.preventDefault(); ev.stopPropagation();
      var btn = card.querySelector("button"), err = card.querySelector(".se-err");
      btn.disabled = true; btn.textContent = "Connexion…"; err.textContent = "";
      api("login", { email: card.email.value, password: card.password.value }).then(function (j) {
        btn.disabled = false; btn.textContent = "Se connecter";
        if (!j.user) { err.textContent = j.error || "Identifiant ou mot de passe incorrect."; return; }
        user = j.user; veil.remove(); veil = null; start(); setWho();
      }).catch(function () { btn.disabled = false; btn.textContent = "Se connecter"; err.textContent = "Pas de connexion, réessayez."; });
    }, true);
    veil.appendChild(card); document.body.appendChild(veil);
    setTimeout(function () { card.email.focus(); }, 50);
  }

  function boot() {
    document.head.appendChild(h("style", {}, css));
    if (!document.querySelector('meta[name="viewport"]')) document.head.appendChild(h("meta", { name: "viewport", content: "width=device-width, initial-scale=1" }));
    api("me").then(function (j) {
      user = j.user;
      setTimeout(function () { if (user) { start(); setWho(); } else askLogin(); }, 300);
    }).catch(function () { askLogin(); });
  }
  if (document.readyState === "complete") boot(); else window.addEventListener("load", boot);
})();
