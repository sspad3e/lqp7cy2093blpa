/* Evade frontend on Scramjet. Edit GAMES and APPS to change the tiles: [name, url, color] */
const SITES = [["Poki","https://poki.com/"],["CrazyGames","https://www.crazygames.com/"],["Coolmath Games","https://www.coolmathgames.com/"],["Y8","https://www.y8.com/"],["Miniclip","https://www.miniclip.com/games/en/"],["Kongregate","https://www.kongregate.com/"],["Armor Games","https://armorgames.com/"],["Addicting Games","https://www.addictinggames.com/"],["Newgrounds","https://www.newgrounds.com/"],["itch.io","https://itch.io/games/browser"],["Game Distribution","https://gamedistribution.com/"],["Chess.com","https://www.chess.com/play"],["Lichess","https://lichess.org/"],["2048","https://play2048.co/"],["Cookie Clicker","https://orteil.dashnet.org/cookieclicker/"],["Slither.io","https://slither.io/"],["Agar.io","https://agar.io/"],["Krunker","https://krunker.io/"],["Wordle","https://www.nytimes.com/games/wordle/index.html"],["TypeRacer","https://play.typeracer.com/"],["GeoGuessr","https://www.geoguessr.com/"],["Little Alchemy 2","https://littlealchemy2.com/"],["Roblox","https://www.roblox.com/"],["Now.gg","https://now.gg/"]];
const CG = (n, x) => [n, "https://www.crazygames.com/game/" + x], PK = (n, x) => [n, "https://poki.com/en/g/" + x];
const GAMES = [CG("Slope","slope"),CG("Cookie Clicker","cookie-clicker"),CG("Moto X3M","moto-x3m"),CG("Vex 4","vex-4"),CG("Vex 5","vex-5"),CG("Drift Hunters","drift-hunters"),CG("1v1.LOL","1v1-lol"),CG("Krunker","krunker-io"),CG("Shell Shockers","shell-shockers"),CG("Smash Karts","smash-karts"),CG("Venge.io","venge-io"),CG("Bullet Force","bullet-force"),CG("Tunnel Rush","tunnel-rush"),CG("Stickman Hook","stickman-hook"),CG("Basketball Stars","basketball-stars"),CG("Madalin Stunt Cars 2","madalin-stunt-cars-2"),CG("Bloxd.io","bloxd-io"),CG("Skribbl.io","skribbl-io"),CG("Paper.io 2","paper-io-2"),CG("Zombs Royale","zombs-royale-io"),CG("Deadshot.io","deadshot-io"),CG("Drive Mad","drive-mad"),PK("Subway Surfers","subway-surfers"),PK("Temple Run 2","temple-run-2"),PK("Drift Boss","drift-boss"),PK("8 Ball Billiards","8-ball-billiards-classic"),["Run 3","https://www.coolmathgames.com/0-run-3"],["Fireboy & Watergirl","https://www.coolmathgames.com/0-fireboy-and-watergirl-1-the-forest-temple"],["Bad Ice-Cream","https://www.coolmathgames.com/0-bad-ice-cream"],["Slither.io","https://slither.io/"],["Agar.io","https://agar.io/"],["Diep.io","https://diep.io/"],["Bonk.io","https://bonk.io/"],["Moomoo.io","https://moomoo.io/"],["Wormate.io","https://wormate.io/"],["Evoworld.io","https://evoworld.io/"],["Deeeep.io","https://deeeep.io/"],["Hole.io","https://hole-io.com/"],["Chess","https://lichess.org/"],["2048","https://play2048.co/"],["Chrome Dino","https://chromedino.com/"],["Flappy Bird","https://flappybird.io/"],["Tetris","https://tetris.com/play-tetris"],["Pac-Man","https://www.google.com/logos/2010/pacman10-i.html"],["Wordle","https://www.nytimes.com/games/wordle/index.html"],["Little Alchemy 2","https://littlealchemy2.com/"],["TypeRacer","https://play.typeracer.com/"],["Minesweeper","https://minesweeper.online/"],["Sudoku","https://sudoku.com/"],["Cookie Clicker (Orteil)","https://orteil.dashnet.org/cookieclicker/"]];
const APPS = [["YouTube","https://www.youtube.com/","#e11"],["Spotify","https://open.spotify.com/","#1db954"],["SoundCloud","https://soundcloud.com/","#f50"],["Twitch","https://www.twitch.tv/","#7b3fe4"],["Netflix","https://www.netflix.com/","#b00"],["TikTok","https://www.tiktok.com/","#111"],["Discord","https://discord.com/app","#5865f2"],["Reddit","https://www.reddit.com/","#ff4500"],["X","https://x.com/","#222"],["Instagram","https://www.instagram.com/","#c13584"],["Pinterest","https://www.pinterest.com/","#c8232c"],["GitHub","https://github.com/","#333"],["Tubi","https://tubitv.com/","#6a1bd7"],["Pluto TV","https://pluto.tv/","#c9a800"],["GeForce Now","https://play.geforcenow.com/","#4c8b00"],["Wikipedia","https://www.wikipedia.org/","#555"],["Google","https://www.google.com/","#4285f4"],["Internet Archive","https://archive.org/","#2a6"],["Gauth","https://www.gauthmath.com/","#e22"],["Canva","https://www.canva.com/","#7d2ae8"],["Khan Academy","https://www.khanacademy.org/","#14bf96"],["Quizlet","https://quizlet.com/","#4255ff"],["Desmos","https://www.desmos.com/calculator","#2a8a3a"],["Google Translate","https://translate.google.com/","#4285f4"]];
const ENGINES = {ddg:"https://duckduckgo.com/?q=",google:"https://www.google.com/search?q=",bing:"https://www.bing.com/search?q=",brave:"https://search.brave.com/search?q=",yahoo:"https://search.yahoo.com/search?p=",startpage:"https://www.startpage.com/do/search?q=",ecosia:"https://www.ecosia.org/search?q=",qwant:"https://www.qwant.com/?q=",yandex:"https://yandex.com/search/?text="};
const CLOAKS = {classroom:["Home","https://ssl.gstatic.com/classroom/favicon.png"],docs:["Google Docs","https://ssl.gstatic.com/docs/documents/images/kix-favicon7.ico"],drive:["My Drive - Google Drive","https://ssl.gstatic.com/images/branding/product/1x/drive_2020q4_48dp.png"]};
const ICONS = {home:"M3 10l9-7 9 7v10H3z",games:"M6 8h12a4 4 0 0 1 4 4v2a3 3 0 0 1-5 2l-1-1H8l-1 1a3 3 0 0 1-5-2v-2a4 4 0 0 1 4-4zM8 11v3M6.5 12.5h3",apps:"M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z",globe:"M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18",music:"M9 18V5l11-2v13M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0zM20 16a3 3 0 1 1-6 0 3 3 0 0 1 6 0z",ai:"M12 3l2.2 6.8L21 12l-6.8 2.2L12 21l-2.2-6.8L3 12l6.8-2.2z",settings:"M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M16 4v4M10 10v4M18 16v4"};
const $ = (s) => document.querySelector(s), $$ = (s) => [...document.querySelectorAll(s)];
const st = (k, v) => { try { if (v === undefined) return localStorage.getItem("evade." + k); localStorage.setItem("evade." + k, v); } catch (e) {} return null; };
const toUrl = (q) => { q = q.trim(); if (/^https?:\/\//i.test(q)) return q; if (!/\s/.test(q) && q.indexOf(".") > 0 && !/\.$/.test(q)) return "https://" + q; return (ENGINES[st("engine")] || ENGINES.ddg) + encodeURIComponent(q); };
const setView = (v) => { document.body.dataset.view = v; document.body.classList.remove("play"); if (v === "browser" && !ctl) showCard(); };
const splash = $("#splash"), fill = $("#barFill"), smsg = $("#splMsg"); let finished = false;
const rider = $("#rider");
const prog = (p, t) => { const x = "calc(15px + " + (p / 100) + " * (100% - 30px))"; fill.style.width = x; rider.style.left = x; if (t) smsg.textContent = t; };
const fin = () => { if (finished) return; finished = true; prog(100, "done!"); setTimeout(() => { splash.classList.add("out"); setTimeout(() => splash.remove(), 500); }, 450); };
prog(25, "loading..."); setTimeout(fin, 7000);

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

/* tiles */
function tiles(el, list, view, art) {
  const frag = document.createDocumentFragment();
  list.forEach(([n, u, c]) => {
    const b = document.createElement("button"); b.className = "tile"; b.dataset.n = n.toLowerCase();
    const d = document.createElement("div"), img = new Image(); img.alt = ""; img.loading = "lazy"; img.decoding = "async";
    img.src = "https://www.google.com/s2/favicons?domain=" + new URL(u).hostname + "&sz=128"; img.onerror = () => img.remove();
    if (art) {
      const hue = [...n].reduce((a, ch) => a + ch.charCodeAt(0) * 7, 0) % 360;
      d.style.background = "linear-gradient(135deg,hsl(" + hue + ",50%,30%),hsl(" + ((hue + 50) % 360) + ",55%,12%))";
      const t = document.createElement("b"); t.textContent = n.replace(/[^A-Za-z0-9]/g, "").slice(0, 2); d.appendChild(t); img.className = "badge";
    } else if (c) d.style.background = "color-mix(in srgb," + c + " 40%,#000)";
    d.appendChild(img); const p = document.createElement("p"); p.textContent = n.toLowerCase();
    b.append(d, p); b.onclick = () => play(u, view, art); frag.appendChild(b);
  });
  el.appendChild(frag);
}
tiles($("#gameGrid"), GAMES, "games", true); tiles($("#siteGrid"), SITES, "games"); tiles($("#appGrid"), APPS, "apps");
$$(".find").forEach((i) => i.oninput = () => { const sec = i.closest(".view"), q = i.value.toLowerCase(); let n = 0; sec.querySelectorAll(".grid:not([hidden]) .tile").forEach((t) => { const ok = t.dataset.n.includes(q); t.style.display = ok ? "" : "none"; if (ok) n++; }); sec.querySelector(".count").textContent = n + (sec.id === "v-apps" ? " apps" : " games"); });
$$(".seg button").forEach((b) => b.onclick = () => { $$(".seg button").forEach((x) => x.classList.toggle("on", x === b)); $("#gameGrid").hidden = b.dataset.g !== "gameGrid"; $("#siteGrid").hidden = b.dataset.g !== "siteGrid"; $("#v-games .find").dispatchEvent(new Event("input")); });
$$(".find").forEach((i) => i.dispatchEvent(new Event("input")));
prog(60, "building...");

/* browser tabs with their own history */
const addr = $("#addr"), lc = $("#loadCard"); let ctl = null, tabs = [], cur = null, pending = null, lt = [], tok = 0;
function stage(n, p) { for (let i = 1; i <= 3; i++) $("#ls" + i).className = i < n ? "done" : i === n ? "act" : ""; $("#lbar").style.width = p + "%"; }
function showCard() { tok++; lt.forEach(clearTimeout); lc.hidden = false; stage(1, 25); lt = [setTimeout(() => stage(2, 60), 700), setTimeout(() => stage(3, 85), 1500), setTimeout(hideCard, 20000)]; }
function hideCard() { lt.forEach(clearTimeout); lt = []; if (lc.hidden) return; const k = tok; stage(4, 100); setTimeout(() => { if (k === tok) lc.hidden = true; }, 220); }
const fav = (u) => "https://www.google.com/s2/favicons?domain=" + new URL(u).hostname + "&sz=64";
function draw() {
  $("#tabList").innerHTML = "";
  tabs.forEach((t) => { const d = document.createElement("div"); d.className = "tab" + (t === cur ? " on" : ""); d.innerHTML = "<img><span></span><i>&times;</i>"; const im = d.children[0]; if (t.url) { try { im.src = fav(t.url); } catch (e) { im.style.display = "none"; } } else im.style.display = "none"; im.onerror = () => im.style.display = "none"; d.children[1].textContent = t.title; d.onclick = () => pick(t); d.children[2].onclick = (e) => { e.stopPropagation(); close(t); }; $("#tabList").appendChild(d); });
  $("#empty").style.display = cur && cur.url ? "none" : "flex";
}
function pick(t) { cur = t; lc.hidden = true; tok++; tabs.forEach((x) => x.f.classList.toggle("on", x === t && !!x.url)); addr.value = t.url; draw(); }
function close(t) { t.f.remove(); tabs = tabs.filter((x) => x !== t); if (!tabs.length) newTab(); else if (cur === t) pick(tabs[tabs.length - 1]); else draw(); }
function track(t) { if (t.hist[t.hi] === t.url) return; t.hist = t.hist.slice(0, t.hi + 1); t.hist.push(t.url); t.hi = t.hist.length - 1; }
function makeFrame(t) {
  t.fr = ctl.createFrame(t.f, { plugins: [new $scramjetUtils.HttpCachePlugin(), new $scramjetUtils.UrlWatcherPlugin((u) => { t.url = String(u); try { t.title = new URL(t.url).hostname.replace(/^www\./, ""); } catch (e) {} if (t.nav) { t.nav = 0; if (t.hi >= 0) t.hist[t.hi] = t.url; } else track(t); if (t === cur) addr.value = t.url; draw(); }), new $scramjetUtils.CatchEscapedLinksPlugin((u) => new URL("/?goto=" + encodeURIComponent(u.href), location.origin))] });
}
function newTab() {
  const f = document.createElement("iframe"); f.title = "Page"; f.allowFullscreen = true; f.allow = "fullscreen; autoplay; clipboard-write"; $("#stage").appendChild(f);
  const t = { f, url: "", title: "New Tab", fr: null, hist: [], hi: -1, nav: 0 };
  f.addEventListener("load", () => { if (t === cur && t.url) hideCard(); });
  if (ctl) makeFrame(t); tabs.push(t); pick(t); return t;
}
function load(t, url, push) {
  if (!t.fr) makeFrame(t);
  t.nav = 1; if (push) { t.hist = t.hist.slice(0, t.hi + 1); t.hist.push(url); t.hi = t.hist.length - 1; }
  t.url = url; t.f.classList.add("on"); if (t === cur) { addr.value = url; showCard(); } t.fr.go(url); draw();
}
function go(url) { setView("browser"); document.body.classList.remove("full"); if (!ctl) { pending = url; showCard(); return; } if (!cur) newTab(); load(cur, url, true); }
$("#newTab").onclick = () => newTab();
$("#exitFull").onclick = () => document.body.classList.remove("full");
$("#bar").onsubmit = (e) => { e.preventDefault(); if (addr.value.trim()) go(toUrl(addr.value)); };
$("#homeSearch").onsubmit = (e) => { e.preventDefault(); const q = $("#q").value.trim(); if (q) go(toUrl(q)); };
$("#back").onclick = () => { if (!cur) return; if (cur.hi > 0) { cur.hi--; load(cur, cur.hist[cur.hi], false); } else if (cur.hi === 0) { cur.hi = -1; cur.url = ""; cur.title = "New Tab"; cur.f.classList.remove("on"); addr.value = ""; draw(); } };
$("#fwd").onclick = () => { if (cur && cur.hi < cur.hist.length - 1) { cur.hi++; load(cur, cur.hist[cur.hi], false); } };
$("#reload").onclick = () => { if (cur && cur.url) load(cur, cur.url, false); };
$("#fs").onclick = () => { if (document.fullscreenElement) document.exitFullscreen(); else if (cur && cur.url) cur.f.requestFullscreen().catch(() => {}); };
$("#homeBtn").onclick = () => setView("home");

/* music, games and apps play in their own layer, not the browser */
let pfr = null, gameMode = false, isoTok = 0;
function isolate(tries) {
  if (!gameMode) return; const k = ++isoTok;
  (function look(n) {
    if (!gameMode || k !== isoTok) return;
    try {
      const f = $("#pf"), d = f.contentDocument; if (!d || !d.body) throw 0;
      const area = f.clientWidth * f.clientHeight;
      const hit = [...d.querySelectorAll("iframe")].map((e) => [e, e.getBoundingClientRect()]).filter(([e, r]) => r.width * r.height > area * 0.25).sort((a, b) => b[1].width * b[1].height - a[1].width * a[1].height)[0];
      if (hit) {
        if (!d.getElementById("evade-iso")) { const sy = d.createElement("style"); sy.id = "evade-iso"; sy.textContent = "html,body{overflow:hidden!important;background:#000!important}body *{visibility:hidden!important}[data-evade-anc]{transform:none!important;filter:none!important;contain:none!important;perspective:none!important;overflow:visible!important}[data-evade-game]{visibility:visible!important;position:fixed!important;inset:0!important;width:100vw!important;height:100vh!important;max-width:none!important;max-height:none!important;margin:0!important;border:0!important;z-index:2147483647!important}"; d.head.appendChild(sy); }
        hit[0].setAttribute("data-evade-game", ""); for (let a = hit[0].parentElement; a; a = a.parentElement) a.setAttribute("data-evade-anc", ""); return;
      }
    } catch (e) {}
    if (n < 40) setTimeout(() => look(n + 1), 500);
  })(tries || 0);
}
function play(url, view, game) {
  setView(view);
  if (!ctl) return alert("The proxy is still starting. Try again in a moment.");
  if (!pfr) { pfr = ctl.createFrame($("#pf"), { plugins: [new $scramjetUtils.HttpCachePlugin(), new $scramjetUtils.CatchEscapedLinksPlugin((u) => new URL("/?goto=" + encodeURIComponent(u.href), location.origin))] }); $("#pf").addEventListener("load", () => isolate(0)); }
  gameMode = !!game; document.body.classList.add("play"); pfr.go(url);
  if (game && document.fullscreenEnabled && !document.fullscreenElement) $("#player").requestFullscreen().catch(() => {});
  isolate(0);
}
$("#pclose").innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
$("#pclose").onclick = () => { gameMode = false; if (document.fullscreenElement) document.exitFullscreen().catch(() => {}); document.body.classList.remove("play"); if (document.body.dataset.view === "music") setView("home"); };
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
const showCloak = (k) => { const c = CLOAKS[k]; $("#cloakIcon").src = c ? c[1] : "/favicon.png"; $("#cloakName").textContent = c ? c[0] : "Evade"; };
function applyCloak(k) { const c = CLOAKS[k]; document.title = c ? c[0] : "Evade"; $("link[rel=icon]").href = c ? c[1] : "/favicon.png"; showCloak(k); }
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
const ENGNAMES = { ddg: "DuckDuckGo", google: "Google", bing: "Bing", brave: "Brave", yahoo: "Yahoo", startpage: "Startpage", ecosia: "Ecosia", qwant: "Qwant", yandex: "Yandex" };
function setEngine(k) { if (!ENGINES[k]) k = "ddg"; st("engine", k); $("#engLabel").textContent = k; $("#engine").value = k; $$("#engMenu button").forEach((b) => b.classList.toggle("on", b.dataset.k === k)); }
Object.keys(ENGNAMES).forEach((k) => { const b = document.createElement("button"); b.type = "button"; b.dataset.k = k; b.textContent = ENGNAMES[k]; b.onclick = () => { setEngine(k); $("#engMenu").hidden = true; }; $("#engMenu").appendChild(b); });
$("#engBtn").onclick = (e) => { e.stopPropagation(); $("#engMenu").hidden = !$("#engMenu").hidden; };
document.addEventListener("click", () => { $("#engMenu").hidden = true; });
setEngine(st("engine") || "ddg"); $("#engine").onchange = (e) => setEngine(e.target.value);
const THEMES = [["black","black & white","#000,#222"],["white","white","#fff,#cfcfcf"],["forest","forest","#06150d,#2a7a4b"],["ocean","ocean","#050f1c,#0f6aa8"],["sunrise","sunrise","#1a0b08,#d9622b"],["violet","violet","#0e0716,#7a3fd0"]];
const curTheme = () => THEMES.some((t) => t[0] === st("theme")) ? st("theme") : "black";
THEMES.forEach(([id, name, g]) => { const b = document.createElement("button"); b.className = "th" + (id === curTheme() ? " on" : ""); b.style.background = "linear-gradient(135deg," + g + ")"; b.textContent = name; b.onclick = () => { st("theme", id); document.documentElement.dataset.theme = id; $$(".th").forEach((x) => x.classList.toggle("on", x === b)); }; $("#themeGrid").appendChild(b); });
const setBg = (u) => { if (u) document.documentElement.style.setProperty("--bgimg", "url(" + JSON.stringify(u) + ")"); else document.documentElement.style.removeProperty("--bgimg"); };
$("#bgUrl").value = st("bg") || "";
$("#bgSave").onclick = () => { const u = $("#bgUrl").value.trim(); st("bg", u); setBg(u); };
$("#bgClear").onclick = () => { $("#bgUrl").value = ""; st("bg", ""); setBg(""); };
$("#creditsBtn").onclick = () => { $("#credits").hidden = false; };
$("#cclose").onclick = () => { $("#credits").hidden = true; };
$("#credits").onclick = (e) => { if (e.target.id === "credits") e.target.hidden = true; };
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

/* captcha gate */
const CAPCH = "ABCDEFGHJKMNPQRSTUVWXYZ"; let capCode = "";
function newCap() {
  const r = new Uint32Array(6); crypto.getRandomValues(r); capCode = [...r].map((v) => CAPCH[v % CAPCH.length]).join("");
  const c = $("#cap"), x = c.getContext("2d"), W = c.width, H = c.height, rnd = (a, b) => a + Math.random() * (b - a);
  const g = x.createLinearGradient(0, 0, W, H); g.addColorStop(0, "#161616"); g.addColorStop(1, "#050505"); x.fillStyle = g; x.fillRect(0, 0, W, H);
  for (let i = 0; i < 110; i++) { x.fillStyle = "rgba(255,255,255," + rnd(0.05, 0.25) + ")"; x.fillRect(rnd(0, W), rnd(0, H), 2, 2); }
  for (let i = 0; i < 6; i++) { x.strokeStyle = "rgba(255,255,255," + rnd(0.12, 0.35) + ")"; x.lineWidth = rnd(1, 2); x.beginPath(); x.moveTo(rnd(0, W), rnd(0, H)); x.bezierCurveTo(rnd(0, W), rnd(0, H), rnd(0, W), rnd(0, H), rnd(0, W), rnd(0, H)); x.stroke(); }
  [...capCode].forEach((ch, i) => { x.save(); x.translate(26 + i * 44 + rnd(-4, 4), H / 2 + rnd(-8, 8)); x.rotate(rnd(-0.45, 0.45)); x.font = "700 " + Math.round(rnd(40, 52)) + 'px Lexend, "Segoe UI", sans-serif'; x.textAlign = "center"; x.textBaseline = "middle"; x.fillStyle = "#fff"; x.fillText(ch, 0, 0); x.restore(); });
  for (let i = 0; i < 3; i++) { x.strokeStyle = "rgba(255,255,255,.5)"; x.lineWidth = 1.5; x.beginPath(); x.moveTo(rnd(0, 40), rnd(10, H - 10)); x.lineTo(rnd(W - 40, W), rnd(10, H - 10)); x.stroke(); }
}
const fresh = () => { $("#gin").value = ""; newCap(); };
(document.fonts && document.fonts.load ? document.fonts.load("700 40px Lexend") : Promise.resolve()).catch(() => {}).then(newCap);
$("#gnew").onclick = () => { $("#gerr").textContent = ""; fresh(); };
$("#gform").onsubmit = (e) => {
  e.preventDefault();
  if ($("#gin").value.trim().toUpperCase() === capCode) { try { localStorage.setItem("evade.pass", String(Date.now())); } catch (x) {} document.documentElement.classList.remove("gated"); return; }
  $("#gerr").textContent = "that did not match, try again"; const card = $(".gcard"); card.classList.remove("shake"); void card.offsetWidth; card.classList.add("shake"); fresh();
};

/* start the proxy */
prog(75, "starting...");
try {
  ctl = await initBootstrap(); newTab(); hideCard();
  const g = new URLSearchParams(location.search).get("goto"); if (g) go(g); else if (pending) go(pending);
} catch (err) { console.error(err); hideCard(); $("#emptyMsg").textContent = "Could not start the proxy: " + (err && err.message ? err.message : err); }
fin();
const h = location.hash.replace("#", ""); if (["games", "apps", "browser", "ai", "settings"].includes(h)) setView(h);
