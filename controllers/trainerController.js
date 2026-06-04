const Workout = require("../models/Workout");

// CREATE WORKOUT
exports.createWorkout = async (req, res) => {
    try {
        const workout = await Workout.create({
            trainer: req.user.id,
            member: req.body.member,
            exercises: req.body.exercises,
            difficultyLevel: req.body.difficultyLevel,
            schedule: req.body.schedule
        });

        res.status(201).json({
            message: "Workout created successfully",
            workout
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// GET ALL WORKOUTS
exports.getWorkouts = async (req, res) => {
    try {
        const workouts = await Workout.find()
            .populate("trainer", "name email")
            .populate("member", "name email");

        res.json(workouts);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};