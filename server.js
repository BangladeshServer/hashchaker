const express = require("express");

const app = express();
const PORT = Number(process.env.PORT) || 3000;

// Health check: GET /health
app.get("/health", (_req, res) => {
  res.status(200).json({
    status: "online",
    service: "EXE SHA-256 Hash API"
  });
});

// Public hash endpoint: GET /api/hash
// Configure EXE_SHA256 in Render -> Environment.
app.get("/api/hash", (_req, res) => {
  const hash = (process.env.EXE_SHA256 || "").trim();

  if (!/^[a-fA-F0-9]{64}$/.test(hash)) {
    return res.status(503).type("text/plain").send("Hash not configured");
  }

  res.set("Cache-Control", "no-store");
  return res.status(200).type("text/plain").send(hash.toLowerCase());
});

// Friendly root endpoint
app.get("/", (_req, res) => {
  res.status(200).json({
    service: "EXE SHA-256 Hash API",
    endpoints: {
      health: "/health",
      hash: "/api/hash"
    }
  });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`EXE Hash API listening on port ${PORT}`);
});
