import express from "express";
import path from "path";

const app = express();
const PORT = process.env.PORT || 8282;

// JSON
app.use(express.json());
// Middleware
app.use("/static", express.static(path.resolve("public", "static")));

app.get("/{*any}", (req, res) => {
  res.sendFile(path.resolve("public", "index.html"));
});

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
