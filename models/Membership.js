const mongoose = require("mongoose");

const membershipSchema = new mongoose.Schema(
{
    member:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    planName:{
        type:String,
        required:true
    },

    price:{
        amount:Number,
        currency:{
            type:String,
            default:"INR"
        }
    },

    duration:{
        type:Number,
        required:true
    },

    features:[String],

    status:{
        type:String,
        enum:["Active","Expired"],
        default:"Active"
    },

    expiryDate:{
        type:Date,
        required:true
    }
},
{timestamps:true}
);

module.exports = mongoose.model("Membership", membershipSchema);