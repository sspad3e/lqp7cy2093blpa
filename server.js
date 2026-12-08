import http from "node:http";
import express from "express";
import { bootstrap } from "@mercuryworkshop/proxy-bootstrap";

const { routeRequest, routeUpgrade } = await bootstrap();
const app = express();

app.use((req, res, next) => {
	if (routeRequest(req, res)) return;
	next();
});

// Evade AI: needs ANTHROPIC_API_KEY set as a secret on Fly. Without it the page shows "unavailable".
app.post("/api/ai", express.json({ limit: "50kb" }), async (req, res) => {
	const key = process.env.ANTHROPIC_API_KEY;
	if (!key) return res.status(503).json({ error: "no key" });
	const messages = (Array.isArray(req.body?.messages) ? req.body.messages : [])
		.slice(-20)
		.filter((m) => (m.role === "user" || m.role === "assistant") && typeof m.content === "string")
		.map((m) => ({ role: m.role, content: m.content.slice(0, 4000) }));
	while (messages.length && messages[0].role !== "user") messages.shift();
	if (!messages.length) return res.status(400).json({ error: "bad request" });
	try {
		const r = await fetch("https://api.anthropic.com/v1/messages", {
			method: "POST",
			headers: { "content-type": "application/json", "x-api-key": key, "anthropic-version": "2023-06-01" },
			body: JSON.stringify({
				model: process.env.AI_MODEL || "claude-sonnet-5-5",
				max_tokens: 800,
				system: "You are Evade AI, a friendly, concise assistant for students. Help with homework explanations, writing and learning.",
				messages,
			}),
		});
		const d = await r.json();
		if (!r.ok) { console.error("AI upstream error", r.status, JSON.stringify(d).slice(0, 300)); return res.status(502).json({ error: "upstream" }); }
		res.json({ reply: (d.content || []).map((c) => c.text || "").join("") });
	} catch (e) {
		res.status(502).json({ error: "failed" });
	}
});

app.use(express.static("public"));
const server = http.createServer(app);
server.on("upgrade", routeUpgrade);
const PORT = process.env.PORT || 8080;
server.listen(PORT, "0.0.0.0", () => console.log("Evade running on " + PORT));
