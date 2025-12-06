import path from "node:path";
import express from "express";

const PORT = process.env.PORT || 3007;
const __dirname = path.resolve();

const app = express();

app.get("/health", (req, res) => {
  res.status(200).json({ msg: "API is up and running" });
});

if (process.env.NODE_ENV === "prod") {
  app.use(express.static(path.join(__dirname, "../frontend/dist")));

  app.get("/{*any}", (req, res) => {
    res.sendFile(path.join(__dirname, "../frontend/dist", "index.html"));
  });
}

app.listen(PORT, () => console.log(`Server running on port ${PORT}...`));
