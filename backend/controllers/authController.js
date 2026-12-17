const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const sendEmail = require('../utils/sendEmail');

const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '30d' });
};

const registerUser = async (req, res) => {
    const { name, email, password } = req.body;
    try{
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: "User already exists" });
        }
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);
        const user = await User.create({
            name,
            email,
            password: hashedPassword,
        });
        
        if (user) {
            const otp = Math.floor(100000 + Math.random()*900000).toString(); 
            const message = `
            welcome to shopy, ${name}! thank you for registering with us. we are 
            exiceted to have you as the part of the shopy community.
            To complete your registration, please use the following OTP:
            your OTP for shopy regestration is ${otp}`;

            await sendEmail(email, 'welcome to shopy - Your OTP for registration', message);
            
            res.status(201).json({ 
                _id: user._id,
                email: user.email,
                name: user.name,
                role: user.role,
                token: generateToken(user._id)
             }); 
        }else {
            res.status(400).json({ message: "Invalid user data" });
        }
    } catch (error) {
        
        res.status(500).json({ message: "Internal server error in registering user" });
    }
};

const loginUser = async (req, res) => {
    const { email, password } = req.body;
    try {
        const user = await User.findOne({ email });
        if (user && (await bcrypt.compare(password, user.password))) {
            return res.status(200).json({
                _id: user._id,
                email: user.email,
                name: user.name,
                role: user.role,
                token: generateToken(user._id)
            });
        } else {
            return res.status(400).json({ message: "Invalid email or password" });
        } 
    } catch (error) {

        res.status(500).json({ message: "Internal server error in logging in user" });
    }
};


const getUsers = async (req, res) => {
    try {
        const users = await User.find({}).select("-password");
        res.json(users);
    }catch(error){
        
        res.status(500).json({ message: "Internal server error in fetching users" });
    }
 };



 module.exports = {
    registerUser,
    loginUser,
    getUsers
 };