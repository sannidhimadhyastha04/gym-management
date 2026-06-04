const express = require("express");
const router = express.Router();

const auth = require("../middleware/auth");
const role = require("../middleware/role");

const {
    createWorkout,
    getWorkouts
} = require("../controllers/trainerController");

router.post(
    "/workout",
    auth,
    role("trainer"),
    createWorkout
);

router.get(
    "/workouts",
    auth,
    getWorkouts
);

module.exports = router;