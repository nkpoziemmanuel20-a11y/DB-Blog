const express = require("express");
const router = express.Router();
const {
  registerUser,
  loginUser,
  getCurrentUser
} = require("../controllers/authController");
const { protect } = require("../middleware/authMiddleware");

// Public authentication routes
router.post("/signup", registerUser);
router.post("/login", loginUser);

// Protected route to get currently logged-in user
router.get("/me", protect, getCurrentUser);

module.exports = router;