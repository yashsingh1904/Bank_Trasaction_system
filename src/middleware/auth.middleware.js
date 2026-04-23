const userModel = require("../models/user.model");
require("dotenv").config();
const jwt = require("jsonwebtoken");

async function authMiddleware(req, res, next) {

    const token = req.cookies.token || req.headers.authorization?.split(" ")[1];

    if (!token) {
        return res.status(401).json({
            message: "Unauthorised access, token is missing"
        });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);


        const user = await userModel.findById(decoded.userID);


        if (!user) {
            return res.status(401).json({
                message: "Unauthorised access, user no longer exists"
            });
        }

        req.user = user;
        return next();

    } catch (err) {
        return res.status(401).json({
            message: "Unauthorised access, token is invalid"
        });
    }
}

module.exports = {
    authMiddleware
}