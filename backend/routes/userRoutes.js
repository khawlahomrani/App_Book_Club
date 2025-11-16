const express = require("express");
const router = express.Router();
const userController = require("../controllers/userController");
const { authMiddleware, isAdmin } = require("../middleware/authMiddleware");

// Admin: get all users
router.get("/", authMiddleware, isAdmin, userController.getUsers);

// Admin: delete a user
router.delete("/:id", authMiddleware, isAdmin, userController.deleteUser);

module.exports = router;
