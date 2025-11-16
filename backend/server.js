const dotenv = require("dotenv");
dotenv.config();

const express = require("express");
const connectDB = require("./config/db");
const cors = require("cors");

// Création de l'app
const app = express();

// Middleware
app.use(cors({ origin: "http://localhost:3000" }));//autoriser l'accès depuis le frontend
app.use(express.json());

// Connexion à la base
connectDB();

// Import des routes
const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);

// Démarrer le serveur
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
