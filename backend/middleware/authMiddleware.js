const jwt = require("jsonwebtoken");
const JWT_SECRET = process.env.JWT_SECRET;

const authMiddleware = (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.status(401).json({ message: "Non autorisé" });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = decoded.id;
    req.role = decoded.role;
    next();
  } catch (error) {
    res.status(401).json({ message: "Token invalide" });
  }
};

const isAdmin = (req, res, next) => {
  if (req.role !== "admin")
    return res.status(403).json({ message: "Accès refusé, admin uniquement" });
  next();
};

module.exports = { authMiddleware, isAdmin };
