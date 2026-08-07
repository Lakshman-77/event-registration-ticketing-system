const bcrypt = require("bcrypt");
const User = require("../models/User");

const signup = async (req, res)=>{
    const {name, email, password} = req.body;

    const existingUser = await User.findOne({ email });

    if(existingUser){
        return res.status(400).json({
            message : "Email already exists"
        });
    }

    const hashedPassword = await bcrypt.hash("password", 10);

    const user = new User({
        name, 
        email,
        password : hashedPassword
    });

    await user.save();

    res.status(201).json({
        message : "User created successfully"
    });
};

module.exports = {
    signup
};