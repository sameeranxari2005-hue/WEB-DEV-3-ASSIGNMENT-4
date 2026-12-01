
const express = require("express");
const authMiddleware = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminMiddleware");

const router = express.Router();

// Admin-only protected route
router.get("/dashboard", authMiddleware, adminMiddleware, (req, res) => {
    res.json({
        message: "Welcome to the Admin Dashboard!",
        role: req.user.role
    });
});

module.exports = router;
