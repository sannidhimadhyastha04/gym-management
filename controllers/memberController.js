const Membership = require("../models/Membership");

exports.subscribeMembership = async (req,res)=>{
    try{

        const expiryDate = new Date();

        expiryDate.setMonth(
            expiryDate.getMonth() + req.body.duration
        );

        const membership = await Membership.create({
            member:req.user.id,
            planName:req.body.planName,
            price:{
                amount:req.body.amount
            },
            duration:req.body.duration,
            features:req.body.features,
            expiryDate
        });

        res.status(201).json(membership);

    }catch(error){
        res.status(500).json({
            message:error.message
        });
    }
};

exports.getMembership = async(req,res)=>{
    try{

        const membership = await Membership.findOne({
            member:req.user.id
        });

        res.json(membership);

    }catch(error){
        res.status(500).json({
            message:error.message
        });
    }
};
const Attendance = require("../models/Attendance");

exports.markAttendance = async(req,res)=>{
    try{

        const today = new Date();
        today.setHours(0,0,0,0);

        const existingAttendance =
        await Attendance.findOne({
            member:req.user.id,
            date:{
                $gte:today
            }
        });

        if(existingAttendance){
            return res.status(400).json({
                message:"Attendance already marked today"
            });
        }

        const attendance =
        await Attendance.create({
            member:req.user.id
        });

        res.status(201).json({
            message:"Attendance marked successfully",
            attendance
        });

    }catch(error){
        res.status(500).json({
            message:error.message
        });
    }
};

exports.getAttendanceHistory = async(req,res)=>{
    try{

        const attendance =
        await Attendance.find({
            member:req.user.id
        });

        res.json(attendance);

    }catch(error){
        res.status(500).json({
            message:error.message
        });
    }
};