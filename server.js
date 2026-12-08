import http from "node:http";
import express from "express";
import { bootstrap } from "@mercuryworkshop/proxy-bootstrap";

const { routeRequest, routeUpgrade } = await bootstrap();

const app = express();

app.use((req, res, next) => {
	if (routeRequest(req, res)) return;
	next();
});
app.use(express.static("public"));

const server = http.createServer(app);

server.on("upgrade", routeUpgrade);

const PORT = process.env.PORT || 8080;

server.listen(PORT, "0.0.0.0", () => {
	console.log("Server is running on port " + PORT);
});
