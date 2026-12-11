const { model } = require("mongoose");
const User = require('../Model/UserSchema');
const jwt = require('jsonwebtoken')
const mongoose = require('mongoose');
const bcrypt = require("bcrypt");
const cookieParser = require('cookie-parser');
async function handelcreateuser(req, res) {
    try {
        const { name, email, password } = req.body;
        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = new User({ name, email, password: hashedPassword });
        await newUser.save();
        res.status(201).json({ message: 'User created successfully' });
    } catch (error) {
        console.error(`Error creating user: ${error.message}`);
        res.status(500).json({ message: 'Internal server error' });
    }
}
async function handleloginUser(req, res) {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email: email })
        if (!user) {
            return res.status(400).json({ message: 'Invalid email or password' })
        }
        const isMatch = await bcrypt.compare(password, user.password)
        if (isMatch) {
            const payload = {
                userId: user._id,
            };
            const secretKey = process.env.API_KEY;
            console.log("Secret Key:", secretKey); // Debugging line to check the secret key
            const token = jwt.sign(payload, secretKey);

            const updatedata = await User.findByIdAndUpdate(
                user._id,

                { $set: { token: token } },
                { new: true, runValidators: true }
            );

            if (!updatedata) return res.status(404).send('User not found');
            // res.status(200).json(updatedata);
            // return res.send.json(token, updatedata, { message: "user login scussefull" })
             res.cookie('token', token, {
                httpOnly: true,
                secure:  false,
                sameSite: 'Strict'
            });

            return res.status(200).json({
                success: true,
                message: "Login successful!",
                token: token,
                user: updatedata,

            });

        }
        else {
            return res.status(400).json({ message: "Invalid email or password" })

        }

    } catch (error) {
        console.error("Login error:", error);
        return res.status(500).json({
            message: "Server error during authentication9999"
        });
    }
}

async function handlelogoutUser(req, res) {
    try {
        const token = req.headers.authorization;
        if (!token) {
            return res.status(401).json({ message: 'No token provided' });
        }

        res.clearCookie('token');
        return res.status(200).json({ message: 'Logout successful' });

    } catch (error) {
        console.error("Logout error:", error);
        return res.status(500).json({
            message: "Server error during logout"
        });
    }
}

module.exports = {
    handelcreateuser,
    handleloginUser,
    handlelogoutUser,
}