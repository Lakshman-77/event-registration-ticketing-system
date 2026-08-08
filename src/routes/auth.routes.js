const express = require("express");
const router = express.Router();

const { signup, login } = require("../controllers/auth.controller");
const authMiddleWare = require("../middleware/auth.middleware");
const authorizeRoles = require("../middleware/role.middleware");

router.post("/signup", signup);
router.post("/login", login);
router.get("/profile", authMiddleWare, (req, res)=>{
    res.json({
        message : "Protected Route",
        user : req.user
    });
});

router.get(
    "/admin-test",
    authMiddleWare,
    authorizeRoles("admin"),
    (req, res) => {
        res.json({
            message: "You are an admin!"
        });
    }
);

module.exports = router;