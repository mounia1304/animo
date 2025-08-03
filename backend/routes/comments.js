const express = require("express");
const router = express.Router();
const db = require("../db");

// GET – tous les commentaires
router.get("/", (req, res) => {
  db.all("SELECT * FROM comment", [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

// POST – nouveau commentaire
router.post("/", (req, res) => {
  const { postId, animalId, content } = req.body;
  db.run(
    "INSERT INTO comment (postId, animalId, content) VALUES (?, ?, ?)",
    [postId, animalId, content],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });
      res.status(201).json({ id: this.lastID });
    }
  );
});

// DELETE – supprimer un commentaire
router.delete("/:id", (req, res) => {
  db.run(
    "DELETE FROM comment WHERE id_Comment = ?",
    [req.params.id],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ message: "Commentaire supprimé." });
    }
  );
});

module.exports = router;
