const express = require("express");
const router = express.Router();
const db = require("../db");

// GET – toutes les publications
router.get("/", (req, res) => {
  db.all("SELECT * FROM post", [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

// POST – nouvelle publication
router.post("/", (req, res) => {
  const { animalId, content, image } = req.body;
  db.run(
    "INSERT INTO post (animalId, content, image) VALUES (?, ?, ?)",
    [animalId, content, image],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });
      res.status(201).json({ id: this.lastID });
    }
  );
});

// PUT – modifier une publication
router.put("/:id", (req, res) => {
  const { content, image } = req.body;
  db.run(
    "UPDATE post SET content = ?, image = ? WHERE id_Post = ?",
    [content, image, req.params.id],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ message: "Post mis à jour." });
    }
  );
});

// DELETE – supprimer une publication
router.delete("/:id", (req, res) => {
  db.run("DELETE FROM post WHERE id_Post = ?", [req.params.id], function (err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "Post supprimé." });
  });
});
router.get("/:id/details", (req, res) => {
  const postId = req.params.id;

  const postQuery = "SELECT * FROM post WHERE id_Post = ?";
  const commentsQuery = "SELECT * FROM comments WHERE postId = ?";
  const likesCountQuery =
    "SELECT COUNT(*) AS likesCount FROM likes WHERE postId = ?";
  const likersQuery = `
  SELECT animal.*
  FROM likes 
  JOIN animal ON likes.animalId = animal.id_Animal 
  WHERE likes.postId = ?
`;

  db.get(postQuery, [postId], (err, post) => {
    if (err) return res.status(500).json({ error: err.message });
    if (!post) return res.status(404).json({ message: "Post non trouvé." });

    db.all(commentsQuery, [postId], (err, comments) => {
      if (err) return res.status(500).json({ error: err.message });

      db.get(likesCountQuery, [postId], (err, likeResult) => {
        if (err) return res.status(500).json({ error: err.message });

        db.all(likersQuery, [postId], (err, likers) => {
          if (err) return res.status(500).json({ error: err.message });

          res.json({
            post,
            comments,
            likesCount: likeResult.likesCount,
            likers, // liste des animaux qui ont liké avec leurs infos
          });
        });
      });
    });
  });
});

module.exports = router;
