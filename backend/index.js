// 1. Importer express
const express = require("express");
const cors = require("cors");
app.use(cors());
// 2. Créer une app express
const app = express();
// 3.activer CORS (autoriser les requêtes cross-origin, ex. depuis React)
app.use(cors());
// 4. Middleware pour lire le JSON
app.use(express.json());

// Importer les routes utilisateurs
const userRoutes = require("./routes/users");
const animalRoutes = require("./routes/animals");
const postRoutes = require("./routes/posts");
const commentRoutes = require("./routes/comments");
const likeRoutes = require("./routes/likes");

// Route test
app.get("/", (req, res) => {
  res.send("Bienvenue sur le serveur Animo 🐾");
});

// Route pour /api/users
app.use("/api/users", userRoutes);
app.use("/api/animals", animalRoutes);
app.use("/api/posts", postRoutes);
app.use("/api/comments", commentRoutes);
app.use("/api/likes", likeRoutes);
// 5. Démarrer le serveur
const PORT = 3000;
app.listen(PORT, () => {
  console.log(` Serveur lancé sur http://localhost:${PORT}`);
});
