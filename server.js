import express from "express";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = "0.0.0.0";

const PUBLIC_FILES = new Map([
  ["/", "index.html"],
  ["/index.html", "index.html"],
  ["/styles.css", "styles.css"],
  ["/config.js", "config.js"],
  ["/app.js", "app.js"]
]);

app.use("/assets", express.static(path.join(__dirname, "assets"), { dotfiles: "ignore" }));

for (const [route, filename] of PUBLIC_FILES) {
  app.get(route, (_req, res) => {
    res.sendFile(path.join(__dirname, filename));
  });
}

app.use((req, res) => {
  if (req.method === "GET" && req.accepts("html")) {
    return res.sendFile(path.join(__dirname, "index.html"));
  }
  return res.status(404).send("Not found");
});

app.listen(PORT, HOST, () => {
  console.log(`Server listening on http://${HOST}:${PORT}`);
});
