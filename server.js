const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;
const HOST = "127.0.0.1";
const dataPath = path.join(__dirname, "data.json");

app.use(cors());
app.use(express.json({ limit: "1mb" }));
app.use(express.static(__dirname));

function readState() {
  if (!fs.existsSync(dataPath)) return {};
  try {
    const raw = fs.readFileSync(dataPath, "utf-8");
    return raw ? JSON.parse(raw) : {};
  } catch (e) {
    return {};
  }
}

function writeState(data) {
  fs.writeFileSync(dataPath, JSON.stringify(data, null, 2));
}

app.get("/api/state", (req, res) => {
  res.json(readState());
});

app.post("/api/state", (req, res) => {
  writeState(req.body || {});
  res.json({ ok: true });
});

app.get("/api/health", (req, res) => {
  res.json({ ok: true });
});

app.listen(PORT, HOST, () => {
  console.log(`Server running at http://${HOST}:${PORT}`);
});
