

//when click the like button, increment like count


const express = require("express");

const likeRoute = express.Router();

const db = require("../models")

likeRoute.post("/addliketocomment/:commentid", async (req, res) => {
    try {
        const commentid = req.params.commentid;

        const comment = await db.Comment.findOne({ where: { id: commentid } });

        if (!comment) {
            return res.status(404).json({ message: "Comment not found" });
        }

        comment.likeCount += 1;
        await comment.save();

        res.status(200).json({ message: "Like added", likeCount: comment.likeCount });
    } catch (err) {
        console.error("Error adding like:", err);
        res.status(500).json({ message: "Internal server error" });
    }
});






module.exports = likeRoute