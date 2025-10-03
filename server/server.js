import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { pool } from "./config/database.js";
import "./config/dotenv.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, "..", "public")));

// Get all bosses
app.get("/api/items", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM bosses ORDER BY id");
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to load bosses" });
  }
});

// Get a single boss by slug
app.get("/api/items/:slug", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM bosses WHERE slug = $1", [req.params.slug]);
    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Not found" });
    }
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to load boss" });
  }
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