const mongoose = require("mongoose");

const registrationSchema = new mongoose.Schema({
    user: {
        type : mongoose.Schema.Types.ObjectId,
        ref : "User"
    },

    event: {
        type : mongoose.Schema.Types.ObjectId,
        ref : "Event"
    },

    registeredAt: {
        type : Date,
        default : Date.now
    }
});

const Registration = mongoose.model("Registration", registrationSchema);
module.exports = Registration;