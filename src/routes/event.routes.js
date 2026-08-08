const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/auth.middleware");
const authorizeRoles = require("../middleware/role.middleware");
const eventController = require("../controllers/event.controller");

router.post(
    "/",
    authMiddleware,
    authorizeRoles("admin", "organizer"),
    eventController.createEvent
);

router.get(
    "/",
    eventController.getAllEvents
);

router.get(
    "/:id", 
    eventController.getEventById
);

module.exports = router;