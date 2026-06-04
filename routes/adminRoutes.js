const express = require("express");
const router = express.Router();

const auth = require("../middleware/auth");
const role = require("../middleware/role");

const {
    getAllUsers,
    blockUser,
    unblockUser
} = require("../controllers/adminController");

// ADMIN ONLY ROUTES
router.get("/users", auth, role("admin"), getAllUsers);

router.put("/block/:id", auth, role("admin"), blockUser);

router.put("/unblock/:id", auth, role("admin"), unblockUser);

module.exports = router;