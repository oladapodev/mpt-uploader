const express = require("express");
const multer = require("multer");
const path = require("path");
const fs = require("fs");

const app = express();
const upload = multer({ dest: "uploads/" });
const PORT = process.env.PORT || 3000;

app.use(express.static("public"));
app.use("/files", express.static("uploads"));

app.post("/upload", upload.single("file"), (req, res) => {
  if (!req.file) return res.status(400).json({ ok: false, error: "Missing file" });
  const safe = req.file.originalname.replace(/[^a-zA-Z0-9._-]/g, "_");
  const dest = path.join("uploads", safe);
  fs.renameSync(req.file.path, dest);
  res.json({ ok: true, filename: safe, url: `/files/${safe}` });
});

app.get("/", (req, res) => res.send("MPT uploader running. POST multipart to /upload."));

app.listen(PORT, () => console.log(`Listening on ${PORT}`));
