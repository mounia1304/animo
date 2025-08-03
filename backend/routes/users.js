const express = require("express");
const router = express.Router();
const db = require("../db"); // import de la connexion

// Route GET pour récupérer tous les utilisateurs
router.get("/", (req, res) => {
  db.all("SELECT * FROM user", [], (err, rows) => {
    if (err) {
      console.error("Erreur requête SELECT :", err.message);
      return res.status(500).json({ error: "Erreur serveur" });
    }
    res.json(rows); // retourne tous les utilisateurs
  });
});
router.post("/", (req, res) => {
  const { User_name, email, password } = req.body;

  const sql = `INSERT INTO user (User_name, email, password) VALUES (?, ?, ?)`;
  db.run(sql, [User_name, email, password], function (err) {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.status(201).json({ id: this.lastID, User_name, email });
  });
});
router.delete("/:id", (req, res) => {
  const { id } = req.params;
  db.run("DELETE FROM user WHERE id_User = ?", [id], function (err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "Utilisateur supprimé" });
  });
});
// Route pour mettre à jour un utilisateur
router.put("/:id", (req, res) => {
  const { id } = req.params;
  const { User_name, email, password } = req.body;

  const sql = `
    UPDATE user 
    SET User_name = ?, email = ?, password = ?
    WHERE id_User = ?
  `;

  db.run(sql, [User_name, email, password, id], function (err) {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    if (this.changes === 0) {
      return res.status(404).json({ message: "Utilisateur non trouvé." });
    }
    res.json({ message: "Utilisateur mis à jour avec succès." });
  });
});

module.exports = router;
