/* Evade frontend on Scramjet. Edit GAMES and APPS to change the tiles: [name, url, color] */
const GAMES = [["Poki","https://poki.com/"],["CrazyGames","https://www.crazygames.com/"],["Coolmath Games","https://www.coolmathgames.com/"],["Y8","https://www.y8.com/"],["Miniclip","https://www.miniclip.com/games/en/"],["Kongregate","https://www.kongregate.com/"],["Armor Games","https://armorgames.com/"],["Addicting Games","https://www.addictinggames.com/"],["Newgrounds","https://www.newgrounds.com/"],["itch.io","https://itch.io/games/browser"],["Game Distribution","https://gamedistribution.com/"],["Chess.com","https://www.chess.com/play"],["Lichess","https://lichess.org/"],["2048","https://play2048.co/"],["Cookie Clicker","https://orteil.dashnet.org/cookieclicker/"],["Slither.io","https://slither.io/"],["Agar.io","https://agar.io/"],["Krunker","https://krunker.io/"],["Wordle","https://www.nytimes.com/games/wordle/index.html"],["TypeRacer","https://play.typeracer.com/"],["GeoGuessr","https://www.geoguessr.com/"],["Little Alchemy 2","https://littlealchemy2.com/"],["Roblox","https://www.roblox.com/"],["Now.gg","https://now.gg/"]];
const APPS = [["YouTube","https://www.youtube.com/","#e11"],["Spotify","https://open.spotify.com/","#1db954"],["SoundCloud","https://soundcloud.com/","#f50"],["Twitch","https://www.twitch.tv/","#7b3fe4"],["Netflix","https://www.netflix.com/","#b00"],["TikTok","https://www.tiktok.com/","#111"],["Discord","https://discord.com/app","#5865f2"],["Reddit","https://www.reddit.com/","#ff4500"],["X","https://x.com/","#222"],["Instagram","https://www.instagram.com/","#c13584"],["Pinterest","https://www.pinterest.com/","#c8232c"],["GitHub","https://github.com/","#333"],["Tubi","https://tubitv.com/","#6a1bd7"],["Pluto TV","https://pluto.tv/","#c9a800"],["GeForce Now","https://play.geforcenow.com/","#4c8b00"],["Wikipedia","https://www.wikipedia.org/","#555"],["Google","https://www.google.com/","#4285f4"],["Internet Archive","https://archive.org/","#2a6"]];
const ENGINES = {ddg:"https://duckduckgo.com/?q=",bing:"https://www.bing.com/search?q=",google:"https://www.google.com/search?q=",brave:"https://search.brave.com/search?q="};
const CLOAKS = {classroom:["Home","https://ssl.gstatic.com/classroom/favicon.png"],docs:["Google Docs","https://ssl.gstatic.com/docs/documents/images/kix-favicon7.ico"],drive:["My Drive - Google Drive","https://ssl.gstatic.com/images/branding/product/1x/drive_2020q4_48dp.png"]};
const ICONS = {home:"M3 10l9-7 9 7v10H3z",games:"M6 8h12a4 4 0 0 1 4 4v2a3 3 0 0 1-5 2l-1-1H8l-1 1a3 3 0 0 1-5-2v-2a4 4 0 0 1 4-4zM8 11v3M6.5 12.5h3",apps:"M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z",globe:"M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18",music:"M9 18V5l11-2v13M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0zM20 16a3 3 0 1 1-6 0 3 3 0 0 1 6 0z",ai:"M12 3l2.2 6.8L21 12l-6.8 2.2L12 21l-2.2-6.8L3 12l6.8-2.2z",settings:"M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M16 4v4M10 10v4M18 16v4"};
const $ = (s) => document.querySelector(s), $$ = (s) => [...document.querySelectorAll(s)];
const st = (k, v) => { try { if (v === undefined) return localStorage.getItem("evade." + k); localStorage.setItem("evade." + k, v); } catch (e) {} return null; };
const toUrl = (q) => { q = q.trim(); if (/^https?:\/\//i.test(q)) return q; if (!/\s/.test(q) && q.indexOf(".") > 0 && !/\.$/.test(q)) return "https://" + q; return (ENGINES[st("engine")] || ENGINES.ddg) + encodeURIComponent(q); };
const setView = (v) => { document.body.dataset.view = v; document.body.classList.remove("play"); };

/* icons, jumping letters, sidebar toggle */
$$("[data-i]").forEach((b) => { b.firstChild.innerHTML = '<path d="' + ICONS[b.dataset.i] + '"/>'; b.firstChild.setAttribute("viewBox", "0 0 24 24"); });
$$(".jump").forEach((el) => { const t = el.textContent; el.setAttribute("aria-label", t); el.textContent = ""; [...t].forEach((c) => { const s = document.createElement("span"); s.setAttribute("aria-hidden", "true"); s.textContent = c; el.appendChild(s); }); });
if (st("hid") === "1") document.body.classList.add("hid");
const syncTog = () => { const h = document.body.classList.contains("hid"); $("#tog").textContent = h ? "\u203A" : "\u2039"; st("hid", h ? "1" : "0"); };
$("#tog").onclick = () => { document.body.classList.toggle("hid"); syncTog(); }; syncTog();
document.addEventListener("click", (e) => {
  const b = e.target.closest("button[data-view],button[data-open]"); if (!b || b.closest("#v-browser")) return;
  if (b.dataset.open) play(b.dataset.open, "music"); else setView(b.dataset.view);
});

/* tiles with logos and search */
function tiles(el, list, view) {
  list.forEach(([n, u]) => {
    const b = document.createElement("button"); b.className = "tile"; b.dataset.n = n.toLowerCase();
    const d = document.createElement("div"), img = new Image(); img.alt = "";
    img.src = "https://www.google.com/s2/favicons?domain=" + new URL(u).hostname + "&sz=128";
    img.onerror = () => { d.innerHTML = "<b></b>"; d.firstChild.textContent = n[0]; };
    d.appendChild(img); const p = document.createElement("p"); p.textContent = n.toLowerCase();
    b.append(d, p); b.onclick = () => play(u, view); el.appendChild(b);
  });
}
tiles($("#gameGrid"), GAMES, "games"); tiles($("#appGrid"), APPS, "apps");
$$(".find").forEach((i) => i.oninput = () => $$("#" + i.dataset.for + " .tile").forEach((t) => t.style.display = t.dataset.n.includes(i.value.toLowerCase()) ? "" : "none"));

/* browser tabs */
const addr = $("#addr"); let ctl = null, tabs = [], cur = null;
function draw() {
  $("#tabList").innerHTML = "";
  tabs.forEach((t) => { const d = document.createElement("div"); d.className = "tab" + (t === cur ? " on" : ""); d.innerHTML = "<img><span></span><i>&times;</i>"; const im = d.children[0]; if (t.url) { try { im.src = fav(t.url); } catch (e) { im.style.display = "none"; } } else im.style.display = "none"; im.onerror = () => im.style.display = "none"; d.children[1].textContent = t.title; d.onclick = () => pick(t); d.children[2].onclick = (e) => { e.stopPropagation(); close(t); }; $("#tabList").appendChild(d); });
  $("#empty").style.display = cur && cur.url ? "none" : "flex";
}
const fav = (u) => "https://www.google.com/s2/favicons?domain=" + new URL(u).hostname + "&sz=64";
function pick(t) { cur = t; tabs.forEach((x) => x.f.classList.toggle("on", x === t && !!x.url)); addr.value = t.url; draw(); }
function close(t) { t.f.remove(); tabs = tabs.filter((x) => x !== t); if (!tabs.length) newTab(); else if (cur === t) pick(tabs[tabs.length - 1]); else draw(); }
function newTab() {
  const f = document.createElement("iframe"); f.title = "Page"; f.allowFullscreen = true; f.allow = "fullscreen; autoplay; clipboard-write"; $("#stage").appendChild(f);
  const t = { f, url: "", title: "New Tab", fr: null };
  if (ctl) t.fr = ctl.createFrame(f, { plugins: [new $scramjetUtils.HttpCachePlugin(), new $scramjetUtils.UrlWatcherPlugin((u) => { t.url = String(u); try { t.title = new URL(t.url).hostname.replace(/^www\./, ""); } catch (e) {} if (t === cur) addr.value = t.url; draw(); }), new $scramjetUtils.CatchEscapedLinksPlugin((u) => new URL("/?goto=" + encodeURIComponent(u.href), location.origin))] });
  tabs.push(t); pick(t); return t;
}
function go(url, full) {
  setView("browser"); document.body.classList.toggle("full", !!full);
  if (!ctl) { $("#emptyMsg").textContent = "The proxy is still starting. Try again in a moment."; return; }
  if (!cur) newTab(); if (full && cur.url) newTab();
  cur.url = url; addr.value = url; cur.f.classList.add("on"); cur.fr.go(url); draw();
}
$("#newTab").onclick = () => newTab();
$("#exitFull").onclick = () => document.body.classList.remove("full");
$("#bar").onsubmit = (e) => { e.preventDefault(); if (addr.value.trim()) go(toUrl(addr.value)); };
$("#homeSearch").onsubmit = (e) => { e.preventDefault(); const q = $("#q").value.trim(); if (q) go(toUrl(q)); };
const inF = (fn) => () => { try { fn(cur.f.contentWindow); } catch (e) {} };
$("#back").onclick = inF((w) => w.history.back()); $("#fwd").onclick = inF((w) => w.history.forward());
$("#reload").onclick = () => { if (cur && cur.url) cur.fr.go(cur.url); };
$("#fs").onclick = () => { if (document.fullscreenElement) document.exitFullscreen(); else if (cur && cur.url) cur.f.requestFullscreen().catch(() => {}); };
$("#homeBtn").onclick = () => setView("home");

/* music, games and apps play in their own layer, not the browser */
let pfr = null;
function play(url, view) {
  setView(view);
  if (!ctl) return alert("The proxy is still starting. Try again in a moment.");
  if (!pfr) pfr = ctl.createFrame($("#pf"), { plugins: [new $scramjetUtils.HttpCachePlugin(), new $scramjetUtils.CatchEscapedLinksPlugin((u) => new URL("/?goto=" + encodeURIComponent(u.href), location.origin))] });
  document.body.classList.add("play"); pfr.go(url);
}
$("#pclose").innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
$("#pclose").onclick = () => { document.body.classList.remove("play"); if (document.body.dataset.view === "music") setView("home"); };
[["YouTube","https://www.youtube.com/"],["GitHub","https://github.com/"],["Reddit","https://www.reddit.com/"],["Wikipedia","https://www.wikipedia.org/"],["DuckDuckGo","https://duckduckgo.com/"],["Twitch","https://www.twitch.tv/"],["Spotify","https://open.spotify.com/"],["Discord","https://discord.com/app"]].forEach(([n, u]) => { const b = document.createElement("button"); b.innerHTML = "<img><span></span>"; b.firstChild.src = fav(u); b.lastChild.textContent = n.toLowerCase(); b.onclick = () => go(u); $("#quick").appendChild(b); });
$("#emptySearch").onsubmit = (e) => { e.preventDefault(); const q = $("#eq").value.trim(); if (q) go(toUrl(q)); };

/* Evade AI */
let chats = [], ci = -1; try { chats = JSON.parse(st("chats") || "[]"); } catch (e) {}
const msgs = () => (ci >= 0 && chats[ci] ? chats[ci].msgs : []);
function render() {
  const l = $("#log"); [...l.querySelectorAll(".msg")].forEach((m) => m.remove());
  msgs().forEach((m) => { const d = document.createElement("div"); d.className = "msg " + m.role; d.textContent = m.content; l.appendChild(d); });
  $("#aiEmpty").hidden = msgs().length > 0; $("#chatTitle").textContent = ci >= 0 && chats[ci] ? chats[ci].title : "New chat"; l.scrollTop = l.scrollHeight;
  const r = $("#recent"); r.innerHTML = chats.length ? "" : '<p class="hint">Your conversations will show up here.</p>';
  chats.forEach((c, i) => {
    const row = document.createElement("div"); row.className = "rcrow";
    const b = document.createElement("button"); b.className = "rc" + (i === ci ? " on" : ""); b.textContent = c.title; b.onclick = () => { ci = i; $("#aiNote").hidden = true; render(); };
    const x = document.createElement("button"); x.className = "rx"; x.innerHTML = "&times;"; x.title = "Delete chat"; x.onclick = () => { chats.splice(i, 1); if (ci === i) ci = -1; else if (ci > i) ci--; $("#aiNote").hidden = true; render(); };
    row.append(b, x); r.appendChild(row);
  });
  st("chats", JSON.stringify(chats.slice(0, 20)));
}
$("#newChat").onclick = () => { ci = -1; $("#aiNote").hidden = true; render(); };
$$(".ex").forEach((b) => b.onclick = () => { $("#aiIn").value = b.textContent + ": "; $("#aiIn").focus(); });
$("#aiForm").onsubmit = async (e) => {
  e.preventDefault(); const i = $("#aiIn"), q = i.value.trim(); if (!q) return; i.value = ""; $("#aiNote").hidden = true;
  if (ci < 0) { chats.unshift({ title: q.slice(0, 32), msgs: [] }); ci = 0; }
  const c = chats[ci]; c.msgs.push({ role: "user", content: q }); render();
  try {
    const r = await fetch("/api/ai", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ messages: c.msgs }) });
    const d = await r.json().catch(() => ({}));
    if (!r.ok || !d.reply) { $("#aiNote").innerHTML = r.status === 503 ? "<b>Evade AI isn't set up yet</b><br>The site owner needs to add an ANTHROPIC_API_KEY secret in Fly." : "<b>Evade AI is unavailable</b><br>Please try again shortly."; throw 0; }
    c.msgs.push({ role: "assistant", content: d.reply });
  } catch (x) { $("#aiNote").hidden = false; } render();
};
$("#aiIn").onkeydown = (e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); $("#aiForm").requestSubmit(); } };
render();

/* settings */
$$("#snav button").forEach((b) => b.onclick = () => { $$("#snav button").forEach((x) => x.classList.toggle("on", x === b)); $$(".ss").forEach((p) => p.hidden = p.id !== "s-" + b.dataset.s); });
const showCloak = (k) => { const c = CLOAKS[k]; $("#cloakIcon").src = c ? c[1] : "data:,"; $("#cloakName").textContent = c ? c[0] : "Evade"; };
function applyCloak(k) { const c = CLOAKS[k]; document.title = c ? c[0] : "Evade"; $("link[rel=icon]").href = c ? c[1] : "data:,"; showCloak(k); }
$("#cloak").value = st("cloak") || ""; applyCloak($("#cloak").value);
$("#cloak").onchange = (e) => showCloak(e.target.value);
$("#cloakSave").onclick = () => { st("cloak", $("#cloak").value); applyCloak($("#cloak").value); };
$("#cloakReset").onclick = () => { $("#cloak").value = ""; st("cloak", ""); applyCloak(""); };
const panicUrl = () => st("purl") || "https://classroom.google.com/";
const cloakPage = () => "<!doctype html><title>" + document.title + '</title><body style="margin:0"><iframe src="' + location.origin + '" style="position:fixed;inset:0;width:100%;height:100%;border:0"></iframe>';
$("#blank").onclick = () => {
  let w;
  if ($("#blobT").checked) w = open(URL.createObjectURL(new Blob([cloakPage()], { type: "text/html" })));
  else { w = open("about:blank"); if (w) { w.document.write(cloakPage()); w.document.close(); } }
  if (!w) return alert("Allow pop-ups for this site, then try again.");
  location.replace(panicUrl());
};
$("#fileCloak").onclick = () => { const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([cloakPage()], { type: "text/html" })); a.download = "Evade.html"; a.click(); };
$("#engine").value = st("engine") || "ddg"; $("#engine").onchange = (e) => st("engine", e.target.value);
$("#theme").value = st("theme") === "white" ? "white" : "black"; $("#theme").onchange = (e) => { st("theme", e.target.value); document.documentElement.dataset.theme = e.target.value; };
$("#purl").value = st("purl") || ""; $("#purl").onchange = (e) => st("purl", e.target.value.trim());
$("#pgo").onclick = () => { location.href = panicUrl(); };
$("#pkShow").textContent = st("pk") || "not set"; let capturing = false;
$("#pkCap").onclick = () => { capturing = true; $("#pkShow").textContent = "press keys..."; };
$("#pkClr").onclick = () => { st("pk", ""); $("#pkShow").textContent = "not set"; };
addEventListener("keydown", (e) => {
  if (["Control", "Shift", "Alt", "Meta"].includes(e.key)) return;
  const combo = [e.ctrlKey && "ctrl", e.altKey && "alt", e.shiftKey && "shift", e.metaKey && "meta", e.key.toLowerCase()].filter(Boolean).join("+");
  if (capturing) { e.preventDefault(); capturing = false; st("pk", combo); $("#pkShow").textContent = combo; return; }
  if (st("pk") && combo === st("pk")) { e.preventDefault(); location.href = panicUrl(); }
});
$("#guard").checked = st("guard") === "1";
$("#guard").onchange = (e) => st("guard", e.target.checked ? "1" : "0");
addEventListener("beforeunload", (e) => { if (st("guard") === "1") { e.preventDefault(); e.returnValue = ""; } });

/* start the proxy */
try {
  ctl = await initBootstrap(); newTab();
  const g = new URLSearchParams(location.search).get("goto"); if (g) go(g);
} catch (err) { console.error(err); $("#emptyMsg").textContent = "Could not start the proxy: " + (err && err.message ? err.message : err); }
const h = location.hash.replace("#", ""); if (["games", "apps", "browser", "ai", "settings"].includes(h)) setView(h);
