const express = require("express");
const router = express.Router();
const db = require("../db");

// GET – tous les likes
router.get("/", (req, res) => {
  db.all("SELECT * FROM likes", [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

// POST – nouveau like
router.post("/", (req, res) => {
  const { postId, animalId } = req.body;
  db.run(
    "INSERT INTO likes (postId, animalId) VALUES (?, ?)",
    [postId, animalId],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });
      res.status(201).json({ id: this.lastID });
    }
  );
});

// DELETE – unlike
router.delete("/", (req, res) => {
  const { postId, animalId } = req.body;
  db.run(
    "DELETE FROM likes WHERE postId = ? AND animalId = ?",
    [postId, animalId],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ message: "Like supprimé." });
    }
  );
});

module.exports = router;
