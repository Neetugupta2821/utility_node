const jwt = require('jsonwebtoken');
const User = require('../Model/UserSchema');
const { model } = require('mongoose');
async function authmiddleware(req, res, next) {
    try {
        const token = req.cookies.token;
        const secretKey = process.env.API_KEY;
        // const secretKey = "neetu@123";
        if (!token) {
            return res.status(401).json({ message: 'No token provided' })
        }
        const decoded = jwt.verify(token, secretKey)
        const user = await User.findById(decoded.userId)
    
        if (!user) {
            return res.status(401).json({ message: 'user not found' })
        } else{
            req.user = user;
            return next();
        }
         
    } catch (err) {
        console.error('Authentication error:', err.message);

        return res.status(401).json({
            message: 'Invalid or expired token'
        });
    }
}
module.exports = {
    authmiddleware
}