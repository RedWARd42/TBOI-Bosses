const express = require("express");
const path = require("path");
const items = require("./data/items.json");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, "..", "public")));

app.get("/api/items", (req, res) => {
  res.json(items);
});

app.get("/api/items/:slug", (req, res) => {
  const item = items.find(i => i.slug === req.params.slug);
  if (!item) return res.status(404).json({ error: "Not found" });
  res.json(item);
});

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "..", "public", "index.html"));
});

app.get("/items/:slug", (req, res) => {
  res.sendFile(path.join(__dirname, "..", "public", "detail.html"));
});

app.use((req, res) => {
  res.status(404).sendFile(path.join(__dirname, "..", "public", "404.html"));
});

app.listen(PORT, () => {
  console.log(`Listening on http://localhost:${PORT}`);
});