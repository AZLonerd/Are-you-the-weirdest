const jwt = require("jsonwebtoken");
const express = require("express");
const refreshRoute = express.Router();

const generateAccessToken = require("../../utils/Generatetokens");

refreshRoute.post("/refresh", async (req, res) => {
    try {
        const { refreshToken } = req.body;

        if (!refreshToken) {
            return res.status(400).json({ message: "Refresh token required" });
        }

        jwt.verify(refreshToken, process.env.REFRESH_TOKEN_SECRET, (err, user) => {
            if (err) {
                console.error("Refresh token invalid:", err);
                return res.status(403).json({ message: "Invalid refresh token" });
            }

            const newAccessToken = generateAccessToken({
                id: user.id,
                username: user.username,
            });

            return res.status(200).json({ accessToken: newAccessToken });
        });
    } catch (err) {
        console.error("Refresh error:", err);
        return res.status(500).json({ message: "Server error" });
    }
});

module.exports = refreshRoute;
