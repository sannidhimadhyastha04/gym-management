const mongoose = require("mongoose");

const workoutSchema = new mongoose.Schema(
{
    trainer:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },

    member:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },

    exercises:[String],

    difficultyLevel:{
        type:String,
        enum:["Beginner","Intermediate","Advanced"],
        default:"Beginner"
    },

    schedule:{
        day:String,
        time:String
    }
},
{timestamps:true}
);

module.exports = mongoose.model("Workout", workoutSchema);