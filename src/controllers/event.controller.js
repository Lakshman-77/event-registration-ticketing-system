const Event = require("../models/Event");

const createEvent = async (req, res)=>{
    const {
        title,
        description,
        venue,
        date,
        totalSeats
    } = req.body;

    const event = new Event({
        title,
        description,
        venue,
        date,
        totalSeats,
        availableSeats : totalSeats,
        createdBy : req.user.id
    });

    await event.save();

    return res.status(201).json({
        message : "Event created successfully"
    });
};

const getAllEvents = async (req, res)=>{
    const events = await Event.find();

    return res.status(200).json({
        events
    });
};

const getEventById = async (req, res) => {
    const event = await Event.findById(req.params.id);

    if(!event){
        return res.status(404).json({
            message : "Event not found"
        });
    }

    return res.status(200).json({
        event
    });
};

module.exports = {
    createEvent,
    getAllEvents,
    getEventById
};