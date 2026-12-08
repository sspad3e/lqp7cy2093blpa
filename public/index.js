/* Evade frontend on Scramjet. Edit the shortcut lists below to change the cards. */
const HOME_LINKS = [
  ["Wikipedia", "https://www.wikipedia.org/"],
  ["DuckDuckGo", "https://duckduckgo.com/"],
  ["Reddit", "https://www.reddit.com/"],
  ["Twitch", "https://www.twitch.tv/"],
];
const GAMES = [
  ["Poki", "https://poki.com/"],
  ["CrazyGames", "https://www.crazygames.com/"],
  ["Chess.com", "https://www.chess.com/"],
  ["Lichess", "https://lichess.org/"],
];
const APPS = [
  ["Wikipedia", "https://www.wikipedia.org/"],
  ["YouTube", "https://www.youtube.com/"],
  ["Twitch", "https://www.twitch.tv/"],
  ["Reddit", "https://www.reddit.com/"],
  ["Internet Archive", "https://archive.org/"],
  ["Hacker News", "https://news.ycombinator.com/"],
];
const ENGINES = {
  ddg: "https://duckduckgo.com/?q=",
  bing: "https://www.bing.com/search?q=",
  google: "https://www.google.com/search?q=",
  brave: "https://search.brave.com/search?q=",
};

/* ---- helpers ---- */
function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) {} return null; }
function toUrl(q) {
  q = q.trim();
  if (/^https?:\/\//i.test(q)) return q;
  if (!/\s/.test(q) && q.indexOf(".") > 0 && !/\.$/.test(q)) return "https://" + q;
  return (ENGINES[store("evade.engine")] || ENGINES.ddg) + encodeURIComponent(q);
}
function setView(v) { document.body.dataset.view = v; try { history.replaceState(null, "", v === "home" ? "/" : "/#" + v); } catch (e) {} }

/* ---- letters that jump on hover ---- */
document.querySelectorAll(".jump").forEach(function (el) {
  var text = el.textContent;
  el.setAttribute("aria-label", text);
  el.textContent = "";
  Array.from(text).forEach(function (ch) {
    var s = document.createElement("span");
    s.setAttribute("aria-hidden", "true");
    s.textContent = ch === " " ? "\u00a0" : ch;
    el.appendChild(s);
  });
});

/* ---- sidebar ---- */
document.querySelectorAll("#side .item").forEach(function (b) {
  b.addEventListener("click", function () { setView(b.dataset.view); });
});

/* ---- settings ---- */
(function () {
  var eng = document.getElementById("engine"), th = document.getElementById("theme");
  eng.value = store("evade.engine") || "ddg";
  th.value = store("evade.theme") || "dark";
  eng.addEventListener("change", function () { store("evade.engine", eng.value); });
  th.addEventListener("change", function () { store("evade.theme", th.value); document.documentElement.dataset.theme = th.value; });
})();

/* ---- snake ---- */
(function () {
  var c = document.getElementById("snake"), x = c.getContext("2d"), N = 20, S = c.width / N, scoreEl = document.getElementById("score");
  var s, d, n, f, over;
  function food() { return { x: Math.floor(Math.random() * N), y: Math.floor(Math.random() * N) }; }
  function reset() { s = [{ x: 10, y: 10 }]; d = { x: 1, y: 0 }; n = d; f = food(); over = false; scoreEl.textContent = 0; }
  function step() {
    if (over) return;
    d = n;
    var h = { x: (s[0].x + d.x + N) % N, y: (s[0].y + d.y + N) % N };
    if (s.some(function (p) { return p.x === h.x && p.y === h.y; })) { over = true; return; }
    s.unshift(h);
    if (h.x === f.x && h.y === f.y) { f = food(); scoreEl.textContent = s.length - 1; } else s.pop();
  }
  function draw() {
    var cs = getComputedStyle(document.documentElement);
    var fg = cs.getPropertyValue("--fg").trim(), bg = cs.getPropertyValue("--bg").trim();
    x.fillStyle = bg; x.fillRect(0, 0, c.width, c.height);
    x.fillStyle = fg;
    s.forEach(function (p) { x.fillRect(p.x * S + 1, p.y * S + 1, S - 2, S - 2); });
    x.strokeStyle = fg; x.strokeRect(f.x * S + 4, f.y * S + 4, S - 8, S - 8);
    if (over) { x.font = "bold 18px sans-serif"; x.textAlign = "center"; x.fillText("Game over - press an arrow key", c.width / 2, c.height / 2); }
  }
  var keys = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0], w: [0, -1], s: [0, 1], a: [-1, 0], d: [1, 0] };
  addEventListener("keydown", function (e) {
    if (document.body.dataset.view !== "games") return;
    var k = keys[e.key];
    if (!k) return;
    e.preventDefault();
    if (over) reset();
    if (k[0] !== -d.x || k[1] !== -d.y) n = { x: k[0], y: k[1] };
  });
  reset();
  setInterval(function () { if (document.body.dataset.view === "games") { step(); draw(); } }, 110);
})();

/* ---- Scramjet browser ---- */
const stage = document.getElementById("stage");
const addr = document.getElementById("addr");
const emptyMsg = document.getElementById("emptyMsg");
let frame = null;
let current = "";

function open(url) {
  setView("browser");
  if (!frame) { emptyMsg.textContent = "The proxy is still starting. Try again in a moment."; return; }
  current = url;
  addr.value = url;
  stage.classList.add("live");
  frame.go(url);
}

function cards(list, el, cls) {
  list.forEach(function (item) {
    var b = document.createElement("button");
    b.className = cls;
    b.textContent = item[0];
    b.addEventListener("click", function () { open(item[1]); });
    el.appendChild(b);
  });
}
cards(HOME_LINKS, document.getElementById("homeChips"), "");
cards(GAMES, document.getElementById("gameGrid"), "card");
cards(APPS, document.getElementById("appGrid"), "card");

document.getElementById("homeSearch").addEventListener("submit", function (e) {
  e.preventDefault();
  var q = document.getElementById("q").value.trim();
  if (q) open(toUrl(q));
});
document.getElementById("bar").addEventListener("submit", function (e) {
  e.preventDefault();
  if (addr.value.trim()) open(toUrl(addr.value));
});
function inFrame(fn) { return function () { try { fn(document.getElementById("sj-frame").contentWindow); } catch (e) {} }; }
document.getElementById("back").addEventListener("click", inFrame(function (w) { w.history.back(); }));
document.getElementById("fwd").addEventListener("click", inFrame(function (w) { w.history.forward(); }));
document.getElementById("reload").addEventListener("click", function () { if (frame && current) frame.go(current); });

/* open the right page from the address (#games, ?goto=...) */
(function () {
  var h = location.hash.replace("#", "");
  if (["browser", "games", "apps", "settings"].indexOf(h) >= 0) document.body.dataset.view = h;
})();

try {
  const controller = await initBootstrap();
  frame = controller.createFrame(document.getElementById("sj-frame"), {
    plugins: [
      new $scramjetUtils.HttpCachePlugin(),
      new $scramjetUtils.UrlWatcherPlugin((url) => { current = String(url); addr.value = current; }),
      new $scramjetUtils.CatchEscapedLinksPlugin(
        (url) => new URL(`/?goto=${encodeURIComponent(url.href)}`, location.origin)
      ),
    ],
  });
  var goto = new URLSearchParams(location.search).get("goto");
  if (goto) open(goto);
} catch (err) {
  console.error(err);
  emptyMsg.textContent = "Could not start the proxy: " + (err && err.message ? err.message : err);
}
