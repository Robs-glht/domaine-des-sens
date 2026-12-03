// Mode édition des textes : ajouter /edit à la fin de n'importe quelle adresse du site.
// La personne se connecte, corrige n'importe quel texte de la page (titres, paragraphes, boutons, liens, menus,
// choix des listes, textes d'exemple des champs, chiffres et prix venant d'un fichier de données), puis enregistre.
//
// Branchement dans le worker du site :
//   import { handleEdit, withTextOverrides } from "./_edit/edit.js";
//   const EDIT = { ... };                       // voir SKILL.md (~/.claude/skills/site-edit)
//   const r = await handleEdit(req, env, EDIT); if (r) return r;   // en tête du fetch
//   (stockage "d1" seulement) réponse HTML : return withTextOverrides(res, env, EDIT, url.pathname)
//
// Stockage (cfg.store.type) :
//   "github" (défaut) : commit sur le dépôt (secret GITHUB_TOKEN, Contents en écriture), la mise en ligne suit.
//   "d1"              : corrections gardées dans une base D1 et appliquées au moment de servir la page
//                       (sites reconstruits depuis une autre source, ex. BF). cfg.store.binding (défaut DB).
// Connexion (cfg.auth.type) :
//   "espace"     : identifiants de l'espace du client. { url, binding?, cookie, fields?: {user, pass}, label?, hint? }
//   "motdepasse" : un mot de passe partagé déjà en secret (ex. ADMIN_PASS) + le prénom. { secret: "ADMIN_PASS" }
//   "comptes"    : EDIT_SECRET + EDIT_COMPTES = [{"email","name","hash"}], hash = sha256("email:motdepasse:EDIT_SECRET").
// Compte de Robin, valable sur tous les sites quel que soit le type : secret EDIT_ROBIN = sha256("robingg2005@gmail.com:motdepasse:site-edit")
// (même valeur partout) + EDIT_SECRET (aléatoire, propre au site) pour signer la session.
// Test local : .dev.vars avec EDIT_DEV="1" (connexion factice ; en github rien n'est publié).

const COOKIE = "site_edit";
const ROBIN = "robingg2005@gmail.com";
const SKIP = new Set(["head", "script", "style", "noscript", "template", "textarea", "title", "svg", "math", "iframe", "edit-t"]);
const RAWTXT = new Set(["option"]); // textes qui ne peuvent pas recevoir de balise : repérés par ordre
const ATTRS = [["placeholder", "[placeholder]"], ["value", 'input[type="submit"],input[type="button"],input[type="reset"]']];

const json = (o, s = 200, h = {}) => new Response(JSON.stringify(o), { status: s, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", ...h } });
const cookieOf = (req, name) => { const m = (req.headers.get("cookie") || "").match(new RegExp("(?:^|;\\s*)" + name + "=([^;]+)")); return m ? m[1] : null; };
const setCookie = (v, age) => `${COOKIE}=${v}; Path=/; Max-Age=${age}; HttpOnly; Secure; SameSite=Strict`;
const escHtml = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/\u00a0/g, "&nbsp;");
const norm = (s) => String(s || "").replace(/\s+/g, " ").trim();
const isDev = (req, env) => env.EDIT_DEV === "1"; // uniquement en local (.dev.vars, jamais mis en ligne)
const storeType = (cfg) => (cfg.store && cfg.store.type) || "github";
const b64ToText = (b) => new TextDecoder().decode(Uint8Array.from(atob(b.replace(/\n/g, "")), (c) => c.charCodeAt(0)));
const textToB64 = (t) => { const u = new TextEncoder().encode(t); let s = ""; for (let i = 0; i < u.length; i += 0x8000) s += String.fromCharCode(...u.subarray(i, i + 0x8000)); return btoa(s); };
async function sha256(t) { const d = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(t)); return [...new Uint8Array(d)].map((x) => x.toString(16).padStart(2, "0")).join(""); }
function same(a, b) { if (a.length !== b.length) return false; let d = 0; for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i); return d === 0; }

// ---------------------------------------------------------------- fichiers source
async function gh(env, cfg, path, init = {}) {
  return fetch(`https://api.github.com/repos/${cfg.repo}/contents/${path}${init.method ? "" : "?ref=" + (cfg.branch || "main")}`, {
    ...init, headers: { authorization: "Bearer " + env.GITHUB_TOKEN, accept: "application/vnd.github+json", "user-agent": "site-edit", ...(init.headers || {}) },
  });
}
async function assetText(req, env, file) {
  const tries = ["/" + file];
  if (/(^|\/)index\.html$/.test(file)) tries.push("/" + file.replace(/index\.html$/, ""));
  else if (file.endsWith(".html")) tries.push("/" + file.replace(/\.html$/, ""));
  for (const p of tries) {
    const r = await env.ASSETS.fetch(new Request(new URL(p, req.url), { redirect: "manual" }));
    if (r.ok) return r.text();
  }
  return null;
}
async function readSource(req, env, cfg, file) {
  if (storeType(cfg) === "github" && env.GITHUB_TOKEN) {
    const r = await gh(env, cfg, (cfg.root || "") + file);
    if (r.status === 404) return null;
    if (!r.ok) throw new Error("GitHub " + r.status);
    const j = await r.json();
    return { text: b64ToText(j.content), sha: j.sha };
  }
  const text = await assetText(req, env, file);
  return text == null ? null : { text, sha: "a-" + (await sha256(text)).slice(0, 24) };
}
async function writeSource(env, cfg, file, text, sha, who) {
  const r = await gh(env, cfg, (cfg.root || "") + file, {
    method: "PUT", headers: { "content-type": "application/json" },
    body: JSON.stringify({ message: `Textes corrigés depuis /edit (${who})`, content: textToB64(text), sha, branch: cfg.branch || "main" }),
  });
  if (r.status === 409 || r.status === 422) return { conflict: true };
  if (!r.ok) throw new Error("GitHub " + r.status);
  return { sha: (await r.json()).content.sha };
}
async function listPages(req, env, cfg) {
  if (cfg.pages) return cfg.pages;
  if (storeType(cfg) !== "github" || !env.GITHUB_TOKEN) return [];
  const r = await gh(env, cfg, (cfg.root || "").replace(/\/$/, ""));
  if (!r.ok) return [];
  return (await r.json()).filter((f) => f.type === "file" && f.name.endsWith(".html")).map((f) => f.name);
}

// ---------------------------------------------------------------- corrections gardées en base (stockage d1)
const TABLE = "CREATE TABLE IF NOT EXISTS site_textes (file TEXT NOT NULL, kind TEXT NOT NULL, orig TEXT NOT NULL, text TEXT NOT NULL, who TEXT, at TEXT, PRIMARY KEY (file, kind, orig))";
let OV = {}, OV_AT = {};
async function overrides(env, cfg, file, fresh) {
  if (!fresh && OV[file] && Date.now() - OV_AT[file] < 30000) return OV[file];
  const db = env[(cfg.store && cfg.store.binding) || "DB"];
  let rows = [];
  try { rows = (await db.prepare("SELECT kind, orig, text FROM site_textes WHERE file = ?").bind(file).all()).results; } catch (e) { rows = []; }
  const m = { t: new Map(), a: new Map(), d: new Map() };
  for (const r of rows) m[r.kind === "a" ? "a" : r.kind === "d" ? "d" : "t"].set(r.orig, r.text);
  OV[file] = m; OV_AT[file] = Date.now();
  return m;
}
export function fileForPath(path) {
  let p = path.replace(/^\/+/, "");
  if (!p || p.endsWith("/")) return p + "index.html";
  return /\.html?$/.test(p) ? p : p + ".html";
}

// ---------------------------------------------------------------- parcours de la page : numérotation stable
// onText(t, raw, i, inRaw) pour chaque nœud texte non vide ; onAttr(el, name, value, j) pour placeholder / value.
function walker(onText, onAttr) {
  let skip = 0, rawDepth = 0, buf = "", n = 0, a = 0;
  let rw = new HTMLRewriter().on("*", {
    element(el) {
      const t = el.tagName;
      if (SKIP.has(t)) { skip++; try { el.onEndTag(() => { skip--; }); } catch (e) { skip--; } }
      else if (RAWTXT.has(t)) { rawDepth++; try { el.onEndTag(() => { rawDepth--; }); } catch (e) { rawDepth--; } }
    },
  });
  for (const [name, sel] of ATTRS) rw = rw.on(sel, { element(el) { if (skip > 0) return; const v = el.getAttribute(name); if (v != null && norm(v)) onAttr(el, name, v, a++); } });
  return rw.onDocument({
    text(t) {
      if (skip > 0) { buf = ""; return; }
      buf += t.text;
      if (!t.lastInTextNode) { t.remove(); return; }
      const raw = buf; buf = "";
      if (raw.trim()) onText(t, raw, n++, rawDepth > 0); else t.replace(raw, { html: true });
    },
  });
}
const run = (rw, html) => rw.transform(new Response(html)).text();
function withEdges(raw, inner) { return raw.match(/^\s*/)[0] + inner + raw.match(/\s*$/)[0]; }
function decodeAttr(v) { return v.replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&"); }

async function tagPage(html, ov) {
  const raws = [];
  const out = await run(walker(
    (t, raw, i, inRaw) => {
      const shown = ov && ov.t.has(norm(raw)) ? withEdges(raw, ov.t.get(norm(raw))) : raw;
      if (inRaw) { raws.push({ i, text: norm(shown) }); t.replace(shown, { html: true }); }
      else t.replace(`<edit-t data-i="${i}">${shown}</edit-t>`, { html: true });
    },
    (el, name, v, j) => {
      if (ov && ov.a.has(norm(v))) el.setAttribute(name, ov.a.get(norm(v)));
      el.setAttribute("data-se-a", j + ":" + name);
    }), html);
  return { html: out, raws };
}
function applyEdits(html, texts, attrs) {
  return run(walker(
    (t, raw, i) => t.replace(texts.has(i) ? withEdges(raw, escHtml(norm(texts.get(i)))) : raw, { html: true }),
    (el, name, v, j) => { if (attrs.has(j)) el.setAttribute(name, norm(attrs.get(j))); }), html);
}
async function originalsAt(html, texts, attrs) { // textes d'origine (forme source) aux index demandés
  const t = new Map(), a = new Map();
  await run(walker((c, raw, i) => { if (texts.has(i)) t.set(i, norm(raw)); c.replace(raw, { html: true }); }, (el, name, v, j) => { if (attrs.has(j)) a.set(j, norm(v)); }), html);
  return { t, a };
}
// Textes fabriqués par le JS de la page (stockage d1) : corrigés dans le navigateur, au fur et à mesure qu'ils apparaissent.
const LIVE = "(function(){var O=window.__SE_OV,n=function(s){return s.replace(/\\s+/g,' ').trim()};function ap(r){if(!r)return;if(r.nodeType===3)r=r.parentNode;if(!r)return;var w=document.createTreeWalker(r,4),x;while((x=w.nextNode())){var k=n(x.nodeValue);if(k&&Object.prototype.hasOwnProperty.call(O,k)){var v=x.nodeValue;x.nodeValue=v.match(/^\\s*/)[0]+O[k]+v.match(/\\s*$/)[0];}}}ap(document.body);new MutationObserver(function(ms){ms.forEach(function(m){m.addedNodes.forEach(ap)})}).observe(document.body,{childList:true,subtree:true})})();";
// Pages servies normalement avec un stockage d1 : remplace les textes corrigés.
export async function withTextOverrides(res, env, cfg, path) {
  if (!(res.headers.get("content-type") || "").includes("text/html")) return res;
  const ov = await overrides(env, cfg, fileForPath(path));
  if (!ov.t.size && !ov.a.size && !ov.d.size) return res;
  let rw = walker(
    (t, raw) => t.replace(ov.t.has(norm(raw)) ? withEdges(raw, ov.t.get(norm(raw))) : raw, { html: true }),
    (el, name, v) => { if (ov.a.has(norm(v))) el.setAttribute(name, ov.a.get(norm(v))); });
  if (ov.d.size) rw = rw.on("body", { element(el) { el.append(`<script>window.__SE_OV=${JSON.stringify(Object.fromEntries(ov.d)).replace(/</g, "\\u003c")};${LIVE}</script>`, { html: true }); } });
  const out = rw.transform(res);
  const h = new Headers(out.headers); h.delete("content-length"); h.delete("etag");
  return new Response(out.body, { status: out.status, headers: h });
}

// ---------------------------------------------------------------- textes et nombres d'un fichier de données (ex. data.js)
const unescJs = (r) => r.replace(/\\(u[0-9a-fA-F]{4}|x[0-9a-fA-F]{2}|.)/g, (_, c) => c.length > 1 ? String.fromCharCode(parseInt(c.slice(1), 16)) : ({ n: "\n", t: "\t", r: "", b: "", f: "", v: "", 0: "" }[c] ?? c));
const escJs = (s, q) => s.replace(/\\/g, "\\\\").replace(new RegExp(q, "g"), "\\" + q).replace(/\n/g, "\\n");
function literals(src) {
  src = src.replace(/\/\*[\s\S]*?\*\//g, (c) => c.replace(/[^\n]/g, " ")).replace(/^\s*\/\/.*$/gm, (c) => " ".repeat(c.length));
  const out = [], spans = [], re = /(["'`])((?:\\.|(?!\1)[^\\\n])*)\1/g; let m;
  while ((m = re.exec(src))) {
    spans.push([m.index, re.lastIndex]);
    if (m[1] === "`" && m[2].includes("${")) continue;
    const val = unescJs(m[2]);
    if (!/\p{L}|\d/u.test(val)) continue;
    out.push({ q: m[1], start: m.index + 1, end: m.index + 1 + m[2].length, val });
  }
  const num = /:\s*(-?\d+(?:\.\d+)?)(?=\s*[,}\n])/g;
  while ((m = num.exec(src))) {
    const start = m.index + m[0].length - m[1].length;
    if (spans.some(([a, b]) => start > a && start < b)) continue;
    out.push({ q: null, start, end: start + m[1].length, val: m[1] });
  }
  return out.sort((x, y) => x.start - y.start);
}

// ---------------------------------------------------------------- connexion
async function remote(env, cfg, path, init) {
  const a = cfg.auth, url = a.url.replace(/\/$/, "") + path;
  return a.binding && env[a.binding] ? env[a.binding].fetch(new Request(url, init)) : fetch(url, init);
}
async function sign(env, cfg, body) {
  const k = env.EDIT_SECRET || (cfg.auth.secret && env[cfg.auth.secret]) || "";
  return sha256(body + "|" + k);
}
async function signedUser(env, cfg, tok) {
  const [body, sig] = String(tok).split(".");
  if (!body || !sig || !(env.EDIT_SECRET || (cfg.auth.secret && env[cfg.auth.secret]))) return null;
  if (!same(sig, await sign(env, cfg, body))) return null;
  try { const u = JSON.parse(atob(body)); return u.exp > Date.now() ? { name: u.name, email: u.email } : null; } catch (e) { return null; }
}
async function currentUser(req, env, cfg) {
  const tok = cookieOf(req, COOKIE);
  if (!tok) return null;
  if (isDev(req, env)) return { name: "Test local", email: "test@local" };
  const su = await signedUser(env, cfg, tok);
  if (su) return su;
  if (cfg.auth.type === "espace") {
    const r = await remote(env, cfg, "/api/me", { headers: { cookie: `${cfg.auth.cookie || "espace_s"}=${tok}` } });
    if (!r.ok) return null;
    const j = await r.json().catch(() => null);
    const u = j && (j.user !== undefined ? j.user : j);
    if (!u || !(u.id || u.email || u.name || u.nom)) return null;
    const email = String(u.email || u.id || "").toLowerCase();
    if (cfg.auth.allow && !cfg.auth.allow.includes(email)) return null;
    return { name: u.name || u.nom || email, email };
  }
  const [body, sig] = tok.split(".");
  if (!sig || !same(sig, await sign(env, cfg, body))) return null;
  const u = JSON.parse(atob(body));
  return u.exp > Date.now() ? { name: u.name, email: u.email } : null;
}
async function signed(env, cfg, u) {
  const body = btoa(JSON.stringify({ ...u, exp: Date.now() + 365 * 86400e3 }));
  return body + "." + (await sign(env, cfg, body));
}
async function login(req, env, cfg) {
  const b = await req.json().catch(() => ({}));
  const ident = String(b.email || "").trim(), password = String(b.password || "");
  if (isDev(req, env)) return json({ user: { name: "Test local", email: ident } }, 200, { "set-cookie": setCookie("dev", 86400) });
  if (env.EDIT_ROBIN && env.EDIT_SECRET && ident.toLowerCase() === ROBIN) {
    if (!same(env.EDIT_ROBIN, await sha256(`${ROBIN}:${password}:site-edit`))) return json({ error: "E-mail ou mot de passe incorrect." }, 401);
    const u = { name: "Robin", email: ROBIN };
    return json({ user: u }, 200, { "set-cookie": setCookie(await signed(env, cfg, u), 365 * 86400) });
  }
  const a = cfg.auth;
  if (a.type === "espace") {
    const f = a.fields || { user: "email", pass: "password" };
    const r = await remote(env, cfg, "/api/login", {
      method: "POST", body: JSON.stringify({ [f.user]: f.user === "email" ? ident.toLowerCase() : ident, [f.pass]: password }),
      headers: { "content-type": "application/json", "cf-connecting-ip": req.headers.get("cf-connecting-ip") || "", "x-forwarded-for": req.headers.get("cf-connecting-ip") || "" },
    });
    const m = (r.headers.get("set-cookie") || "").match(new RegExp((a.cookie || "espace_s") + "=([^;]+)"));
    if (!r.ok || !m) { const e = await r.json().catch(() => ({})); return json({ error: e.error || "Identifiant ou mot de passe incorrect." }, r.status === 429 ? 429 : 401); }
    const u = await currentUser(new Request(req.url, { headers: { cookie: `${COOKIE}=${m[1]}` } }), env, cfg);
    if (!u) return json({ error: "Ce compte n'a pas accès à la modification du site." }, 403);
    return json({ user: u }, 200, { "set-cookie": setCookie(m[1], 365 * 86400) });
  }
  if (a.type === "motdepasse") {
    const pass = env[a.secret || "ADMIN_PASS"];
    if (!pass || !ident || !same(password, pass)) return json({ error: "Prénom ou mot de passe incorrect." }, 401);
    const u = { name: ident.slice(0, 40), email: "" };
    return json({ user: u }, 200, { "set-cookie": setCookie(await signed(env, cfg, u), 365 * 86400) });
  }
  const c = JSON.parse(env.EDIT_COMPTES || "[]").find((x) => x.email.toLowerCase() === ident.toLowerCase());
  if (!c || !same(c.hash, await sha256(`${ident.toLowerCase()}:${password}:${env.EDIT_SECRET}`))) return json({ error: "E-mail ou mot de passe incorrect." }, 401);
  const u = { name: c.name, email: c.email };
  return json({ user: u }, 200, { "set-cookie": setCookie(await signed(env, cfg, u), 365 * 86400) });
}

// ---------------------------------------------------------------- page en mode édition
function filesFor(path) {
  let p = path.replace(/\/edit\/?$/, "").replace(/^\/+/, "");
  if (!p) return ["index.html"];
  if (p.endsWith("/")) return [p + "index.html"];
  if (/\.html?$/.test(p)) return [p];
  return [p + ".html", p + "/index.html"];
}
async function editPage(req, env, cfg) {
  const url = new URL(req.url);
  let file, src;
  for (const f of filesFor(url.pathname)) { src = await readSource(req, env, cfg, f); if (src) { file = f; break; } }
  if (!src) return null;
  const d1 = storeType(cfg) === "d1";
  const ovs = d1 ? await overrides(env, cfg, file, true) : null;
  const { html: tagged, raws } = await tagPage(src.text, ovs);
  const data = [];
  if (!d1) for (const f of cfg.dataFiles || []) {
    const s = await readSource(req, env, cfg, f);
    if (s) data.push({ file: f, sha: s.sha, values: literals(s.text).map((l) => (l.q ? "s" : "n") + l.val) });
  }
  const a = cfg.auth;
  const boot = {
    file, sha: src.sha, data, raws, pages: await listPages(req, env, cfg),
    saveReady: d1 || !!env.GITHUB_TOKEN || isDev(req, env), d1, dyn: d1 ? Object.fromEntries(ovs.d) : null,
    login: a.type === "motdepasse" ? { user: "Prénom", hint: a.hint || "Votre prénom et le mot de passe de l'espace admin." }
      : { user: a.label || (a.fields && a.fields.user !== "email" ? "Identifiant" : "E-mail"), hint: a.hint || "Connectez-vous avec les mêmes identifiants que votre espace." },
  };
  const dir = "/" + file.replace(/[^/]*$/, "");
  const html = await new HTMLRewriter()
    .on("html", { element(el) { el.setAttribute("data-edit", ""); } })
    .on("head", { element(el) { el.prepend(`<base href="${dir}"><meta name="robots" content="noindex">`, { html: true }); } })
    .on("body", { element(el) { el.append(`<script>window.__EDIT=${JSON.stringify(boot).replace(/</g, "\\u003c")}</script><script src="/_edit/editor.js?v=6" defer></script>`, { html: true }); } })
    .transform(new Response(tagged)).text();
  return new Response(html, { headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store", "x-robots-tag": "noindex" } });
}

async function save(req, env, cfg) {
  const user = await currentUser(req, env, cfg);
  if (!user) return json({ error: "Connexion requise." }, 401);
  const d1 = storeType(cfg) === "d1";
  if (!d1 && !env.GITHUB_TOKEN && !isDev(req, env)) return json({ error: "L'enregistrement n'est pas encore branché sur ce site." }, 503);
  const b = await req.json().catch(() => null);
  if (!b || !b.file || !Array.isArray(b.edits)) return json({ error: "Requête invalide." }, 400);
  if (!/^[\w\-\/]+\.html?$/.test(b.file) || b.file.includes("..")) return json({ error: "Page invalide." }, 400);
  const texts = new Map(b.edits.filter((e) => e.i != null).map((e) => [Number(e.i), String(e.text)]));
  const attrs = new Map(b.edits.filter((e) => e.a != null).map((e) => [Number(e.a), String(e.text)]));
  const who = user.name || user.email;
  const conflict = () => json({ error: "La page a changé entre-temps. Rechargez-la, puis refaites la correction.", conflict: true }, 409);

  if (d1) {
    const src = await readSource(req, env, cfg, b.file);
    if (!src || src.sha !== b.sha) return conflict();
    const o = await originalsAt(src.text, texts, attrs);
    const db = env[(cfg.store && cfg.store.binding) || "DB"];
    await db.prepare(TABLE).run();
    const at = new Date().toISOString(), st = [];
    for (const [i, t] of texts) { const orig = o.t.get(i); if (orig == null) continue; const v = escHtml(norm(t));
      st.push(v === orig ? db.prepare("DELETE FROM site_textes WHERE file=? AND kind='t' AND orig=?").bind(b.file, orig)
        : db.prepare("INSERT OR REPLACE INTO site_textes VALUES (?,?,?,?,?,?)").bind(b.file, "t", orig, v, who, at)); }
    for (const [j, t] of attrs) { const orig = o.a.get(j); if (orig == null) continue; const v = norm(t);
      st.push(decodeAttr(orig) === v ? db.prepare("DELETE FROM site_textes WHERE file=? AND kind='a' AND orig=?").bind(b.file, orig)
        : db.prepare("INSERT OR REPLACE INTO site_textes VALUES (?,?,?,?,?,?)").bind(b.file, "a", orig, v, who, at)); }
    for (const e of b.edits.filter((x) => x.o != null)) { const orig = norm(String(e.o)), v = norm(String(e.text)); if (!orig || orig.length > 2000) continue;
      st.push(v === orig ? db.prepare("DELETE FROM site_textes WHERE file=? AND kind='d' AND orig=?").bind(b.file, orig)
        : db.prepare("INSERT OR REPLACE INTO site_textes VALUES (?,?,?,?,?,?)").bind(b.file, "d", orig, v, who, at)); }
    if (st.length) await db.batch(st);
    OV[b.file] = null;
    return json({ ok: true, live: true, files: [{ file: b.file, sha: b.sha }] });
  }

  const changes = [];
  if (texts.size || attrs.size) {
    const src = await readSource(req, env, cfg, b.file);
    if (!src || src.sha !== b.sha) return conflict();
    changes.push({ file: b.file, sha: src.sha, text: await applyEdits(src.text, texts, attrs) });
  }
  for (const d of b.data || []) {
    if (!(cfg.dataFiles || []).includes(d.file) || !Array.isArray(d.edits) || !d.edits.length) continue;
    const src = await readSource(req, env, cfg, d.file);
    if (!src || src.sha !== d.sha) return conflict();
    const lits = literals(src.text);
    let text = src.text;
    for (const e of [...d.edits].sort((x, z) => z.k - x.k)) {
      const l = lits[e.k];
      if (!l || l.val !== e.old) return conflict();
      let v = norm(e.text);
      if (!l.q) { v = v.replace(/[\s\u202f]/g, "").replace(",", "."); if (!/^-?\d+(\.\d+)?$/.test(v)) return json({ error: `« ${norm(e.text)} » doit rester un nombre.` }, 400); }
      else v = escJs(v, l.q);
      text = text.slice(0, l.start) + v + text.slice(l.end);
    }
    changes.push({ file: d.file, sha: src.sha, text });
  }
  if (isDev(req, env)) return json({ ok: true, dev: true, files: changes.map((c) => ({ file: c.file, text: c.text })) });
  const out = [];
  for (const c of changes) {
    const r = await writeSource(env, cfg, c.file, c.text, c.sha, who);
    if (r.conflict) return conflict();
    out.push({ file: c.file, sha: r.sha });
  }
  return json({ ok: true, files: out });
}

export async function handleEdit(req, env, cfg) {
  const url = new URL(req.url), p = url.pathname, m = req.method;
  if (p.startsWith("/api/edit/")) {
    if (m === "POST" && !(req.headers.get("content-type") || "").includes("application/json")) return json({ error: "JSON attendu" }, 415);
    try {
      if (p === "/api/edit/me" && m === "GET") return json({ user: await currentUser(req, env, cfg) });
      if (p === "/api/edit/login" && m === "POST") return await login(req, env, cfg);
      if (p === "/api/edit/logout" && m === "POST") return json({ ok: true }, 200, { "set-cookie": setCookie("", 0) });
      if (p === "/api/edit/save" && m === "POST") return await save(req, env, cfg);
    } catch (e) { console.log("edit", e && e.stack); return json({ error: "Erreur du serveur, réessayez dans un instant." }, 502); }
    return json({ error: "introuvable" }, 404);
  }
  if (m === "GET" && /\/edit\/?$/.test(p)) {
    try { return await editPage(req, env, cfg); }
    catch (e) { console.log("edit", e && e.stack); return new Response("Le mode édition est indisponible pour le moment.", { status: 502 }); }
  }
  return null;
}
