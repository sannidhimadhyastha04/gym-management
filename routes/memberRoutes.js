const express = require("express");
const router = express.Router();

const auth = require("../middleware/auth");

const {
    subscribeMembership,
    getMembership,
    markAttendance,
    getAttendanceHistory
} = require("../controllers/memberController");


router.post(
    "/subscribe",
    auth,
    subscribeMembership
);

router.get(
    "/membership",
    auth,
    getMembership
);
router.post(
    "/attendance",
    auth,
    markAttendance
);

router.get(
    "/attendance",
    auth,
    getAttendanceHistory
);
module.exports = router;