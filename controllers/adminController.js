const User = require("../models/User");

// GET ALL USERS
exports.getAllUsers = async (req, res) => {
    try {
        const users = await User.find().select("-password");
        res.json(users);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// BLOCK USER
exports.blockUser = async (req, res) => {
    try {
        const user = await User.findByIdAndUpdate(
            req.params.id,
            { isBlocked: true },
            { new: true }
        );

        res.json({
            message: "User blocked",
            user
        });

    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// UNBLOCK USER
exports.unblockUser = async (req, res) => {
    try {
        const user = await User.findByIdAndUpdate(
            req.params.id,
            { isBlocked: false },
            { new: true }
        );

        res.json({
            message: "User unblocked",
            user
        });

    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};