const express = require("express");
const authRoute = express.Router();

const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const db = require("../../models");

const generateAccessToken = require("../../utils/Generatetokens");
const generateRefreshToken = require("../../utils/GenerateRefresh");


const nodemailer = require("nodemailer");
authRoute.post("/signup", async (req, res) => {
    try {
        const { username, password, email } = req.body;

        if (!username || !password || !email) {
            return res.status(400).json({ message: "All fields are required" });
        }


        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = await db.User.create({
            username,
            passwordHash: hashedPassword,
            email,
            isVerified: false,
        });

        // Nodemailer setup
        if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
            console.error("Missing email credentials in .env");
            return res.status(500).json({ message: "Email credentials not set" });
        }

        const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASS,
            },
            tls: { rejectUnauthorized: false }, // dev only
        });

        // erification email
        const verifyLink = `http://localhost:8080/auth/verify/${newUser.id}`;
        const mailOptions = {
            from: `"My App" <${process.env.EMAIL_USER}>`,
            to: email,
            subject: "Verify your account",
            html: `<h2>Hello ${username}</h2>
                   <p>Click the link below to verify your account:</p>
                   <a href="${verifyLink}">Verify Account</a>`,
        };

        await transporter.sendMail(mailOptions);

        return res.status(201).json({
            message: "User created successfully. Verification email sent.",
        });

    } catch (err) {
        console.error("Signup error:", err);
        return res.status(500).json({ message: "Server error" });
    }
});


authRoute.get("/verify/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const user = await db.User.findByPk(id);

        if (!user) return res.status(404).send("User not found");


        user.isVerified = true;
        await user.save();

        res.send("Email verified!");
    } catch (err) {
        console.error("Verification error:", err);
        res.status(500).send("Server error");
    }
});


authRoute.post("/login", async (req, res) => {
    try {
        const { username, password, email } = req.body;

        const user = await db.User.findOne({ where: { username } });
        if (!user) {
            return res.status(404).json({ message: "No user found" });
        }

        const passwordMatch = await bcrypt.compare(password, user.passwordHash);
        if (!passwordMatch) {
            return res.status(401).json({ message: "Password incorrect" });
        }


        if (!user.isVerified) {
            return res.status(403).json({
                message: "verify your email before logging in.",
            });
        }

        const accessToken = generateAccessToken({
            id: user.id,
            username: user.username,
        });

        const refreshToken = generateRefreshToken({
            id: user.id,
            username: user.username,
        });

        return res.status(200).json({
            accessToken,
            refreshToken,
            user: { id: user.id, username: user.username, email: user.email },
        });
    } catch (err) {
        console.error("Login error:", err);
        return res.status(500).json({ message: "Server error" });
    }
});

module.exports = authRoute;
