const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

const {
  getAllUsers,
  getUserById,
  updateUserStatus,
  updateUserRole,
} = require("../controllers/userController");

// All routes require admin authentication
router.use(protect);
router.use(authorizeRoles("admin"));

// GET /api/users
router.get("/", getAllUsers);

// GET /api/users/:id
router.get("/:id", getUserById);

// PATCH /api/users/:id/status
router.patch("/:id/status", updateUserStatus);

// PATCH /api/users/:id/role
router.patch("/:id/role", updateUserRole);

module.exports = router;