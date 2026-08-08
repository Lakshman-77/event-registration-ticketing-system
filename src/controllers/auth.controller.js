const User = require("../models/User");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const signup = async (req, res)=>{
    const {name, email, password} = req.body;

    const existingUser = await User.findOne({ email });

    if(existingUser){
        return res.status(400).json({
            message : "Email already exists"
        });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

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

const login = async (req, res)=>{
    const {email, password} = req.body;

    const user = await User.findOne({ email });

    if(!user){
        return res.status(404).json({
            message : "User not found"
        });
    }

    const isPasswordCorrect = await bcrypt.compare(password, user.password);

    if(!isPasswordCorrect){
        return res.status(401).json({
            message : "Invalid Credentials"
        });
    }

    const token = jwt.sign(
        {
            id : user._id,
            role : user.role
        },
        process.env.JWT_SECRET,
        {
            expiresIn : "1d"
        }
    );

    return res.status(200).json({
        message : "Login Successful",
        token
    });
};

module.exports = {
    signup,
    login
};